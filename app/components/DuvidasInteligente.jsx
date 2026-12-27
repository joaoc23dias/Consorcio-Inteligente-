'use client';
import { useMemo, useState } from 'react';
import { track } from '@vercel/analytics';
import './../home-inteligente.css';
import './../cartas-inteligente.css';
import './../paginas-inteligente.css';
import { WHATSAPP } from '../content';
import { DUV as C } from './paginasCopy';

const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const norm = (s) => s.toLowerCase().replace(/½/g, 'meia ').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function DuvidasInteligente() {
  const [tema, setTema] = useState('');
  const [busca, setBusca] = useState('');
  const lista = useMemo(() => {
    const b = norm(busca.trim());
    return C.itens.filter((f) => (!tema || f.tema === tema) && (!b || norm(`${f.q} ${f.a} ${f.k || ''}`).includes(b)));
  }, [tema, busca]);
  const contagem = (t) => C.itens.filter((f) => f.tema === t).length;

  return (
    <div className="hi pi">
      <section className="pi-topo pd-topo" aria-labelledby="pd-t1">
        <div className="pd-wrap">
          <nav className="ci-migalha" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span>Dúvidas</span></nav>
          <h1 id="pd-t1" className="hi-h1 pd-h1">{C.h1}</h1>
          <p className="ci-lead">{C.lead}</p>
          <label className="pd-busca">
            <span className="sr">{C.buscaAria}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={busca} placeholder={C.busca} onChange={(e) => setBusca(e.target.value)} />
          </label>
          <div className="pd-temas" role="group" aria-label={C.temasAria}>
            <button type="button" aria-pressed={!tema} onClick={() => setTema('')}>{C.todos} <span>{C.itens.length}</span></button>
            {C.temas.map((t) => (
              <button key={t} type="button" aria-pressed={tema === t} onClick={() => { setTema(t); track('duvidas_tema', { t }); }}>{t} <span>{contagem(t)}</span></button>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-lista" aria-label={C.listaAria}>
        <div className="pd-wrap">
          <p className="pd-conta" role="status">{lista.length === 1 ? C.uma : C.varias.replace('{n}', lista.length)}</p>
          {lista.length ? (
            <div className="faq">
              {lista.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}{f.links && f.links.map(([t, h]) => <span key={h}> <a href={h} target="_blank" rel="noopener noreferrer">{t}</a></span>)}</p></details>
              ))}
            </div>
          ) : (
            <div className="pd-vazio">
              <h2>{C.vazioH}</h2><p>{C.vazioP}</p>
              <a className="bt bt-ouro" href={wa(C.msg.replace('{pergunta}', busca.trim() || '...'))} target="_blank" rel="noopener noreferrer" onClick={() => track('duvidas_vazia', { busca })}>{C.vazioCta}</a>
            </div>
          )}
        </div>
      </section>

      <section className="ci-quem pd-extra" aria-labelledby="pd-t2">
        <div className="ci-quem-grade">
          <h2 id="pd-t2" className="hi-h2">{C.guiaH}</h2>
          <div>
            <p className="ci-caso-p" style={{ marginTop: 0 }}>{C.guiaP}</p>
            <div className="ci-acoes"><a className="bt bt-ouro" href={wa(C.guiaMsg)} target="_blank" rel="noopener noreferrer" onClick={() => track('guia_whatsapp', {})}>{C.guiaCta}</a></div>
            <div className="pd-parceiro">
              <h3>{C.parcH}</h3><p>{C.parcP}</p>
              <a className="ci-link" href={wa(C.parcMsg)} target="_blank" rel="noopener noreferrer">{C.parcCta}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="ci-fim" aria-labelledby="pd-t3">
        <div className="ci-fim-grade">
          <h2 id="pd-t3" className="hi-h2">{C.fimH2}</h2>
          <div><p>{C.fimP}</p>
            <div className="ci-acoes"><a className="bt bt-ouro" href="/#diagnostico">{C.fimCta}</a><a className="ci-link claro" href={wa(C.msg.replace('{pergunta}', '...'))} target="_blank" rel="noopener noreferrer">{C.fimCta2}</a></div></div>
        </div>
      </section>
    </div>
  );
}
