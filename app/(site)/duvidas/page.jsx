import Migalhas from '../../components/Migalhas';
import { OG_BASE } from '../../content';
import TopoPagina from '../../components/TopoPagina';
import DuvidasInteligente from '../../components/DuvidasInteligente';
import FaqSchema from '../../components/FaqSchema';
import { DUV } from '../../components/paginasCopy';

export const metadata = {
  title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias',
  description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.',
  openGraph: { ...OG_BASE, title: 'Dúvidas sobre consórcio: contemplação, lance e taxa | João Dias', description: 'Respostas diretas sobre consórcio estratégico, contemplação, lance e cartas contempladas da HS Consórcios.', url: '/duvidas' },
  alternates: { canonical: '/duvidas' },
};

export default function PaginaDuvidas() {
  return (
    <>
      <Migalhas nome="Dúvidas" caminho="/duvidas" />
    <>
      <FaqSchema perguntas={DUV.itens} />
      <DuvidasInteligente />
    </>
    </>
  );
}
