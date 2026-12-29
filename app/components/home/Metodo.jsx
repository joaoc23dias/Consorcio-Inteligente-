// Seção 02: Método Consórcio Inteligente, as quatro etapas.
import { IMOVEL } from '../../lib/tabela';

// Régua dos Meses (direção aprovada): meses do plano, ouro até o mês do exemplo. Sempre com unidade, fonte e aviso.
const PRAZO = IMOVEL.find((carta) => carta[0] === 300000)[3];
const MES_EXEMPLO = 96; // o mesmo exemplo "No meio" do simulador
const POR_TRACO = 4;

function Regua() {
  return (
    <figure className="regua">
      <div className="regua-tracos" aria-hidden="true">
        {Array.from({ length: PRAZO / POR_TRACO }, (_, i) => <i key={i} className={(i + 1) * POR_TRACO <= MES_EXEMPLO ? 'ate' : undefined} />)}
      </div>
      <div className="regua-pontas" aria-hidden="true"><span>mês 1</span><span>mês {PRAZO}</span></div>
      <figcaption>Exemplo: imóvel de R$ 300 mil em {PRAZO} meses. Em dourado, até o mês {MES_EXEMPLO}, o momento usado como exemplo de contemplação. Cada traço vale {POR_TRACO} meses. Prazo da tabela HS. Não há data de contemplação garantida.</figcaption>
    </figure>
  );
}

export default function Metodo() {
  return (
    <section className="metodo" id="metodo" aria-labelledby="t-met">
      <div className="metodo-livro">
        <div className="metodo-capa">
          <h2 id="t-met" className="hi-h2">Método Consórcio Inteligente</h2>
          <p>Quatro etapas, na ordem, da primeira conversa ao acesso ao crédito.</p>
          <Regua />
        </div>
        <ol className="metodo-etapas">
          <li>
            <h3>Conversa</h3>
            <p>O que você quer conquistar e em quanto tempo.</p>
          </li>
          <li>
            <h3>Diagnóstico patrimonial</h3>
            <p>Quanto você pode aportar por mês sem apertar o seu fluxo.</p>
          </li>
          <li>
            <h3>Estratégia</h3>
            <p>Crédito, grupo e estratégia de contemplação na mesma mesa, antes de assinar.</p>
          </li>
          <li>
            <h3>Acompanhamento</h3>
            <p>O time acompanha as assembleias até você acessar o crédito.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
