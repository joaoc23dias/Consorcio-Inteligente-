'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import './../home-inteligente.css';
import './../cartas-inteligente.css';
import { WHATSAPP } from '../content';
import { COPY as C } from './cartasCopy';
import RegistroRapido from './RegistroRapido';

const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

function Seg({ opcoes, valor, onChange, rotulo, id }) {
  return (
    <div role="group" aria-labelledby={id}>
      <span className="rotulo" id={id}>{rotulo}</span>
      <div className="seg">
        {opcoes.map(([v, t]) => (
          <button key={v} type="button" aria-pressed={valor === v} onClick={() => onChange(v)}>{t}</button>
        ))}
      </div>
    </div>
  );
}

function Comprar() {
  const [r, setR] = useState({ bem: '', entrada: '', renda: '', prazo: '' });
  const set = (k) => (v) => { setR((x) => ({ ...x, [k]: v })); track('cartas_triagem', { [k]: v }); };
  const q = C.buy.q;
  const n = Object.values(r).filter(Boolean).length;
  const rotulo = (k) => (q[k].op.find(([v]) => v === r[k]) || [, ''])[1].toLowerCase();

  let v = null;
  if (r.entrada === 'nao') v = { ...C.buy.v1, href: '/simulador', interno: true, href2: wa('Olá, João. Vim pela página de cartas contempladas. Ainda não tenho a entrada e quero entender o consórcio estratégico.') };
  else if (n === 4 && r.renda === 'nao') v = { ...C.buy.v2, href: wa(fill(C.buy.v2.msg, { bem: rotulo('bem') })), href2: '/simulador' };
  else if (n === 4 && r.prazo === 'planejar') v = { ...C.buy.v3, href: '/#diagnostico', interno: true, href2: wa(fill(C.buy.v4.msg, { bem: rotulo('bem'), entrada: rotulo('entrada'), renda: rotulo('renda'), prazo: rotulo('prazo') })) };
  else if (n === 4) {
    const extra = [r.entrada === 'parte' && C.buy.v4.parte, r.renda === 'naosei' && C.buy.v4.naosei].filter(Boolean).join(' ');
    v = { ...C.buy.v4, body: `${C.buy.v4.body}${extra ? ` ${extra}` : ''}`,
      href: wa(fill(C.buy.v4.msg, { bem: rotulo('bem'), entrada: rotulo('entrada'), renda: rotulo('renda'), prazo: rotulo('prazo') })), href2: '#transferencia' };
  }

  return (
    <div className="ci-perg">
      {['bem', 'entrada', 'renda', 'prazo'].map((k) => (
        <div key={k}>
          <Seg id={`cq-${k}`} rotulo={q[k].label} opcoes={q[k].op} valor={r[k]} onChange={set(k)} />
          {q[k].hint && <p className="ci-hint">{q[k].hint}</p>}
        </div>
      ))}
      <Veredito v={v} faltam={4 - n} />
      {v && <RegistroRapido origem="cartas-compra" objetivo="Comprar carta contemplada" resumo={`Cartas, compra: ${['bem', 'entrada', 'renda', 'prazo'].filter((k) => r[k]).map((k) => `${k} ${rotulo(k)}`).join(', ')}.`} />}
    </div>
  );
}

// Reais com centavos opcionais: o que vem depois da vírgula não entra no valor inteiro.
const moeda = (v) => {
  const [inteiro, ...resto] = v.split(',');
  const d = inteiro.replace(/\D/g, '');
  if (!d) return '';
  const reais = Number(d).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  return resto.length ? `${reais},${resto.join('').replace(/\D/g, '').slice(0, 2)}` : reais;
};

function Vender() {
  const [r, setR] = useState({ cont: '', bem: '', credito: '', pagas: '' });
  const set = (k) => (v) => setR((x) => ({ ...x, [k]: v }));
  const q = C.sell.q;
  const bem = (q.bem.op.find(([x]) => x === r.bem) || [, ''])[1].toLowerCase();
  const dados = { bem: bem || 'consórcio', credito: r.credito || 'a informar', pagas: r.pagas || 'a informar' };
  let v = null;
  if (r.cont === 'sim') v = { ...C.sell.v1, href: wa(fill(C.sell.v1.msg, dados)), href2: '#transferencia' };
  else if (r.cont === 'nao') v = { ...C.sell.v2, href: wa(fill(C.sell.v2.msg, dados)) };
  return (
    <div className="ci-perg">
      <div><Seg id="cv-cont" rotulo={q.cont.label} opcoes={q.cont.op} valor={r.cont} onChange={set('cont')} /><p className="ci-hint">{q.cont.hint}</p></div>
      <Seg id="cv-bem" rotulo={q.bem.label} opcoes={q.bem.op} valor={r.bem} onChange={set('bem')} />
      <div className="ci-campos">
        <label><span className="rotulo">{q.credito.label}</span>
          <input inputMode="numeric" placeholder={q.credito.ph} value={r.credito} onChange={(e) => set('credito')(moeda(e.target.value))} /></label>
        <label><span className="rotulo">{q.pagas.label}</span>
          <input inputMode="numeric" placeholder={q.pagas.ph} value={r.pagas} onChange={(e) => set('pagas')(e.target.value.replace(/\D/g, ''))} /></label>
      </div>
      <Veredito v={v} faltam={r.cont ? 0 : 1} />
      {v && <RegistroRapido origem="cartas-venda" objetivo="Vender carta contemplada" resumo={`Cartas, venda: ${dados.bem}, contemplada ${r.cont === 'sim' ? 'sim' : 'não'}, crédito ${dados.credito}, parcelas pagas ${dados.pagas}.`} />}
    </div>
  );
}

