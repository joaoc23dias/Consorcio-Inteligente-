// Seção 01: manchete, edifício e entradas por objetivo.
// Ícones de linha do design system: grade 24, traço 1,5.
const Ico = ({ d }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export default function Abertura() {
  return (
    <section className="abre" id="abertura" aria-labelledby="t0">
      <div className="abre-grade">
        <div className="abre-texto">
          <h1 id="t0">
            {"Decisões patrimoniais com "}
            <em>inteligência</em>
            , antes da parcela
          </h1>
          <p className="abre-lead">
            Consórcio Inteligente é a plataforma de inteligência patrimonial de João Dias. Planejamento, simulação e estratégia, com o consórcio da HS Consórcios como instrumento.
          </p>
          <div className="abre-acoes">
            <a className="bt bt-ouro" href="#diagnostico">Começar o diagnóstico</a>
            <a className="abre-link" href="#plano">Simular um plano</a>
          </div>
          <nav className="entradas" aria-label="Escolha pelo seu objetivo">
            <p>O que você quer conquistar?</p>
            <div>
              <a href="#plano" data-obj="imovel"><Ico d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5" />Comprar imóvel</a>
              <a href="#plano" data-obj="veiculo"><Ico d="M5 16v3M19 16v3M3 16h18v-4l-2-1-2-5H7l-2 5-2 1zM5 11h14M7 14h.5M16.5 14h.5" />Trocar de veículo</a>
              <a href="#plano" data-obj="investir"><Ico d="M4 20h16M6 20v-5h3v5M10.5 20V10h3v10M15 20V5h3v15" />Formar patrimônio</a>
              <a href="#estrategia" data-rx="empresa"><Ico d="M5 20V4h10v16M15 9h4v11M3 20h18M8 8h4M8 12h4M8 16h4" />Crédito para empresa</a>
              <a href="/cartas-contempladas"><Ico d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />Carta contemplada</a>
            </div>
          </nav>
        </div>
        <div className="abre-imagem">
          <img src="/hi/abertura-edificio.webp" alt="" width="1086" height="1448" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
