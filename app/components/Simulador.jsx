'use client';
import LinhaBem from './LinhaBem';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import useValorCorrendo from './useValorCorrendo';
import { TABELA_HS, TABELA_REF, WHATSAPP } from '../content';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const brl2 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });

const TIPOS = [
  { id: 'imovel', label: 'Imóvel', inicial: 6 },
  { id: 'veiculo', label: 'Veículo', inicial: 4 },
];

// As mesmas peças da mesa da home: o bem escolhido pousa sobre o tampo de vidro do resultado.
const BENS = {
  imovel: { nome: 'casa', w: 327, h: 185 },
  veiculo: { nome: 'carro', w: 334, h: 144 },
};

export default function Simulador() {
  const [tipo, setTipo] = useState('imovel');
  const [idx, setIdx] = useState(6);
  const [pulso, setPulso] = useState(0);
  useEffect(() => {
    const ouvir = (e) => { setTipo(e.detail.tipo); setIdx(e.detail.idx); };
    window.addEventListener('sim:set', ouvir);
    return () => window.removeEventListener('sim:set', ouvir);
  }, []);
  const tabela = TABELA_HS[tipo];
  const i = Math.min(idx, tabela.length - 1);
  const [credito, integral, meio, prazo] = tabela[i];
  const nomeTipo = tipo === 'imovel' ? 'imóvel' : 'veículo';
  const meioVisivel = useValorCorrendo(meio);
  const bem = BENS[tipo];

  // a luz percorre o friso a cada mudança da conta
  useEffect(() => { setPulso((p) => p + 1); }, [tipo, i]);

  const escolherTipo = (t) => {
    setTipo(t.id);
    setIdx(t.inicial);
  };

  const texto = `Olá, João! Fiz a conta no seu site: carta de ${brl.format(credito)} para ${nomeTipo}, ${prazo} meses, ½ parcela de ${brl2.format(meio)} até a contemplação. Quero entender a melhor estratégia para o meu caso.`;
  const linkDiag = `/?bem=${tipo}&credito=${credito}&meia=${meio}&prazo=${prazo}#diagnostico`;
  const linkWhats = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const p = (i / (tabela.length - 1)) * 100;

  const etapas = [
    { t: 'Até a contemplação', v: `${brl2.format(meio)}/mês`, d: '½ parcela até a contemplação.' },
    { t: 'Contemplação', v: brl.format(credito), d: 'Contemplação na assembleia do dia 14, pela Loteria Federal ou por lance, sem data garantida. O crédito é liberado depois da análise da HS.' },
    { t: 'Depois', v: 'Você escolhe', d: 'A diferença da ½ parcela é diluída nas parcelas restantes ou abatida do crédito. Definimos juntos no diagnóstico.' },
  ];

  return (
    <section id="conta" className="sim-topo" aria-labelledby="conta-titulo">
      <div className="wrap sim-grade">
        <div className="sim-ctrl">
          <nav aria-label="Você está em" className="trilha trilha-clara">
            <a href="/">Início</a> <span aria-hidden="true">/</span> <span aria-current="page">Simulador</span>
          </nav>
          <h1 id="conta-titulo" className="mesa-h1 sim-h1">Quanto fica a parcela do crédito que você quer, pela tabela da HS.</h1>
          <p className="sim-lead">Escolha o bem e o valor do crédito. A parcela vem das tabelas da HS Consórcios.</p>

          <div role="group" aria-label="Tipo de bem" className="sim-chips">
            {TIPOS.map((t) => (
              <button key={t.id} type="button" className="chip sim-chip" aria-pressed={tipo === t.id} onClick={() => escolherTipo(t)}>
                {t.label}
              </button>
            ))}
          </div>

          <label htmlFor="credito" className="sim-label">Valor do crédito</label>
          <output htmlFor="credito" className="num sim-credito">{brl.format(credito)}</output>
          <input
            id="credito"
            type="range"
            className="range sim-range"
            style={{ '--p': `${p}%` }}
            min={0}
            max={tabela.length - 1}
            step={1}
            value={i}
            onChange={(e) => setIdx(Number(e.target.value))}
            aria-valuetext={brl.format(credito)}
          />
          <div className="sim-limites num">
            <span>{brl.format(tabela[0][0])}</span>
            <span>{brl.format(tabela[tabela.length - 1][0])}</span>
          </div>
        </div>

        <div className="sim-res" aria-live="polite">
          <div className="sim-palco" aria-hidden="true">
            <div key={tipo} className="sim-bem" style={{ aspectRatio: `${bem.w} / ${bem.h}`, width: tipo === 'imovel' ? '58%' : '62%' }}>
              <LinhaBem nome={bem.nome === 'carro' ? 'carro' : 'casa'} className="sim-linha" />
            </div>
            <span key={`f${pulso}`} className="sim-friso" />
          </div>
          <div className="sim-res-corpo">
            <div className="sim-label">½ parcela até a contemplação</div>
            <div className="num sim-valor" aria-hidden="true">{brl2.format(meioVisivel)}</div>
            <span className="sr-only">{brl2.format(meio)} por mês até a contemplação</span>
            <dl className="num sim-dados">
              <div><dt>Crédito</dt><dd>{brl.format(credito)}</dd></div>
              <div><dt>Prazo</dt><dd>{prazo} meses</dd></div>
              <div><dt>Parcela cheia de referência</dt><dd>{brl2.format(integral)}</dd></div>
              {tipo === 'imovel' && <div><dt>Taxa de administração</dt><dd>22% no prazo, mais 1% de fundo de reserva</dd></div>}
            </dl>
            <p className="sim-nota">Estimativa pela tabela HS, sem o reajuste anual. Contemplação pela Loteria Federal ou por lance, sem data garantida. O valor final e a estratégia de lance vêm no diagnóstico patrimonial.</p>
            <div className="mesa-ctas sim-ctas">
              <a href={linkDiag} className="btn btn-pri" onClick={() => track('simulacao_diagnostico', { tipo, credito })}>Levar esta conta para o diagnóstico</a>
              <a href={linkWhats} target="_blank" rel="noopener noreferrer" className="mesa-link" onClick={() => track('simulacao_whatsapp', { tipo, credito })}>Conversar no WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="sim-tl">
          <ol key={`t${tipo}`} className="sim-linha" aria-label="Como o plano anda">
            {etapas.map((e, n) => (
              <li key={e.t} style={{ '--n': n }}>
                <div className="sim-label">{e.t}</div>
                <div className="num sim-etapa-v">{e.v}</div>
                <p className="sim-etapa-d">{e.d}</p>
              </li>
            ))}
          </ol>
          <p className="sim-ref">{TABELA_REF}. Valores sujeitos ao reajuste anual do grupo.</p>
        </div>
      </div>
    </section>
  );
}

// Fechamento: a conta rápida vira plano no diagnóstico.
export function SimFim() {
  return (
    <section className="cartas-fim" aria-labelledby="sim-fim-titulo">
      <div className="wrap cartas-fim-grade">
        <h2 id="sim-fim-titulo" className="cartas-fim-h">Essa foi a conta rápida. No diagnóstico, ela vira o seu plano.</h2>
        <div>
          <p className="cartas-fim-texto">Parcela que cabe no seu fluxo, prazo, estratégia de contemplação e o comparativo com o financiamento, com os seus números. Enquanto a decisão espera, a sua cota não concorre nas assembleias.</p>
          <div className="mesa-ctas">
            <a href="/#diagnostico" className="btn btn-pri" onClick={() => track('simulacao_fim', {})}>Agendar meu diagnóstico</a>
            <a href="/#mes" className="mesa-link">Ver como funciona</a>
          </div>
        </div>
      </div>
    </section>
  );
}
