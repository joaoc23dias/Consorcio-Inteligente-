import TopoPagina from '../../components/TopoPagina';
import Duvidas from '../../components/Duvidas';
import Guia from '../../components/Guia';
import FaqSchema from '../../components/FaqSchema';
import { FAQ } from '../../content';

export const metadata = {
  title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias',
  description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.',
  openGraph: { title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias', description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.', url: '/duvidas' },
  alternates: { canonical: '/duvidas' },
};

export default function PaginaDuvidas() {
  return (
    <>
      <FaqSchema perguntas={FAQ} />
      <TopoPagina titulo="Dúvidas" texto="As perguntas que mais chegam sobre consórcio, contemplação e lance, com respostas diretas." />
      <Duvidas />
      <Guia />
      <section className="cartas-fim" aria-labelledby="dv-fim-titulo">
        <div className="wrap cartas-fim-grade">
          <h2 id="dv-fim-titulo" className="cartas-fim-h">A sua dúvida não está aqui? Ela cabe no diagnóstico.</h2>
          <div>
            <p className="cartas-fim-texto">Sem custo, presencial em Mococa e região ou por vídeo. Você sai com crédito, parcela, prazo e estratégia de lance por escrito e decide depois.</p>
            <div className="mesa-ctas">
              <a href="/#diagnostico" className="btn btn-pri">Agendar meu diagnóstico</a>
              <a href="https://wa.me/5519998187567?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20Tenho%20uma%20d%C3%BAvida%20sobre%20cons%C3%B3rcio." target="_blank" rel="noopener noreferrer" className="mesa-link">Perguntar no WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
