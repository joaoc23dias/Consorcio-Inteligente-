import Image from 'next/image';
import PlanoAoVivo from './PlanoAoVivo';

// Topo: o título diz consórcio de cara, a foto real do João passa autoridade
// e o plano ao vivo começa pelo objetivo de quem chegou (nenhum concorrente lido abre assim).
export default function Hero() {
  return (
    <section className="topo2" aria-labelledby="hero-titulo">
      <div className="topo2-texto">
        <h1 id="hero-titulo" className="topo2-h1">
          O consórcio certo começa pelo <em>seu objetivo,</em> não pela parcela.
        </h1>
        <p className="topo2-lead">
          Sou João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios. Comece pelo seu objetivo e veja o plano na hora, com os valores da tabela HS.
        </p>
        <PlanoAoVivo />
      </div>
      <div className="topo2-foto">
        <Image
          src="/joao-topo.webp"
          alt="João Dias sorrindo, de óculos e camiseta preta, diante de uma parede de plantas"
          fill
          priority
          sizes="(max-width: 960px) 100vw, 40vw"
          className="topo2-img"
        />
        <span className="topo2-selo"><span aria-hidden="true" />Gaia Group · HS Consórcios, Grupo Herval</span>
        <div className="topo2-prova">
          <p className="topo2-provas"><strong>+R$ 50 mi</strong><span>em crédito contratado por mim · Mococa e região, presencial ou por vídeo</span></p>
          <a href="#diagnostico" className="btn btn-ouro">Agendar meu diagnóstico patrimonial</a>
        </div>
      </div>
    </section>
  );
}