function Veredito({ v, faltam }) {
  const ref = useRef(null);
  const chave = v?.title;
  useEffect(() => {
    if (!chave) return;
    const el = ref.current, r = el.getBoundingClientRect();
    if (r.bottom > innerHeight - (innerWidth <= 860 ? 96 : 24))
      el.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [chave]);
  return (
    <div ref={ref} className={`ci-veredito${v ? ' hi-on' : ''}`} role="status" aria-live="polite">
      {v ? (
        <div key={chave}>
          <h2>{v.title}</h2>
          <p>{v.body}</p>
          <div className="ci-acoes">
            <a className="bt bt-ouro" href={v.href} {...(v.interno ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              onClick={() => track('cartas_veredito', { t: v.title })}>{v.cta}</a>
            {v.cta2 && <a className="ci-link" href={v.href2} {...(/^https/.test(v.href2) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{v.cta2}</a>}
          </div>
        </div>
      ) : (
        <p className="ci-espera">{faltam > 1 ? C.panel.wait.replace('{n}', faltam) : C.panel.wait1}</p>
      )}
    </div>
  );
}

// Documento de cessão em traço dourado: cada etapa acende uma parte.
function Documento({ etapa }) {
  const on = (i) => (etapa >= i ? 'on' : '');
  return (
    <svg viewBox="0 0 360 440" className="ci-doc" aria-hidden="true">
      <rect x="40" y="20" width="280" height="400" rx="6" className="d-base" />
      <g className={`d-p ${on(0)}`}>
        <path d="M76 70h150M76 92h208M76 114h120" />
        <circle cx="282" cy="76" r="14" />
      </g>
      <g className={`d-p ${on(1)}`}>
        <path d="M76 156h208M76 156v74h208v-74M180 156v74M76 193h208" />
      </g>
      <g className={`d-p ${on(2)}`}>
        <path d="M76 290c18-22 30 14 46-6s24-18 34 4 22-6 30-12" />
        <path d="M76 304h110" />
      </g>
      <g className={`d-p ${on(3)}`}>
        <circle cx="262" cy="300" r="34" />
        <circle cx="262" cy="300" r="26" />
        <path d="M249 300l9 9 17-19" />
      </g>
      <g className={`d-p ${on(4)}`}>
        <path d="M84 388l38-30 38 30M92 382v22h60v-22M115 404v-14h14v14" />
        <path d="M184 396h96" />
      </g>
    </svg>
  );
}

function Transferencia() {
  const [etapa, setEtapa] = useState(0);
  const lista = useRef(null);
  useEffect(() => {
    const itens = [...lista.current.querySelectorAll('.passo')];
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setEtapa(Number(e.target.dataset.i)); });
    }, { rootMargin: innerWidth <= 980 ? '-58% 0px -36% 0px' : '-45% 0px -45% 0px' });
    itens.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="mes ci-trans" id="transferencia" aria-labelledby="ci-t2">
      <div className="mes-cab">
        <h2 id="ci-t2" className="hi-h2">{C.trans.h2}</h2>
        <p>{C.trans.sub}</p>
      </div>
      <div className="mes-grade">
        <ol className="passos" ref={lista}>
          {C.trans.steps.map((s, i) => (
            <li key={s.h3} className={`passo${etapa === i ? ' hi-on' : ''}`} data-i={i}>
              <small>{s.label}</small><h3>{s.h3}</h3><p>{s.p}</p>
            </li>
          ))}
        </ol>
        <div className="palco ci-palco">
          <Documento etapa={etapa} />
        </div>
      </div>
    </section>
  );
}

function Video() {
  const box = useRef(null);
  const tocar = () => {
    const v = box.current.querySelector('video');
    box.current.classList.add('tocando'); v.controls = true; v.play(); v.focus(); track('cartas_video', {});
  };
  return (
    <div className="vbox" ref={box}>
      <video src="/casos/caso-investidor-v4.mp4" poster="/casos/caso-investidor-v4.jpg" playsInline preload="none" aria-label="Depoimento de Paulo, investidor" />
      <button type="button" className="vplay" onClick={tocar} aria-label="Assistir · 0:20, depoimento do Paulo">
        <span className="circ"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" /></svg></span><span>Assistir · 0:20</span>
      </button>
    </div>
  );
}

export default function CartasInteligente() {
  const [modo, setModo] = useState('comprar');
  useEffect(() => {
    if (window.location.hash === '#vender') setModo('vender');
  }, []);
  return (
    <div className="hi ci">
      <section className="ci-topo" id="triagem" aria-labelledby="ci-t1">
        
        <div className="ci-grade">
          <div className="ci-esq">
            <nav className="ci-migalha" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Cartas contempladas</span></nav>
            <h1 id="ci-t1" className="hi-h1">{C.hero.h1}</h1>
            <a className="hi-atalho" href="https://wa.me/5519998187567?text=Ol%C3%A1%20Jo%C3%A3o%2C%20quero%20falar%20sobre%20carta%20contemplada." target="_blank" rel="noopener noreferrer">Prefiro falar agora no WhatsApp</a>
            <p className="ci-lead">{C.hero.lead}</p>
            <div className="hi-prova ci-prova"><img src="/hi/joao-avatar-v4.webp" alt="" width="64" height="64" /><p><b className="hi-num">+R$ 50 mi</b><span>em crédito contratado por João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios.</span></p></div>
            <p className="ci-confia">{C.hero.trust}</p>
          </div>
          <div className="ci-painel" id={modo}>
            <div className="seg ci-modo" role="group" aria-label={C.panel.aria}>
              {[['comprar', C.panel.buy], ['vender', C.panel.sell]].map(([m, t]) => (
                <button key={m} type="button" aria-pressed={modo === m} onClick={() => { setModo(m); track('cartas_modo', { m }); }}>{t}</button>
              ))}
            </div>
            {modo === 'comprar' ? <Comprar /> : <Vender />}
            <p className="ci-micro">{C.panel.micro}</p>
          </div>
        </div>
      </section>

      <Transferencia />

      <section className="ci-quem" aria-labelledby="ci-t3">
        <div className="ci-quem-grade">
          <h2 id="ci-t3" className="hi-h2">{C.quem.h2}</h2>
          <div>
            <dl className="ci-linhas">
              {C.quem.rows.map((x) => (
                <div key={x.k}>
                  <dt>{x.logo ? <img src={x.logo} alt={x.k} height="30" /> : x.k}</dt>
                  <dd>{x.t}{x.link && <> <a href={x.link.href} target="_blank" rel="noopener noreferrer">{x.link.t}</a></>}</dd>
                </div>
              ))}
            </dl>
            <p className="ci-gaveta">{C.quem.gaveta}</p>
          </div>
        </div>
      </section>

      <section className="ci-caso" aria-labelledby="ci-t4">
        <div className="ci-caso-grade">
          <div className="ci-video"><Video /></div>
          <div>
            <h2 id="ci-t4" className="hi-h2">{C.caso.h2}</h2>
            {C.caso.p.map((t) => <p key={t} className="ci-caso-p">{t}</p>)}
            <p className="aviso">{C.caso.aviso}</p>
          </div>
        </div>
      </section>

      <section className="ci-faq" aria-labelledby="ci-t5">
        <div className="ci-faq-grade">
          <h2 id="ci-t5" className="hi-h2">{C.faq.h2}</h2>
          <div className="faq">
            {C.faq.itens.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}{f.links && f.links.map(([t, h]) => <span key={h}> <a href={h} target="_blank" rel="noopener noreferrer">{t}</a></span>)}</p></details>)}
          </div>
        </div>
      </section>

      <section className="ci-fim" aria-labelledby="ci-t6">
        <div className="ci-fim-grade">
          <h2 id="ci-t6" className="hi-h2">{C.fim.h2}</h2>
          <div>
            <div className="ci-fim-quem"><img src="/hi/joao-avatar-v4.webp" alt="" width="56" height="56" /><p>{C.fim.p}</p></div>
            <div className="ci-acoes">
              <a className="bt bt-ouro" href={wa(C.fim.msg)} target="_blank" rel="noopener noreferrer" onClick={() => track('cartas_whatsapp', { lado: 'fim' })}>{C.fim.cta}</a>
              <a className="ci-link claro" href="/#diagnostico">{C.fim.cta2}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
