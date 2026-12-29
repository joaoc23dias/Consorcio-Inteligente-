// Seção 04: imagem larga e fontes oficiais.
export default function Confia() {
  return (
    <section className="confia" id="confia" aria-labelledby="t5">
      {" "}
      <div className="sala">
        <img src="/hi/autoridade-sala.webp" alt="" width="1672" height="941" loading="lazy" />
      </div>
      <div className="confia-grade">
        {" "}
        <div>
          {" "}
          <h2 id="t5" className="hi-h2">Antes de decidir, confira por conta própria</h2>
          {" "}
          <p className="confia-lead">Consórcio é dinheiro de anos. Aqui estão as fontes oficiais para você checar quem administra o seu grupo.</p>
          {" "}
        </div>
        {" "}
        <div>
          {" "}
          <ul className="fontes">
            {" "}
            <li>
              <b>Autorizada pelo Banco Central</b>
              <a href={"https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&$filter=startswith(CNPJ,'73516106')"} target="_blank" rel="noopener">
                Ver no Banco Central
              </a>
              <p>A HS Administradora de Consórcios S.A. (CNPJ 73.516.106) está na relação oficial de administradoras em funcionamento do Banco Central.</p>
            </li>
            {" "}
            <li>
              <b>{"Reputação \"Ótimo\" no Reclame Aqui"}</b>
              <a href="https://www.reclameaqui.com.br/empresa/hs-consorcios/" target="_blank" rel="noopener">Ver no Reclame Aqui</a>
              <p>Nota média de 8,8 de 10 no primeiro semestre de 2026.</p>
            </li>
            {" "}
            <li>
              <b>Desde 1993, do Grupo Herval</b>
              <a href="https://www.hsconsorcios.com.br" target="_blank" rel="noopener">Site da HS</a>
              <p>A HS é a administradora do Grupo Herval desde 1993. João atende pela Gaia Group, representante exclusiva da HS.</p>
            </li>
            {" "}
            <li>
              <b>Gaia Group</b>
              <a href="https://www.gaiagroup.com.br/" target="_blank" rel="noopener">Site da Gaia</a>
              <p>Atendimento presencial em Mococa, Ribeirão Preto e São José do Rio Pardo.</p>
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
