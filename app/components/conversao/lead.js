// Envia o lead para /api/lead de um jeito que sobrevive à troca de aba:
// fetch com keepalive. Quem chama não precisa esperar (o WhatsApp abre no mesmo
// clique), mas recebe true só se o servidor confirmar que entregou o lead.
const CHAVE_UTM = 'ci_utm';

export function guardaUtm() {
  try {
    const p = new URLSearchParams(window.location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => { if (p.get(k)) utm[k] = p.get(k); });
    if (Object.keys(utm).length) sessionStorage.setItem(CHAVE_UTM, JSON.stringify(utm));
  } catch { /* navegação privada ou armazenamento bloqueado */ }
}

function utmSalva() {
  try { return JSON.parse(sessionStorage.getItem(CHAVE_UTM) || '{}'); } catch { return {}; }
}

export function enviaLead(dados, aoLimitar) {
  const corpo = JSON.stringify({ ...dados, pagina: window.location.pathname, utm: utmSalva() });
  // Só o fetch leva a verificação anti-robô (sendBeacon não leva); keepalive mantém o envio se a aba mudar.
  return fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: corpo, keepalive: true })
    .then(async (r) => { if (r.status === 429) aoLimitar?.(); return r.ok && (await r.json()).ok === true; })
    .catch(() => false);
}

export { soDigitos, semPais, whatsValido, temLink } from '../../lib/contato.js';
