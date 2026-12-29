// Registro de leads do site. Recebe o contato antes de o WhatsApp abrir e repassa
// aos destinos configurados nas variáveis de ambiente da Vercel:
//   CALLMEBOT_PHONE e CALLMEBOT_APIKEY  -> aviso no WhatsApp do João (CallMeBot)
//   LEAD_WEBHOOK_URL (e LEAD_WEBHOOK_TOKEN, opcional) -> CRM, ex.: ConsórcioGo
// Todo lead também fica registrado nos logs da Vercel, para reenvio manual.

import { checkBotId } from 'botid/server';
import { whatsValido, emailValido, temLink, LINK } from '../../lib/contato.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const LIMITE = 5;              // envios por endereço
const JANELA = 10 * 60 * 1000; // a cada 10 minutos
const envios = new Map();
const LIMITE_NUMERO = 3;       // envios com o mesmo WhatsApp ou e-mail, na mesma janela

const limpa = (v, max = 200) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);

// Link digitado no formulário nunca chega ao aviso nem à planilha (evita golpe por clique).
const semLink = (v, max) => limpa(v, max).replace(LINK, '[link removido]');

function excedeu(chave, limite = LIMITE) {
  const agora = Date.now();
  const lista = (envios.get(chave) || []).filter((t) => agora - t < JANELA);
  lista.push(agora);
  envios.set(chave, lista);
  if (envios.size > 5000) envios.clear();
  return lista.length > limite;
}

// Para conferir um envio barrado sem guardar o contato inteiro no log.
const resumoLog = (l) => `${l.origem} ${l.recebidoEm} final ${(l.whatsapp || l.email).slice(-4)}`;

function textoAviso(l) {
  const linhas = [
    `Novo lead do site (${l.origem})`,
    `Nome: ${l.nome}`,
    l.whatsapp && `WhatsApp: ${l.whatsapp}`,
    l.email && `E-mail: ${l.email}`,
    l.cidade && `Cidade: ${l.cidade}`,
    ...Object.entries(l.respostas).map(([k, v]) => `${k}: ${v}`),
    l.pagina && `Página: ${l.pagina}`,
    Object.keys(l.utm).length ? `Campanha: ${Object.entries(l.utm).map(([k, v]) => `${k}=${v}`).join(', ')}` : null,
    l.whatsapp && `Abrir conversa: https://wa.me/${l.whatsapp}`,
  ];
  return linhas.filter(Boolean).join('\n');
}

async function avisaWhatsApp(l) {
  const { CALLMEBOT_PHONE: phone, CALLMEBOT_APIKEY: apikey } = process.env;
  if (!phone || !apikey) return null;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&apikey=${encodeURIComponent(apikey)}&text=${encodeURIComponent(textoAviso(l))}`;
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  const corpo = await r.text();
  if (!r.ok || !/queued|sent/i.test(corpo)) throw new Error(`CallMeBot ${r.status}: ${corpo.slice(0, 200)}`);
  return 'whatsapp';
}

// Texto começando com = + - @ pode virar fórmula numa planilha: entra como texto.
const semFormula = (v) => {
  if (typeof v === 'string') return /^[=+\-@]/.test(v) ? `'${v}` : v;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [semFormula(k), semFormula(x)]));
  return v;
};

