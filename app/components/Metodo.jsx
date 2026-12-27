import { PILARES, PASSOS } from '../content';

const TEXTO = 'Sou de Mococa e há uma década trabalho nos mercados financeiro e imobiliário. Atendo pela Gaia Group, que tem a HS Consórcios como administradora exclusiva, e trabalho com o que chamo de Consórcio Inteligente: o consórcio como ferramenta de crescimento patrimonial, montado a partir do seu objetivo.';
const MARCAS = new Set(['Gaia', 'Group,', 'Group', 'HS', 'Consórcios']);

export default function Metodo() {
  return (
    <section id="metodo" className="sec" aria-labelledby="metodo-titulo">
      <div className="wrap row" style={{ gap: 72, alignItems: 'flex-start' }}>
        <div className="col" style={{ flex: '1 1 460px' }}>
          <h2 id="metodo-titulo" className="h2">Como funciona o <em>Consórcio Inteligente</em>.</h2>
          <p className="lead scrub" style={{ '--n': TEXTO.split(' ').length }}>
            {TEXTO.split(' ').map((w, k) => (
              <span key={k} className="w" style={{ '--k': k }} translate={MARCAS.has(w) ? 'no' : undefined}>{w}{' '}</span>
            ))}
          </p>
        </div>
        <div className="col" style={{ flex: '1 1 420px' }}>
          <dl style={{ margin: 0, borderTop: '1px solid var(--rule)' }}>
            {PILARES.map((p) => (
              <div key={p.t} className="row" style={{ gap: '8px 24px', padding: '18px 0', borderBottom: '1px solid var(--rule)' }}>
                <dt className="eyebrow" style={{ width: 150, margin: 0, paddingTop: 3 }}>{p.t}</dt>
                <dd className="cp" style={{ margin: 0, flex: '1 1 240px' }}>{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap">
        <ol className="passos-metodo" aria-label="Como o plano é feito">
          {PASSOS.map((p) => (
            <li key={p.n}>
              <span className="passo-n">{p.n}</span>
              <h3 className="h3" style={{ margin: '0 0 6px' }}>{p.t}</h3>
              <p className="cp">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
