// Seção 02: o que acontece com a cota todo mês.
export default function Mes() {
  return (
    <section className="mes" id="mes" aria-labelledby="t2">
      {" "}
      <div className="mes-cab">
        {" "}
        <h3 id="t2" className="hi-h2">
          {"O que acontece com a sua "}
          <button type="button" className="termo" data-t="cota">cota</button>
          {" todo mês"}
        </h3>
        {" "}
        <p>Do vencimento até o crédito na compra do bem.</p>
        {" "}
      </div>
      {" "}
      <div className="mes-grade">
        {" "}
        <ol className="passos" id="passos">
          {" "}
          <li className="passo" data-dia="10" data-grande="Dia 10" data-peq="Vencimento da parcela" data-plano="meia">
            <small>Dia 10</small>
            <h3>Você paga a parcela do mês</h3>
            <p>Vence sempre no dia 10. Você escolhe parcela cheia ou ½ parcela até a contemplação, para preservar o caixa.</p>
          </li>
          {" "}
          <li className="passo" data-dia="14" data-grande="Dia 14" data-peq="Assembleia do grupo">
            <small>Dia 14</small>
            <h3>Na assembleia, cotas são contempladas</h3>
            <p>
              {"Pela Loteria Federal ou por "}
              <button type="button" className="termo" data-t="lance">lance</button>
              . A HS tem mais de uma forma de lance, e parte dele pode sair da própria carta, o que reduz o crédito recebido. A escolha é feita no diagnóstico, e você acompanha tudo no aplicativo da HS. Ninguém tem data garantida, nem quem vende consórcio.
            </p>
          </li>
          {" "}
          <li className="passo" data-dia="0" data-grande="" data-peq="Análise e crédito liberado" data-bem="1">
            <small>Depois da contemplação</small>
            <h3>A HS analisa e libera o crédito</h3>
            <p>A HS confere cadastro e renda (líquida de pelo menos 3 vezes a parcela cheia), e o bem fica como garantia. Aprovado, o crédito compra o imóvel ou o veículo.</p>
          </li>
          {" "}
          <li className="passo" data-dia="0" data-grande="" data-prazo="1" data-peq="o prazo do seu plano">
            <small>Até o fim do plano</small>
            <h3>O plano segue, tudo previsto por escrito</h3>
            <p>
              A diferença da ½ parcela é diluída nas parcelas restantes ou abatida do crédito. No imóvel, crédito e parcela têm reajuste anual. No veículo, acompanham o preço do bem. Tudo no papel antes de assinar.
            </p>
          </li>
          {" "}
        </ol>
        {" "}
        <div className="palco" aria-hidden="true">
          {" "}
          <div className="disco">
            {" "}
            <svg viewBox="0 0 400 400" id="disco" />
            {" "}
            <div className="centro" id="centro">
              <div className="hi-ico" id="c-bem" />
              <span className="grande" id="c-grande">Dia 10</span>
              <span className="peq" id="c-peq">Vencimento da parcela</span>
            </div>
            {" "}
            <p className="progresso" id="progresso">1 de 4</p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
