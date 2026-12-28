'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import './../home-inteligente.css';
import './../cartas-inteligente.css';
import './../paginas-inteligente.css';
import { WHATSAPP, TABELA_HS, PRAZO_ALT } from '../content';
import { enviaLead, whatsValido } from './lead';
import { AG as C } from './paginasCopy';

const OBJETIVOS = ['Imóvel', 'Veículo', 'Patrimônio'];
function diasUteis() {
  const hoje = new Date(); const d = new Date(hoje);
  // Feriados nacionais (mês-dia). Os móveis precisam ser atualizados a cada ano.
  const FIXOS = ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'];
  // Carnaval, Sexta-feira Santa e Corpus Christi são calculados a partir da Páscoa, para qualquer ano.
  const moveis = (ano) => {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const pascoa = new Date(ano, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
    return [-48, -47, -2, 60].map((n) => new Date(ano, pascoa.getMonth(), pascoa.getDate() + n).toDateString());
  };
  const feriado = (x) => { const md = `${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; return FIXOS.includes(md) || moveis(x.getFullYear()).includes(x.toDateString()); };
  const amanha = new Date(hoje); amanha.setDate(hoje.getDate() + 1);
  const proximo = () => {
    do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6 || feriado(d));
    return d.toDateString() === amanha.toDateString() ? 'Amanhã' : d.toLocaleDateString('pt-BR', { weekday: 'long' }).replace(/^./, (c) => c.toUpperCase());
  };
  return [`${proximo()} às 9h`, `${proximo()} às 14h`];
}

export default function AgendarInteligente() {
  const [horarios, setHorarios] = useState(['Próximo dia útil às 9h', 'Dia útil seguinte às 14h']);
  const [objetivo, setObjetivo] = useState(OBJETIVOS[0]);
  const [horario, setHorario] = useState(0);
  const [erros, setErros] = useState({});
  const [plano, setPlano] = useState(null);
  const [enviado, setEnviado] = useState(null);

  useEffect(() => {
    setHorarios(diasUteis());
    if (window.location.hash === '#diagnostico') { const ir = () => document.querySelector(new URLSearchParams(window.location.search).get('credito') ? '.ag-form' : '#diagnostico')?.scrollIntoView(); setTimeout(ir, 60); setTimeout(ir, 600); }
    // Só aceitamos carta que existe na tabela; prazo e parcela saem dela, nunca do link.
    const q = new URLSearchParams(window.location.search);
    const bem = q.get('bem') === 'veiculo' ? 'veiculo' : q.get('bem') === 'imovel' ? 'imovel' : null;
    const linha = bem && TABELA_HS[bem].find((l) => l[0] === Number(q.get('credito')));
    if (!linha) return;
    const opcao = PRAZO_ALT[bem][linha[0]];
    const alt = opcao && Number(q.get('prazo')) === opcao[2] ? opcao : null;
    const [credito, integral, metade, prazo] = alt ? [linha[0], ...alt] : linha;
    const f0 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    const f2 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
    const objetivoPlano = bem === 'imovel' ? 'Imóvel' : 'Veículo';
    setObjetivo(objetivoPlano);
    setPlano({ objetivo: objetivoPlano, texto: `carta de ${f0(credito)} para ${objetivoPlano.toLowerCase()}, ${prazo} meses, ${q.get('cheia') ? `parcela cheia de ${f2(integral)}` : `½ parcela de ${f2(metade)}`}` });
  }, []);

  // Os botões do simulador da home descem até aqui já com o plano montado,
  // e o plano acompanha as trocas feitas depois no simulador.
  const daHome = useRef(false);
  useEffect(() => {
    const aplica = (json) => { const p = JSON.parse(json); setPlano(p); setObjetivo(p.objetivo); setEnviado(null); };
    const leva = (e) => {
      const a = e.target.closest('a[data-plano]');
      if (!a) return;
      daHome.current = true; aplica(a.dataset.plano); track('simulacao_diagnostico', { origem: 'home' });
    };
    const mudou = (e) => { if (daHome.current) aplica(e.detail); };
    document.addEventListener('click', leva);
    window.addEventListener('hi-plano', mudou);
    return () => { document.removeEventListener('click', leva); window.removeEventListener('hi-plano', mudou); };
  }, []);

  // Se a pessoa troca o objetivo no formulário, a conta de outro bem não vai junto.
  const planoValido = plano && plano.objetivo === objetivo ? plano.texto : null;
  const ultimoEnvio = useRef({ t: 0, texto: '' });
  const tentativa = useRef(0);

  // Acompanha o registro: avisa se não confirmar. Uma resposta atrasada ainda corrige o aviso.
  function registra(dados) {
    const n = ++tentativa.current;
    const marca = (estado) => setEnviado((x) => (x && n === tentativa.current ? { ...x, estado } : x));
    const prazo = setTimeout(() => setEnviado((x) => (x && n === tentativa.current && x.estado === 'enviando' ? { ...x, estado: 'falhou' } : x)), 12000);
    enviaLead(dados, () => setEnviado((x) => (x && n === tentativa.current ? { ...x, limite: true } : x))).then((ok) => {
      clearTimeout(prazo);
      marca(ok ? 'ok' : 'falhou');
      if (!ok) track('formulario_falhou');
    });
  }

  function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const nome = form.nome.value.trim();
    const whatsapp = form.whatsapp.value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '');
    const cidade = form.cidade.value.trim();
    const novos = {};
    if (!nome) novos.nome = C.eNome;
    else if (/https?:|www\./i.test(nome)) novos.nome = C.eNomeLink;
    if (!whatsValido(whatsapp)) novos.whatsapp = C.eWhats;
    if (!form.ok.checked) novos.ok = C.eOk;
    setErros(novos);
    if (Object.keys(novos).length) { form[Object.keys(novos)[0]].focus(); return; }
    const h = horarios[horario];
    const texto = `Olá, João! Sou ${nome}${cidade ? `, de ${cidade}` : ''}. Quero conquistar: ${objetivo}.${planoValido ? ` Fiz a conta no simulador: ${planoValido}.` : ''} Melhor horário para a ligação: ${h.toLowerCase()}. Meu WhatsApp: ${whatsapp}.`;
    // Só barra o envio repetido; uma correção vai na hora.
    if (texto === ultimoEnvio.current.texto && Date.now() - ultimoEnvio.current.t < 4000) return;
    ultimoEnvio.current = { t: Date.now(), texto };
    const dados = { origem: 'agendamento', nome, whatsapp, cidade, respostas: { Objetivo: objetivo, Horário: h, ...(planoValido ? { Simulação: planoValido } : {}) }, consentimento: true, isca: form.ci_vazio.value };
    track('formulario_enviado', { objetivo });
    const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    setEnviado({ link, horario: h, dados, estado: 'enviando' });
    registra(dados);
    window.open(link, '_blank', 'noopener');
  }

  const campo = (id, rot, props) => (
    <div className="ag-campo">
      <label htmlFor={`ag-${id}`}>{rot}</label>
      <input id={`ag-${id}`} name={id} aria-invalid={!!erros[id]} aria-describedby={erros[id] ? `ag-e-${id}` : undefined} {...props} />
      {erros[id] && <p id={`ag-e-${id}`} className="ag-erro" role="alert">{erros[id]}</p>}
    </div>
  );

  return (
    <section className="hi ag" id="diagnostico" aria-labelledby="ag-t">
      <div className="ag-grade">
        <div className="ag-texto">
          <h2 id="ag-t" className="hi-h2">{C.h2}</h2>
          <p className="ag-lead">{C.lead}</p>
          <p className="ag-leva-t">{C.levaT}</p>
          <ul className="ag-leva">{C.leva.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="ag-agenda">{C.agenda}</p>
          <figure className="ag-prova">
            <blockquote>“Assim que eu vi que deu certo, que funcionava, eu fiz mais três cartas”</blockquote>
            <figcaption>Paulo, corretor de seguros e investidor. Relato individual: contemplação por sorteio ou lance, sem data garantida.</figcaption>
          </figure>
        </div>
        <form className="ag-form" onChange={(e) => { setEnviado(null); const c = e.target.name; setErros((x) => (x[c] ? { ...x, [c]: undefined } : x)); }} onClickCapture={(e) => { if (e.target.closest('.seg button')) setEnviado(null); }} noValidate onSubmit={enviar}>
          {planoValido && <p className="plano-vindo ag-plano" role="status">{C.plano.replace('{plano}', planoValido)}</p>}
          {campo('nome', C.lNome, { type: 'text', autoComplete: 'name', placeholder: C.pNome })}
          {campo('whatsapp', C.lWhats, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '(19) 99999-9999' })}
          {campo('cidade', C.lCidade, { type: 'text', autoComplete: 'address-level2', placeholder: C.pCidade })}
          <div role="group" aria-labelledby="ag-r-obj"><span className="rotulo" id="ag-r-obj">{C.lObj}</span>
            <div className="seg">{OBJETIVOS.map((o) => <button key={o} type="button" aria-pressed={objetivo === o} onClick={() => setObjetivo(o)}>{o}</button>)}</div></div>
          <div role="group" aria-labelledby="ag-r-h"><span className="rotulo" id="ag-r-h">{C.lHora}</span>
            <div className="seg">{horarios.map((h, i) => <button key={h} type="button" aria-pressed={horario === i} onClick={() => setHorario(i)}>{h}</button>)}</div></div>
          <label className="ag-ok"><input type="checkbox" name="ok" aria-invalid={!!erros.ok} aria-describedby={erros.ok ? 'ag-e-ok' : undefined} /><span>{C.ok} <a href="/privacidade" target="_blank" rel="noopener">{C.okLink}</a></span></label>
          {erros.ok && <p id="ag-e-ok" className="ag-erro" role="alert">{erros.ok}</p>}
          <input type="text" name="ci_vazio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="ag-isca" />
          <button type="submit" className="bt bt-ouro ag-enviar" disabled={enviado?.estado === 'enviando' || enviado?.estado === 'ok'}>{enviado?.estado === 'ok' ? 'Pedido enviado' : enviado?.estado === 'enviando' ? 'Registrando...' : C.enviar}</button>
          <p className="ag-calma">{C.calma}</p>
          <div role="status">
            {enviado && enviado.estado !== 'falhou' && <p className={enviado.estado === 'ok' ? 'ag-feito' : 'ag-calma'}>{enviado.estado === 'ok' ? <><strong>Pedido registrado: {enviado.horario}.</strong> Vou confirmar o horário com você.</> : 'Registrando o seu pedido...'} Se o WhatsApp não abriu, <a href={enviado.link} target="_blank" rel="noopener noreferrer">toque aqui para enviar a mensagem</a>.</p>}
            {enviado?.estado === 'falhou' && <div className="ag-falhou">
              <p>{enviado.limite ? 'Recebi vários envios seguidos daqui e o site pausou por alguns minutos.' : 'Não consegui confirmar o registro do seu pedido.'} Para garantir o horário, envie a mensagem pelo WhatsApp.</p>
              <a href={enviado.link} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp</a>
              <button type="button" onClick={() => { setEnviado((x) => ({ ...x, estado: 'enviando' })); registra(enviado.dados); }}>Tentar registrar de novo</button>
            </div>}
          </div>
        </form>
      </div>
    </section>
  );
}

export function FaqAgendar() {
  return (
    <section className="hi ag ag-so-faq">
      <div className="ag-faq">
        <h2 className="hi-h2 ag-faq-t">{C.faqH}</h2>
        <div className="faq">
          {C.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          <a href="/duvidas" className="ci-link claro">{C.todas}</a>
        </div>
      </div>
    </section>
  );
}
