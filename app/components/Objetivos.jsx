import Image from 'next/image';

// Segunda seção: os quatro objetivos com os bens da antiga mesa, agora sobre o verde.
// Usos conferidos no Regulamento HS (item 63): imóveis em geral, terreno, construção e reforma;
// veículos, máquinas e equipamentos; pessoa jurídica pode contratar.
const BENS = [
  { img: '/bens/casa.webp', w: 327, h: 185, alt: 'Maquete branca de uma casa', nome: 'Casa própria', texto: 'Comprar pronto, comprar terreno, construir ou reformar.', link: '/simulador', cta: 'Ver os valores de imóvel' },
  { img: '/bens/carro.webp', w: 334, h: 144, alt: 'Maquete branca de um carro', nome: 'Veículo', texto: 'Carro, moto ou utilitário, novo ou usado, com planejamento.', link: '/simulador', cta: 'Ver os valores de veículo' },
  { img: '/bens/galpao.webp', w: 408, h: 223, alt: 'Maquete branca de um galpão com caminhão', nome: 'Para a empresa', texto: 'Galpão, sala comercial, máquinas e equipamentos no CNPJ.', link: '#diagnostico', cta: 'Conversar sobre a empresa' },
  { img: '/bens/predio.webp', w: 273, h: 285, alt: 'Maquete branca de um prédio residencial', nome: 'Investimento imobiliário', texto: 'Usar a carta para comprar um imóvel para alugar. A renda do bem não é garantida.', link: '#diagnostico', cta: 'Ver os caminhos de investimento' },
];

export default function Objetivos() {
  return (
    <section className="obj" aria-labelledby="obj-titulo">
      <div className="wrap obj-wrap">
        <div className="obj-topo">
          <h2 id="obj-titulo" className="obj-h2">Quatro objetivos. <em>Um plano</em> para cada um.</h2>
          <p className="obj-lead">Quem escolhe só pela parcela pode descobrir o custo total tarde demais. Aqui o valor da carta, o prazo e a estratégia de lance saem do que você quer conquistar.</p>
        </div>
        <ul className="obj-lista">
          {BENS.map((b) => (
            <li key={b.nome}>
              <a href={b.link} className="obj-bem">
                <span className="obj-img"><Image src={b.img} alt={b.alt} width={b.w} height={b.h} sizes="(max-width: 760px) 40vw, 22vw" /></span>
                <span className="obj-nome">{b.nome}</span>
                <span className="obj-texto">{b.texto}</span>
                <span className="obj-cta">{b.cta}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="obj-rodape">
          <p>Consórcio pela HS Consórcios. Contemplação pela Loteria Federal ou por lance, sem data garantida. Por isso o plano vem antes da assinatura.</p>
          <a href="#diagnostico" className="btn btn-ouro obj-btn">Montar o meu plano</a>
        </div>
      </div>
    </section>
  );
}
