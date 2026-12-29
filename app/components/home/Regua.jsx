'use client';
import { useEffect, useRef, useState } from 'react';
import { IMOVEL } from '../../lib/tabela';

// Régua dos Meses (direção aprovada): um traço por mês do plano, ouro até o mês do exemplo, sempre com unidade,
// fonte e aviso. No celular fica presa no topo enquanto as etapas passam e marca em qual delas a pessoa está.
const PRAZO = IMOVEL.find((carta) => carta[0] === 300000)[3];
const MES_EXEMPLO = 96; // o mesmo exemplo "No meio" do simulador

export default function Regua({ etapas }) {
  const ref = useRef(null);
  const [etapa, setEtapa] = useState(0);
  useEffect(() => {
    const itens = [...ref.current.closest('.metodo').querySelectorAll('.metodo-etapas li')];
    const marca = () => {
      const linha = window.innerHeight * 0.6;
      setEtapa(Math.max(0, itens.filter((li) => li.getBoundingClientRect().top < linha).length - 1));
    };
    marca();
    window.addEventListener('scroll', marca, { passive: true });
    window.addEventListener('resize', marca);
    return () => { window.removeEventListener('scroll', marca); window.removeEventListener('resize', marca); };
  }, []);

  return (
    <figure className="regua" ref={ref}>
      <p className="regua-etapa">Etapa {etapa + 1} de {etapas.length}: {etapas[etapa]}</p>
      <svg viewBox={`0 0 ${PRAZO} 44`} preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: PRAZO }, (_, i) => <rect key={i} className={i < MES_EXEMPLO ? 'ate' : undefined} x={i + 0.2} y="0" width="0.5" height="44" />)}
      </svg>
      <div className="regua-pontas" aria-hidden="true"><span>mês 1</span><span>mês {PRAZO}</span></div>
      <figcaption>
        <span className="regua-longa">Exemplo: imóvel de R$ 300 mil em {PRAZO} meses. Cada traço é um mês. Em dourado, até o mês {MES_EXEMPLO}, o momento usado como exemplo de contemplação. Prazo da tabela HS. Não há data de contemplação garantida.</span>
        <span className="regua-curta">Exemplo: cada traço é um mês, dourado até o mês {MES_EXEMPLO}. Tabela HS. Sem data de contemplação garantida.</span>
      </figcaption>
    </figure>
  );
}
