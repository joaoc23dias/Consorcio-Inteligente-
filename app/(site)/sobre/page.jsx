import Migalhas from '../../components/layout/Migalhas';
import { OG_BASE } from '../../content';
import SobreInteligente from '../../components/SobreInteligente';

export const metadata = {
  title: 'Sobre João Dias | Consórcio estratégico em Mococa',
  description: 'João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios. Atendimento em Mococa, Ribeirão Preto e São José do Rio Pardo.',
  openGraph: { ...OG_BASE, title: 'Sobre João Dias | Consórcio estratégico em Mococa', description: 'João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios. Atendimento em Mococa, Ribeirão Preto e São José do Rio Pardo.', url: '/sobre' },
  alternates: { canonical: '/sobre' },
};

export default function PaginaSobre() {
  return (
    <>
      <Migalhas nome="Sobre" caminho="/sobre" />
    <SobreInteligente />
    </>
  );
}
