// Seção 01: manchete, edifício e entradas por objetivo.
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
              <a href="#plano" data-obj="imovel">Comprar imóvel</a>
              <a href="#plano" data-obj="veiculo">Trocar de veículo</a>
              <a href="#plano" data-obj="investir">Formar patrimônio</a>
              <a href="#estrategia" data-rx="empresa">Crédito para empresa</a>
              <a href="/cartas-contempladas">Carta contemplada</a>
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