async function enviaWebhook(l) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return null;
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.LEAD_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}`;
  const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(semFormula(l)), signal: AbortSignal.timeout(8000) });
  const corpo = await r.text();
  // O Apps Script devolve página de erro com status 200: isso não é entrega.
  const paginaDeErro = /text\/html/i.test(r.headers.get('content-type') || '') || /^\s*</.test(corpo);
  let recusou = false;
  try { recusou = JSON.parse(corpo)?.ok === false; } catch {}
  if (!r.ok || paginaDeErro || recusou) throw new Error(`Webhook ${r.status}: ${corpo.slice(0, 200)}`);
  return 'webhook';
}

export async function POST(req) {
  // Só aceita envio do próprio site e corpo pequeno.
  const origemReq = req.headers.get('origin');
  // O navegador sempre manda a origem num POST; sem ela, é robô ou script.
  let mesmaOrigem = false;
  try { if (origemReq) mesmaOrigem = new URL(origemReq).host === req.headers.get('host'); } catch { mesmaOrigem = false; }
  if (!mesmaOrigem) return Response.json({ ok: false, erro: 'origem' }, { status: 403 });

  let d;
  try {
    const bruto = await req.text();
    if (bruto.length > 10000) return Response.json({ ok: false, erro: 'tamanho' }, { status: 413 });
    d = JSON.parse(bruto);
  } catch { return Response.json({ ok: false, erro: 'formato' }, { status: 400 }); }
  if (!d || typeof d !== 'object') return Response.json({ ok: false, erro: 'formato' }, { status: 400 });

  // Robôs preenchem o campo invisível: respondemos como sucesso e descartamos.
  if (limpa(d.isca)) return Response.json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'desconhecido';
  if (excedeu(ip)) {
    console.warn('LEAD_LIMITE', 'envios demais do mesmo endereço');
    return Response.json({ ok: false, erro: 'limite' }, { status: 429 });
  }

  const whatsapp = limpa(d.whatsapp, 20).replace(/\D/g, '');
  const lead = {
    nome: limpa(d.nome, 80),
    whatsapp: whatsapp.length >= 10 && whatsapp.length <= 11 ? `55${whatsapp}` : whatsapp,
    cidade: semLink(d.cidade, 80),
    email: limpa(d.email, 120).toLowerCase(),
    // (validado logo abaixo: o que não for e-mail, ou trouxer link antes do @, não segue)
    origem: semLink(d.origem, 40) || 'site',
    respostas: Object.fromEntries(Object.entries(d.respostas || {}).slice(0, 10).map(([k, v]) => [semLink(k, 40), semLink(v, 200)])),
    pagina: semLink(d.pagina, 200),
    utm: Object.fromEntries(Object.entries(d.utm || {}).filter(([k]) => /^utm_(source|medium|campaign|term|content)$/.test(k)).map(([k, v]) => [k, semLink(v, 100)])),
    consentimento: d.consentimento === true,
    recebidoEm: new Date().toISOString(),
  };

  const zapOk = lead.whatsapp.startsWith('55') && whatsValido(lead.whatsapp);
  const emailOk = emailValido(lead.email) && !temLink(lead.email.split('@')[0]);
  if (!emailOk) lead.email = '';
  if (!lead.nome || temLink(lead.nome) || !(zapOk || emailOk) || !lead.consentimento) {
    return Response.json({ ok: false, erro: 'dados' }, { status: 422 });
  }

  if (excedeu(`contato:${zapOk ? lead.whatsapp : lead.email}`, LIMITE_NUMERO)) {
    console.warn('LEAD_REPETIDO', resumoLog(lead));
    return Response.json({ ok: false, erro: 'limite' }, { status: 429 });
  }

  // Sem dados pessoais no log de rotina; o lead completo só é registrado se a entrega falhar.
  // Robô não vira lead. Se a própria verificação falhar, o lead passa. O barrado fica no log para conferência.
  let robo = false;
  try { robo = (await checkBotId()).isBot; } catch (e) { console.error('BOTID_FALHA', e?.message); }
  if (robo) {
    console.warn('LEAD_ROBO', resumoLog(lead));
    return Response.json({ ok: false, erro: 'robo' }, { status: 403 });
  }

  console.log('LEAD', lead.origem, lead.recebidoEm);

  const resultados = await Promise.allSettled([avisaWhatsApp(lead), enviaWebhook(lead)]);
  const entregues = resultados.filter((r) => r.status === 'fulfilled' && r.value).map((r) => r.value);
  resultados.filter((r) => r.status === 'rejected').forEach((r) => console.error('LEAD_FALHA', r.reason?.message));

  if (!entregues.length) console.error('LEAD_SEM_ENTREGA', JSON.stringify(lead));
  // Sem destino configurado também é falha: o visitante precisa saber que nada foi registrado.
  if (!entregues.length) return Response.json({ ok: false, erro: 'destino' }, { status: 502 });
  return Response.json({ ok: true, entregues });
}
