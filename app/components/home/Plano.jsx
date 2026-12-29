// Seção 03: inteligência e simulação (Painel do Plano e Régua dos Meses). O preenchimento é feito por motor.js.
export default function Plano() {
  return (
    <section className="hi-topo" id="plano" aria-labelledby="t1">
      {" "}
      <div className="topo-grade">
        {" "}
        <div className="hi-esq">
          {" "}
          <h2 id="t1" className="hi-h1">O consórcio certo começa pelo seu objetivo, não pela parcela</h2>
          <a className="hi-atalho" href="#diagnostico">Falar com o João sobre o meu caso</a>
          {" "}
          <div className="controles">
            {" "}
            <div role="group" aria-labelledby="r-obj">
              {" "}
              <span className="rotulo" id="r-obj">O que você quer conquistar?</span>
              {" "}
              <div className="grupo" id="objetivos">
                <button type="button" className="op" aria-pressed="true">Comprar imóvel</button>
                <button type="button" className="op" aria-pressed="false">Trocar de veículo</button>
                <button type="button" className="op" aria-pressed="false">Formar patrimônio</button>
              </div>
              {" "}
            </div>
            {" "}
            <div role="group" aria-labelledby="r-val">
              {" "}
              <span className="rotulo" id="r-val">Valor da carta de crédito</span>
              {" "}
              <div className="grupo" id="valores">
                <button type="button" className="op" aria-pressed="false">R$ 100 mil</button>
                <button type="button" className="op" aria-pressed="false">R$ 200 mil</button>
                <button type="button" className="op" aria-pressed="true">R$ 300 mil</button>
                <button type="button" className="op" aria-pressed="false">R$ 500 mil</button>
                <button type="button" className="op" aria-pressed="false">R$ 1 mi</button>
                <a className="extra" href="#diagnostico">
                  {"Acima de R$ 1 mi? Fale comigo "}
                  <svg viewBox="0 0 16 16" aria-hidden="true" />
                </a>
              </div>
              {" "}
              <p className="previa hi-num" id="previa">
                {"½ parcela "}
                <strong>R$ 922,50</strong>
                {" por mês até a contemplação"}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <details className="oque">
            <summary>Como funciona o consórcio?</summary>
            <p className="explica-cons">
              {"Consórcio é um grupo que paga parcelas todo mês. Na "}
              <button type="button" className="termo" data-t="assembleia">assembleia</button>
              {", algumas "}
              <button type="button" className="termo" data-t="cota">cotas</button>
              {" recebem a "}
              <button type="button" className="termo" data-t="carta">carta de crédito</button>
              {" para comprar o bem, por sorteio ou lance, sem data garantida. É a "}
              <button type="button" className="termo" data-t="contemplacao">contemplação</button>
              .
            </p>
            {" "}
            <p className="dica" id="dica">Toque nas palavras sublinhadas para ver o que significam.</p>
          </details>
          {" "}
          <div className="hi-prova">
            <p>
              <b className="hi-num">+R$ 50 mi</b>
              <span>em crédito contratado por João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios (Grupo Herval).</span>
            </p>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hi-plano" role="region" aria-labelledby="t-plano">
          {" "}
          <h2 className="hi-plano-titulo hi-num" id="t-plano">Imóvel de R$ 300 mil</h2>
          {" "}
          <p className="plano-sub">
            <span id="v-sub">Tabela HS · 200 meses</span>
          </p>
          {" "}
          <div className="cenarios">
            {" "}
            <div role="group" aria-labelledby="r-pag">
              {" "}
              <span className="rotulo" id="r-pag">Como você quer pagar até a contemplação? (você escolhe)</span>
              {" "}
              <div className="seg" id="pagamentos" />
              {" "}
            </div>
            {" "}
            <div role="group" aria-labelledby="r-cen" style={{ marginTop: "16px" }}>
              {" "}
              <span className="rotulo" id="r-cen">Exemplo de contemplação (sem data garantida)</span>
              {" "}
              <div className="seg" id="cenarios" />
              {" "}
            </div>
            {" "}
            <div role="group" aria-labelledby="r-prz" id="bloco-prazo" style={{ marginTop: "16px" }} hidden>
              {" "}
              <span className="rotulo" id="r-prz">Prazo do plano</span>
              {" "}
              <div className="seg" id="prazos" />
              {" "}
              <p className="previa" id="prazo-nota" />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="leituras">
            {" "}
            <div className="leitura credito">
              <span>Crédito para a compra</span>
              <strong className="hi-num" id="v-credito">R$ 300.000</strong>
              <em id="v-credito-n" />
            </div>
            {" "}
            <div className="leitura prazo">
              <span>Prazo do plano</span>
              <strong className="hi-num" id="v-prazo">200 meses</strong>
              <em>pela tabela HS</em>
            </div>
            {" "}
            <div className="leitura hi-ouro">
              <span>Até a contemplação</span>
              <strong className="hi-num" id="v-antes">R$ 922,50</strong>
              <em id="v-antes-n">por mês, ½ parcela</em>
            </div>
            {" "}
            <div className="leitura">
              <span>Depois da contemplação</span>
              <strong className="hi-num" id="v-depois">R$ 2.696,54</strong>
              <em id="v-depois-n">por mês, nos 104 meses restantes</em>
              <em className="hi-num" id="v-depois-c" />
            </div>
            {" "}
          </div>
          {" "}
          <div className="quadro">
            <div className="grafico" id="grafico" aria-hidden="true">
              {" "}
              <svg id="svg" preserveAspectRatio="none" />
              {" "}
              <div className="ref" id="ref" />
              {" "}
              <div className="hi-marca" id="marca">
                <span id="marca-txt" />
              </div>
              {" "}
              <div className="bem hi-ico" id="bem" />
              {" "}
            </div>
            {" "}
            <div className="eixo" id="eixo" aria-hidden="true" />
            {" "}
            <p className="legenda hi-num" aria-hidden="true">
              <i />
              <span id="ref-txt" /><span className="unidade">Cada traço é um mês</span>
            </p>
            {" "}
          </div>
          {" "}
          <button type="button" className="mais" id="mais" aria-expanded="false" aria-controls="bloco-modo">
            {"E a diferença da ½ parcela? "}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {" "}
          <div id="bloco-modo" role="group" aria-labelledby="r-mod" hidden>
            {" "}
            <span className="rotulo" id="r-mod">Na contemplação, a diferença da ½ parcela é</span>
            {" "}
            <div className="seg" id="modos" />
            {" "}
          </div>
          {" "}
          <div className="alerta" id="alerta" hidden />
          {" "}
          <p className="patri" id="patri" hidden>
            Para formar patrimônio, o mesmo raciocínio vale para várias cartas, inclusive para vender uma contemplada. Isso é desenhado no diagnóstico. A venda depende de comprador e da aprovação da HS, sem garantia de preço.
          </p>
          {" "}
          <p className="custo">
            <strong>Consórcio não tem juros.</strong>
            {" Tem taxa de administração (22% no imóvel, 15% no veículo), 1% de fundo de reserva e seguro obrigatório após a contemplação, tudo no contrato antes de assinar. Nas cartas de imóvel a partir de R$ 1 milhão há também o prazo de 240 meses, em que taxa e fundo somam 24%."}
          </p>
          {" "}
          <p className="sr" role="status" id="resumo" />
          {" "}
          <div className="acao">
            {" "}
            <a className="bt bt-ouro" id="cta" href="#diagnostico">Escolher horário com este plano</a>
            {" "}
            <p>
              Diagnóstico sem custo com João, presencial em Mococa e região ou por vídeo. Depois, você recebe os cenários por escrito no WhatsApp, no mesmo dia, e decide com calma. Enquanto não entra em um grupo, nenhuma assembleia conta para você.
            </p>
            {" "}
          </div>
          {" "}
          <p className="hi-nota">
            Tabela HS vigente, só para comparar: sem reajuste anual e sem o seguro após a contemplação. Os meses são exemplos: a contemplação é por Loteria Federal ou lance, sem data garantida. Consórcio pela HS Consórcios (Grupo Herval).
            <span id="nota-renda" hidden>{" Renda e revenda do bem não são garantidas."}</span>
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
