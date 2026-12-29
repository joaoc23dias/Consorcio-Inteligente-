// Seção 02: Método Consórcio Inteligente, as quatro etapas.
import Regua from './Regua';

const ETAPAS = ['Conversa', 'Diagnóstico patrimonial', 'Estratégia', 'Acompanhamento'];

export default function Metodo() {
  return (
    <section className="metodo" id="metodo" aria-labelledby="t-met">
      <div className="metodo-livro">
        <div className="metodo-esq">
        <div className="metodo-capa">
          <h2 id="t-met" className="hi-h2">Método Consórcio Inteligente</h2>
          <p>Quatro etapas, na ordem, da primeira conversa ao acesso ao crédito.</p>
        </div>
          <Regua etapas={ETAPAS} />
        </div>
        <ol className="metodo-etapas">
          <li>
            <h3>Conversa</h3>
            <p>O que você quer conquistar e em quanto tempo.</p>
            <p className="leva"><b>Você leva:</b> o objetivo e o prazo definidos.</p>
          </li>
          <li>
            <h3>Diagnóstico patrimonial</h3>
            <p>Quanto você pode aportar por mês sem apertar o seu fluxo.</p>
            <p className="leva"><b>Você leva:</b> a parcela que cabe no seu mês com folga.</p>
          </li>
          <li>
            <h3>Estratégia</h3>
            <p>Crédito, grupo e estratégia de contemplação na mesma mesa, antes de assinar.</p>
            <p className="leva"><b>Você leva:</b> crédito, parcela e prazo por escrito, e a estratégia de lance.</p>
          </li>
          <li>
            <h3>Acompanhamento</h3>
            <p>O time acompanha as assembleias até você acessar o crédito.</p>
            <p className="leva"><b>Você leva:</b> o time ao seu lado em cada assembleia.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
