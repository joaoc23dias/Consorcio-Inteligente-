// Seção 04: relatos em vídeo.
export default function Clientes() {
  return (
    <section className="clientes" id="clientes" aria-labelledby="t3">
      {" "}
      <div className="clientes-grade">
        {" "}
        <div>
          {" "}
          <h3 id="t3" className="hi-h2">Clientes contam como usaram o consórcio</h3>
          {" "}
          <p className="clientes-lead">Uns montam patrimônio, outros vendem a carta depois da contemplação ou usam o crédito no bem. Ouça cada um.</p>
          {" "}
        </div>
        {" "}
        <div>
          {" "}
          <div className="videos">
            {" "}
            <figure className="video principal">
              <div className="vbox">
                <video src="/casos/caso-investidor-v4.mp4" poster="/casos/caso-investidor-v4-capa.jpg" playsInline preload="none" aria-label="Depoimento de Paulo, investidor" />
                <button type="button" className="vplay" aria-label="Assistir · 0:20, depoimento do Paulo">
                  <span className="circ">
                    <svg viewBox="0 0 24 24">
                      <path d="M6 4l14 8-14 8z" />
                    </svg>
                  </span>
                  <span>Assistir · 0:20</span>
                </button>
              </div>
              <figcaption>
                <b>“Assim que eu vi que deu certo, que funcionava, eu fiz mais três cartas”</b>
                <span>Paulo, corretor de seguros e investidor</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="video">
              <div className="vbox">
                <video src="/casos/caso-samuel-v2.mp4" poster="/casos/caso-samuel-v2-capa.jpg" playsInline preload="none" aria-label="Depoimento do Samuel sobre a carta que vendeu" />
                <button type="button" className="vplay" aria-label="Assistir · 0:54, depoimento do Samuel">
                  <span className="circ">
                    <svg viewBox="0 0 24 24">
                      <path d="M6 4l14 8-14 8z" />
                    </svg>
                  </span>
                  <span>Assistir · 0:54</span>
                </button>
              </div>
              <figcaption>
                <b>“Nós vendemos essa carta. E com isso aumentou o nosso potencial de lance”</b>
                <span>Samuel, engenheiro, São José do Rio Pardo</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="video">
              <div className="vbox">
                <video src="/casos/caso-luiz-moretti.mp4" poster="/casos/caso-luiz-moretti-capa.jpg" playsInline preload="none" aria-label="Depoimento de Luiz Augusto Moretti" />
                <button type="button" className="vplay" aria-label="Assistir · 0:32, depoimento do Luiz">
                  <span className="circ">
                    <svg viewBox="0 0 24 24">
                      <path d="M6 4l14 8-14 8z" />
                    </svg>
                  </span>
                  <span>Assistir · 0:32</span>
                </button>
              </div>
              <figcaption>
                <b>“Segurança. E gostei. Quero mais!”</b>
                <span>Luiz Augusto Moretti, engenheiro mecânico, Santo André (SP)</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="video">
              <div className="vbox">
                <video src="/casos/caso-gustavo-v2.mp4" poster="/casos/caso-gustavo-v2-capa.jpg" playsInline preload="none" aria-label="Depoimento do Gustavo" />
                <button type="button" className="vplay" aria-label="Assistir · 0:28, depoimento do gustavo">
                  <span className="circ">
                    <svg viewBox="0 0 24 24">
                      <path d="M6 4l14 8-14 8z" />
                    </svg>
                  </span>
                  <span>Assistir · 0:28</span>
                </button>
              </div>
              <figcaption>
                <b>“Desde o momento que fechei até a contemplação, totalmente transparente e prestativo”</b>
                <span>Gustavo, gerente comercial, São José do Rio Pardo</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="video">
              <div className="vbox">
                <video src="/casos/caso-paulo-empresario.mp4" poster="/casos/caso-paulo-empresario-capa.jpg" playsInline preload="none" aria-label="Depoimento do Paulo" />
                <button type="button" className="vplay" aria-label="Assistir · 0:31, depoimento do Paulo">
                  <span className="circ">
                    <svg viewBox="0 0 24 24">
                      <path d="M6 4l14 8-14 8z" />
                    </svg>
                  </span>
                  <span>Assistir · 0:31</span>
                </button>
              </div>
              <figcaption>
                <b>“Eu resolvi utilizar ela para ter esse bem”</b>
                <span>Paulo, empresário, São José do Rio Pardo</span>
              </figcaption>
            </figure>
            {" "}
          </div>
          {" "}
          <p className="aviso">
            Relatos reais de clientes, publicados com autorização. Contemplação no primeiro mês é exceção. Consórcio não é investimento financeiro e não tem rentabilidade nem data de contemplação garantidas. A HS contempla pela Loteria Federal ou por lance, e a venda da carta depende do mercado e da aprovação da administradora.
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
