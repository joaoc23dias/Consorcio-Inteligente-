'use client';
import { useMemo, useState } from 'react';
import { track } from '@vercel/analytics';
import './../home-inteligente.css';
import './../cartas-inteligente.css';
import './../paginas-inteligente.css';
import { WHATSAPP, TABELA_HS, PRAZO_ALT, NOTA_PRAZO } from '../content';
import { totalConsorcio } from '../raiox';
import { SIM as C } from './paginasCopy';
import LinhaBem from './LinhaBem';
import RegistroRapido from './RegistroRapido';

const brl0 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const brl2 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const mil = (v) => (v >= 1e6 ? `R$ ${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi` : `R$ ${Math.round(v / 1000)} mil`);
const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

// Financiamento de referência (mesma base do Raio-X): Price, sem TR, seguros e tarifas.
const FIN = { imovel: { taxa: 0.1099, meses: 360, entrada: 0.2 }, veiculo: { taxa: 0.2642, meses: 48, entrada: 0.2 } };
const price = (pv, aa, n) => { const i = (1 + aa) ** (1 / 12) - 1; return (pv * i) / (1 - (1 + i) ** -n); };

export default function SimuladorInteligente() {
  const [tipo, setTipo] = useState('imovel');
  const [idx, setIdx] = useState(6);
  const [meia, setMeia] = useState(true);
  const [longo, setLongo] = useState(false);
  const tab = TABELA_HS[tipo];
  const i = Math.min(idx, tab.length - 1);
  const [credito, integral220, metade220, prazo220] = tab[i];
  const alt = PRAZO_ALT[tipo][credito];
  const usaAlt = Boolean(alt && longo);
  const [integral, metade, prazo] = usaAlt ? alt : [integral220, metade220, prazo220];

  const conta = useMemo(() => {
    const f = FIN[tipo];
    const entrada = credito * f.entrada;
    const pf = price(credito - entrada, f.taxa, f.meses);
    const finTotal = pf * f.meses + entrada;
    const consTotal = totalConsorcio(integral, prazo, tipo);
    return { pf, finTotal, consTotal, entrada, meses: f.meses };
  }, [tipo, credito, integral, prazo]);

  const max = Math.max(conta.finTotal, conta.consTotal);
  const antes = meia ? metade : integral;
  const linkDiag = `/?bem=${tipo}&credito=${credito}&${meia ? 'meia' : 'cheia'}=1${usaAlt ? `&prazo=${prazo}` : ''}#diagnostico`;
  const msg = fill(C.msg, { bem: tipo === 'imovel' ? 'imóvel' : 'veículo', credito: brl0(credito), prazo, parcela: brl2(antes), forma: meia ? '½ parcela' : 'parcela cheia' });
  const escolher = (t) => { setTipo(t); setIdx(t === 'imovel' ? 6 : 6); track('sim_bem', { t }); };

  return (
    <div className="hi pi">
      <section className="pi-topo" aria-labelledby="pi-t1">
        <div className="pi-grade">
          <div>
            <nav className="ci-migalha" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">/</span><span aria-current="page">Simulador</span></nav>
            <h1 id="pi-t1" className="hi-h1">{C.h1}</h1>
            <p className="ci-lead">{C.lead}</p>
            <div className="pi-ctrl">
              <div role="group" aria-labelledby="pi-r-bem"><span className="rotulo" id="pi-r-bem">{C.lBem}</span>
                <div className="seg">{[['imovel', 'Imóvel'], ['veiculo', 'Veículo']].map(([v, t]) => <button key={v} type="button" aria-pressed={tipo === v} onClick={() => escolher(v)}>{t}</button>)}</div></div>
              <div><label className="rotulo" htmlFor="pi-valor">{C.lValor}</label>
                <div className="pi-valor"><input id="pi-valor" type="range" min="0" max={tab.length - 1} step="1" value={i} onChange={(e) => setIdx(Number(e.target.value))} aria-valuetext={brl0(credito)} />
                  <output htmlFor="pi-valor" className="hi-num">{mil(credito)}</output></div>
                <div className="pi-marcas" aria-hidden="true"><span>{mil(tab[0][0])}</span><span>{mil(tab[tab.length - 1][0])}</span></div>
                <a className="ci-link claro pi-acima" href={wa(`Olá, João. Quero montar uma estratégia de consórcio acima de ${mil(tab[tab.length - 1][0])} (${tipo === 'imovel' ? 'imóvel' : 'veículo'}). Podemos conversar no diagnóstico patrimonial?`)} target="_blank" rel="noopener noreferrer">Acima de {mil(tab[tab.length - 1][0])}? Fale comigo</a>
                <p className="pi-mini" aria-hidden="true">{meia ? C.meia : C.cheia}: <b>{brl2(antes)}</b> por mês</p></div>
              {alt && <div role="group" aria-labelledby="pi-r-prazo"><span className="rotulo" id="pi-r-prazo">Prazo do plano</span>
                <div className="seg">{[[false, `${prazo220} meses`], [true, `${alt[2]} meses`]].map(([v, t]) => <button key={t} type="button" aria-pressed={longo === v} onClick={() => setLongo(v)}>{t}</button>)}</div>
                <p className="ci-hint">{NOTA_PRAZO[tipo]}</p></div>}
              <div role="group" aria-labelledby="pi-r-pag"><span className="rotulo" id="pi-r-pag">{C.lPag}</span>
                <div className="seg">{[[true, C.meia], [false, C.cheia]].map(([v, t]) => <button key={String(v)} type="button" aria-pressed={meia === v} onClick={() => setMeia(v)}>{t}</button>)}</div><p className="ci-hint">{meia ? C.hintMeia : C.hintCheia}</p></div>
            </div>
          </div>

          <div className="pi-painel">
            <p className="pi-sr" role="status">{tipo === 'imovel' ? 'Imóvel' : 'Veículo'} de {mil(credito)}: {brl2(antes)} por mês até a contemplação.</p>
            <div className="pi-bem"><LinhaBem nome={tipo === 'imovel' ? 'casa' : 'carro'} className="pi-ico" /><div><h2 className="hi-num">{tipo === 'imovel' ? 'Imóvel' : 'Veículo'} de {mil(credito)}</h2><p>{C.tabela} · {prazo} meses</p></div></div>
            <dl className="pi-leituras">
              <div><dt>Carta de crédito</dt><dd className="hi-num">{brl0(credito)}<small>pela tabela HS</small></dd></div>
              <div><dt>Prazo do plano</dt><dd className="hi-num">{prazo} meses<small>pela tabela HS</small></dd></div>
              <div className="pi-l-ouro"><dt>{C.rAntes}</dt><dd className="hi-num">{brl2(antes)}<small>{meia ? C.rAntesMeia : C.rAntesCheia}</small></dd></div>
              <div><dt>{C.rDepois}</dt><dd className="hi-num">{meia && <span className="pi-apartir">a partir de</span>}{brl2(integral)}<small>{meia ? C.rDepoisMeia : C.rDepoisCheia}</small></dd></div>
              <div><dt>{C.rRenda}</dt><dd className="hi-num">{brl0(integral * 3)}<small>{C.rRendaNota}</small></dd></div>
            </dl>
            <div className="pi-comp">
              <h3>{fill(C.compTitulo, { credito: mil(credito) })}</h3>
              <p className="pi-comp-nota">{C.compAviso}</p>
              <div className="pi-barra"><span className="pi-b-nome">{C.compCons}</span><i style={{ '--w': `${(conta.consTotal / max) * 100}%` }} className="pi-b-cons" /><b className="hi-num">{brl0(conta.consTotal)}</b></div>
              <div className="pi-barra"><span className="pi-b-nome">{C.compFin}</span><i style={{ '--w': `${(conta.finTotal / max) * 100}%` }} className="pi-b-fin" /><b className="hi-num">{brl0(conta.finTotal)}</b></div>
              <p className="pi-comp-nota">{fill(tipo === 'imovel' ? (usaAlt ? C.compNotaImovel.replace('taxa de administração de 22% e fundo de reserva de 1%', 'taxa de administração e fundo de reserva somando 24%') : C.compNotaImovel) : C.compNotaVeiculo, { entrada: brl0(conta.entrada), pf: brl2(conta.pf), meses: conta.meses })}</p>
            </div>
            <div className="ci-acoes">
              <a className="bt bt-ouro" href={linkDiag} onClick={() => track('simulacao_diagnostico', { tipo, credito })}>{C.cta}</a>
              <a className="ci-link claro" href={wa(msg)} target="_blank" rel="noopener noreferrer" onClick={() => track('simulacao_whatsapp', { tipo, credito })}>{C.cta2}</a>
            </div>
            <p className="ci-micro">{C.nota}</p>
            <RegistroRapido origem="simulador" objetivo={tipo === 'imovel' ? 'Imóvel' : 'Veículo'} resumo={`Simulador: carta de ${brl0(credito)}, ${prazo} meses, ${meia ? '½ parcela' : 'parcela cheia'} de ${brl2(antes)}.`} />
          </div>
        </div>
      </section>

      <section className="pi-sec pi-mostra" aria-labelledby="pi-t2">
        <div className="ci-quem-grade">
          <h2 id="pi-t2" className="hi-h2">{C.mostraH2}</h2>
          <dl className="ci-linhas">{C.mostra.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.t}</dd></div>)}</dl>
        </div>
      </section>

      <section className="ci-fim" aria-labelledby="pi-t3">
        <div className="ci-fim-grade">
          <h2 id="pi-t3" className="hi-h2">{C.fimH2}</h2>
          <div><p>{C.fimP}</p>
            <div className="ci-acoes"><a className="bt bt-ouro" href={linkDiag}>{C.fimCta}</a><a className="ci-link claro" href={wa(msg)} target="_blank" rel="noopener noreferrer">{C.cta2}</a></div></div>
        </div>
      </section>
    </div>
  );
}
