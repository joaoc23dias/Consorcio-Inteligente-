// Seção 04: quem monta o plano.
export default function Conduz() {
  return (
    <section className="conduz" id="conduz" aria-labelledby="t4">
      {" "}
      <div className="conduz-grade">
        {" "}
        <div className="retrato">
          <img src="/hi/joao-retrato-v3.webp" alt="João Dias, especialista em consórcio estratégico" width="941" height="1672" loading="lazy" />
          <p>Gaia Group · HS Consórcios, Grupo Herval</p>
        </div>
        <div>
          {" "}
          <h3 id="t4" className="citacao">Quem vai montar o seu plano</h3>
          {" "}
          <p className="bio">
            Sou João Dias, especialista em consórcio estratégico na Gaia Group, representante exclusiva da HS Consórcios. Atendo clientes de Mococa e região que querem casa própria, veículo, crédito para a empresa ou formar patrimônio.
          </p>
          {" "}
          <div className="acao">
            {" "}
            <a className="bt bt-ouro" href="#diagnostico">Agendar meu diagnóstico patrimonial</a>
            {" "}
            <p>Presencial em Mococa e região ou por vídeo, se você for de outra cidade.</p>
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
