import Image from 'next/image';
import { BC_URL, ESCRITORIOS } from '../content';
import SeloRA from './SeloRA';

const Numeros = ({ itens }) => (
  <dl className="cred-numeros">
    {itens.map(([v, r], i) => (
      <div key={r} style={{ '--d': `${i * 140}ms` }}>
        <dd className="num">{v}</dd>
        <dt>{r}</dt>
      </div>
    ))}
  </dl>
);

// Gaia e HS apresentadas como um texto, não como painel de números:
// cada empresa com a sua logo em tamanho natural e os fatos escritos em frase.
export default function Credenciais({ linkSobre = false }) {
  return (
    <section id="cred" className="cred" aria-labelledby="cred-titulo">
      <div className="wrap">
        <h2 id="cred-titulo" className="cred-titulo">Quem está com você em cada etapa.</h2>
        <div className="cred-colunas">
          <article className="cred-empresa">
            <Image src="/logo-gaia-vermelho.png" alt="Gaia Group Investimentos & Consórcios" width={92} height={73} className="cred-logo" />
            <p className="cred-papel">É onde você é atendido.</p>
            <p className="cred-texto">
              É aqui que o seu plano é desenhado e acompanhado, nos escritórios de Ribeirão Preto, São José do Rio Pardo e Mococa ou por videochamada.
            </p>
            <Numeros itens={[['3', 'escritórios na região'], ['+R$ 50 mi', 'em crédito contratado por João']]} />
          </article>
          <article className="cred-empresa">
            <Image src="/logo-hs.png" alt="HS Consórcios, uma empresa do Grupo Herval" width={200} height={53} className="cred-logo" />
            <p className="cred-papel">É quem administra o seu consórcio.</p>
            <p className="cred-texto">
              Administradora do Grupo Herval desde 1993, autorizada pelo Banco Central.
            </p>
            <Numeros itens={[['R$ 11 bi', 'em créditos liberados desde 1993'], ['361 mil', 'consorciados ativos'], ['282', 'grupos administrados'], ['65 mil', 'bens entregues']]} />
            <p className="cp small cred-fonte">Fonte: demonstrações financeiras auditadas da HS, 31/12/2025.</p>
            <p className="cred-links">
              <SeloRA />
              <a href={BC_URL} target="_blank" rel="noopener noreferrer">Consultar no Banco Central</a>
            </p>
          </article>
        </div>
        <div className="cred-escritorios" id="escritorios">
          <h3 className="cartas-h2 cred-cidades">Atendimento presencial em três cidades.</h3>
          <ul>
            {ESCRITORIOS.map((e) => (
              <li key={e.cidade}>
                <span className="cred-cidade">{e.cidade}</span>
                <address>{e.endereco}</address>
              </li>
            ))}
          </ul>
          <p className="cp small">
            E em toda a região: Guaxupé, Monte Santo de Minas, Tambaú e Casa Branca. Em outras cidades, o diagnóstico é feito por videochamada.
          </p>
          {linkSobre && <a href="/sobre" className="mesa-link cred-sobre">Conhecer a Gaia Group e a HS Consórcios</a>}
        </div>
      </div>
    </section>
  );
}
