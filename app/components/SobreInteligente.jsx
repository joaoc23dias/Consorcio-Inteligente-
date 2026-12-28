'use client';
import { useState } from 'react';
import Image from 'next/image';
import { track } from '@vercel/analytics';
import './../home-inteligente.css';
import './../cartas-inteligente.css';
import './../paginas-inteligente.css';
import { WHATSAPP, ESCRITORIOS } from '../content';
import { SOBRE as C } from './paginasCopy';
import Selos from './Selos';

const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const mapsUrl = (e) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.endereco}, ${e.cidade}, SP`)}`;

// Posição real das cidades (latitude e longitude), sem mapa de terceiros.
const CIDADES = [
  { n: 'Ribeirão Preto', lat: -21.177, lon: -47.810, esc: true, rot: 'dir' },
  { n: 'Mococa', lat: -21.467, lon: -47.004, esc: true, rot: 'esq' },
  { n: 'São José do Rio Pardo', lat: -21.596, lon: -46.889, esc: true, rot: 'dir' },
  { n: 'Guaxupé', lat: -21.305, lon: -46.712, rot: 'dir' },
  { n: 'Monte Santo de Minas', lat: -21.190, lon: -46.980, rot: 'dir' },
  { n: 'Tambaú', lat: -21.705, lon: -47.274, rot: 'esq' },
  { n: 'Casa Branca', lat: -21.774, lon: -47.086, rot: 'esq' },
];
const MW = 640, MH = 400;
const px = (c) => [60 + ((c.lon + 47.9) / 1.3) * (MW - 140), 50 + ((-21.1 - c.lat) / 0.75) * (MH - 100)];

function Mapa() {
  const [ativo, setAtivo] = useState('Mococa');
  const esc = ESCRITORIOS.find((e) => e.cidade === ativo);
  return (
    <div className="ps-mapa-grade">
      <div>
        <div className="ps-cidades" role="group" aria-label={C.mapaAria}>
          {ESCRITORIOS.map((e) => (
            <button key={e.cidade} type="button" aria-pressed={ativo === e.cidade} onClick={() => { setAtivo(e.cidade); track('sobre_cidade', { c: e.cidade }); }}>
              <b>{e.cidade}</b><span>{C.notas[e.cidade]}</span>
            </button>
          ))}
        </div>
        <div className="ps-endereco" aria-live="polite">
          <address>{esc.endereco}, {esc.cidade} (SP)</address>
          <a className="ci-link claro" href={mapsUrl(esc)} target="_blank" rel="noopener noreferrer" onClick={() => track('sobre_mapa', { cidade: esc.cidade })}>{C.comoChegar}</a>
        </div>
        <p className="ps-regiao">{C.regiao}</p>
      </div>
      <svg aria-hidden="true" className="ps-svg" viewBox={`0 0 ${MW} ${MH}`} role="img" aria-label={C.mapaImg}>
        {CIDADES.filter((c) => c.esc).map((c, i, a) => {
          if (!i) return null; const [x1, y1] = px(a[i - 1]); const [x2, y2] = px(c);
          return <line key={c.n} x1={x1} y1={y1} x2={x2} y2={y2} className="ps-rota" />;
        })}
        {CIDADES.map((c) => {
          const [x, y] = px(c); const on = c.n === ativo; const dx = (c.rot === 'esq' ? -1 : 1) * (c.esc ? (on ? 28 : 22) : 12);
          return (
            <g key={c.n} className={`${c.esc ? 'ps-esc' : 'ps-reg'}${on ? ' on' : ''}`} onClick={c.esc ? () => setAtivo(c.n) : undefined}>
              {c.esc && <circle cx={x} cy={y} r={on ? 20 : 13} className="ps-halo" />}
              <circle cx={x} cy={y} r={c.esc ? 6 : 3.5} className="ps-dot" />
              <text x={x + dx} y={y + 5} textAnchor={c.rot === 'esq' ? 'end' : 'start'}>{c.n}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function SobreInteligente() {
  return (
    <div className="hi pi">
      <section className="pi-topo ps-topo" aria-labelledby="ps-t1">
        <div className="pi-grade ps-topo-grade">
          <div>
            <nav className="ci-migalha" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Sobre</span></nav>
            <h1 id="ps-t1" className="hi-h1 ps-h1">{C.h1}</h1>
            <p className="ci-lead">{C.lead}</p>
            <p className="ps-agenda">{C.agenda}</p>
            <div className="ci-acoes">
              <a className="bt bt-ouro" href="/#diagnostico" onClick={() => track('sobre_cta', { onde: 'topo' })}>{C.cta}</a>
              <a className="ci-link claro" href={wa(C.msg)} target="_blank" rel="noopener noreferrer" onClick={() => track('sobre_whatsapp', { onde: 'topo' })}>{C.cta2}</a>
            </div>
          </div>
          <figure className="ps-retrato">
            <Image src="/hi/joao-retrato-v2.webp" alt="João Dias, especialista em consórcio estratégico" width={1040} height={1299} priority sizes="(max-width: 980px) 90vw, 520px" />
          </figure>
        </div>
      </section>

      <section className="pi-sec ps-como" aria-labelledby="ps-t2">
        <div className="ps-como-wrap">
          <h2 id="ps-t2" className="hi-h2">{C.comoH2}</h2>
          <ol className="ps-etapas">
            {C.etapas.map((e) => (
              <li key={e.h3}><h3>{e.h3}</h3><p>{e.p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ci-quem ps-quem" aria-labelledby="ps-t3">
        <div className="ci-quem-grade">
          <h2 id="ps-t3" className="hi-h2">{C.quemH2}</h2>
          <div>
            <dl className="ci-linhas">
              <div><dt><img src="/logo-gaia-vermelho.png" alt="Gaia Group" height="30" /></dt><dd>{C.gaia}</dd></div>
              <div><dt><img src="/logo-hs.png" alt="HS Consórcios" height="30" /></dt><dd>{C.hs}</dd></div>
            </dl>
            <p className="ci-gaveta">{C.fonte}</p>
            <Selos className="selos-quem" />
          </div>
        </div>
      </section>

      <section className="ps-onde" aria-labelledby="ps-t4">
        <div className="ps-onde-wrap">
          <h2 id="ps-t4" className="hi-h2">{C.ondeH2}</h2>
          <Mapa />
        </div>
      </section>

      <section className="pi-sec ps-docs" aria-labelledby="ps-t5">
        <div className="ci-quem-grade">
          <h2 id="ps-t5" className="hi-h2">{C.docsH2}</h2>
          <dl className="ci-linhas">
            {C.docs.map((d) => (
              <div key={d.href}><dt className="ps-doc-t"><a href={d.href} target="_blank" rel="noopener noreferrer">{d.t}</a></dt><dd>{d.d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ci-fim" aria-labelledby="ps-t6">
        <div className="ci-fim-grade">
          <h2 id="ps-t6" className="hi-h2">{C.fimH2}</h2>
          <div><p>{C.fimP}</p>
            <div className="ci-acoes"><a className="bt bt-ouro" href="/#diagnostico" onClick={() => track('sobre_cta', { onde: 'fim' })}>{C.cta}</a><a className="ci-link claro" href={wa(C.msg)} target="_blank" rel="noopener noreferrer">{C.cta2}</a></div></div>
        </div>
      </section>
    </div>
  );
}
