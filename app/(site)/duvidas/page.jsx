import TopoPagina from '../../components/TopoPagina';
import DuvidasInteligente from '../../components/DuvidasInteligente';
import FaqSchema from '../../components/FaqSchema';
import { DUV } from '../../components/paginasCopy';

export const metadata = {
  title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias',
  description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.',
  openGraph: { title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias', description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.', url: '/duvidas' },
  alternates: { canonical: '/duvidas' },
};

export default function PaginaDuvidas() {
  return (
    <>
      <FaqSchema perguntas={DUV.itens} />
      <DuvidasInteligente />
    </>
  );
}
