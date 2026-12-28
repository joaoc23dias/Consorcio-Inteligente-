'use client';
import { useState } from 'react';
import { WHATSAPP } from '../content';
import useValorCorrendo from './useValorCorrendo';

const numero = (s) => Number(s.replace(/[^\d,]/g, '').replace(',', '.'));
const brl2 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

// Plano ao vivo: a pessoa escolhe o objetivo e vê o plano na hora.
// Valores conferidos nas tabelas HS (imóvel e veículo) usadas pela Gaia, dez/2026.
// Nenhum valor de carta contemplada aparece no site: a cotação é individual, no WhatsApp.
const TABELAS = {
  imovel: {
    usos: 'Casa, apartamento, terreno, construção ou reforma. Tabela HS imóvel.',
    nome: 'imóvel',
    linhas: [
      { credito: 'R$ 100 mil', meia: 'R$ 341,50', inteira: 'R$ 683,20', prazo: '180 meses' },
      { credito: 'R$ 200 mil', meia: 'R$ 615,00', inteira: 'R$ 1.230,00', prazo: '200 meses' },
      { credito: 'R$ 300 mil', meia: 'R$ 922,50', inteira: 'R$ 1.845,00', prazo: '200 meses' },
      { credito: 'R$ 500 mil', meia: 'R$ 1.397,50', inteira: 'R$ 2.795,00', prazo: '220 meses' },
    ],
  },
  veiculo: {
    usos: 'Carro, moto ou utilitário, novo ou usado, conforme as regras da HS. Tabela HS veículo.',
    nome: 'veículo',
    linhas: [
      { credito: 'R$ 50 mil', meia: 'R$ 290,00', inteira: 'R$ 580,00', prazo: '100 meses' },
      { credito: 'R$ 100 mil', meia: 'R$ 580,00', inteira: 'R$ 1.160,00', prazo: '100 meses' },
      { credito: 'R$ 200 mil', meia: 'R$ 966,60', inteira: 'R$ 1.933,20', prazo: '120 meses' },
      { credito: 'R$ 300 mil', meia: 'R$ 1.449,90', inteira: 'R$ 2.899,80', prazo: '120 meses' },
    ],
  },
};

const OBJETIVOS = [
  { id: 'imovel', nome: 'Comprar imóvel' },
  { id: 'veiculo', nome: 'Trocar de veículo' },
  { id: 'investir', nome: 'Formar patrimônio' },
  { id: 'empresa', nome: 'Para a empresa' },
  { id: 'carta', nome: 'Carta contemplada' },
];

const zap = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export default function PlanoAoVivo() {
  const [objetivo, setObjetivo] = useState('imovel');
  const [faixa, setFaixa] = useState(2);
  const tabela = TABELAS[objetivo];
  const linha = tabela ? tabela.linhas[Math.min(faixa, tabela.linhas.length - 1)] : null;
  const meiaCorrendo = useValorCorrendo(linha ? numero(linha.meia) : null);

  const escolhe = (id) => setObjetivo(id);
  // Setas do teclado entre as abas, como pede o padrão de abas acessíveis.
  const teclas = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const prox = (i + (e.key === 'ArrowRight' ? 1 : -1) + OBJETIVOS.length) % OBJETIVOS.length;
    setObjetivo(OBJETIVOS[prox].id);
    document.getElementById(`obj-${OBJETIVOS[prox].id}`)?.focus();
  };

  return (
    <section className="plano" aria-labelledby="plano-titulo">
      <h2 id="plano-titulo" className="plano-titulo">Comece pelo seu objetivo</h2>
      <div className="plano-abas" role="tablist" aria-label="Objetivo">
        {OBJETIVOS.map((o, i) => (
          <button
            key={o.id}
            id={`obj-${o.id}`}
            type="button"
            role="tab"
            aria-selected={objetivo === o.id}
            aria-controls="plano-painel"
            tabIndex={objetivo === o.id ? 0 : -1}
            className="plano-aba"
            onClick={() => escolhe(o.id)}
            onKeyDown={(e) => teclas(e, i)}
          >
            {o.nome}
          </button>
        ))}
      </div>

      <div id="plano-painel" role="tabpanel" aria-labelledby={`obj-${objetivo}`} className="plano-painel">
        <div key={tabela ? 'tabela' : objetivo} className="plano-troca">
        {tabela && (
          <div className="plano-tabela">
            <div className="plano-escolha">
              <span className="plano-rotulo" id="plano-valor">Valor da carta de crédito</span>
              <div className="plano-chips" role="group" aria-labelledby="plano-valor">
                {tabela.linhas.map((l, i) => (
                  <button key={l.credito} type="button" className="plano-chip" aria-pressed={i === faixa} onClick={() => setFaixa(i)}>
                    {l.credito}
                  </button>
                ))}
              </div>
              <span className="plano-usos">{tabela.usos}</span>
            </div>
            <div className="plano-resultado" aria-live="polite">
              <span className="plano-rotulo">½ parcela até a contemplação</span>
              <strong className="plano-valor num" aria-hidden="true">{brl2.format(meiaCorrendo ?? numero(linha.meia))}</strong>
              <span className="sr-only">{linha.meia} por mês até a contemplação</span>
              <span className="plano-detalhe num">Parcela integral {linha.inteira} · {linha.prazo}</span>
              <a
                className="plano-link"
                href={zap(`Olá, João. Vi no site o plano de ${tabela.nome} com carta de ${linha.credito} (½ parcela de ${linha.meia}, ${linha.prazo}). Quero levar para o meu diagnóstico patrimonial.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Levar este plano para o meu diagnóstico
              </a>
            </div>
          </div>
        )}
        {objetivo === 'investir' && (
          <div className="plano-texto">
            <p>Três caminhos: comprar um imóvel para alugar, vender a carta depois de contemplada ou levar o consórcio até o fim do grupo e receber o crédito corrigido. Nenhum deles tem retorno garantido. Qual faz sentido depende do seu prazo e do seu capital.</p>
            <a className="btn btn-pri btn-sm" href="#diagnostico">Ver qual caminho é o meu</a>
          </div>
        )}
        {objetivo === 'empresa' && (
          <div className="plano-texto">
            <p>Imóvel, veículo, máquina ou equipamento no CNPJ. O plano depende do objetivo e do fluxo da empresa, por isso começa no diagnóstico.</p>
            <a className="btn btn-pri btn-sm" href="#diagnostico">Agendar diagnóstico da empresa</a>
          </div>
        )}
        {objetivo === 'carta' && (
          <div className="plano-texto">
            <p>Carta contemplada não tem preço de vitrine. A cotação é individual, conforme a carta disponível e a sua entrada.</p>
            <a className="btn btn-pri btn-sm" href={zap('Olá, João. Quero uma cotação de carta contemplada.')} target="_blank" rel="noopener noreferrer">Pedir cotação no WhatsApp</a>
          </div>
        )}
        </div>
      </div>

      <p className="plano-nota">
        Consórcio pela HS Consórcios. Valores da tabela HS vigente, sujeitos a reajuste anual. Contemplação pela Loteria Federal ou por lance, sem data garantida. Renda e revenda do bem não são garantidas. Na contemplação, a diferença da ½ parcela é diluída nas parcelas restantes ou abatida do crédito.
      </p>
    </section>
  );
}
