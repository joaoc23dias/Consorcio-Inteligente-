import { SobreTopo, SobreEmpresas, SobreRegiao, SobreMetodo, SobreDocs, SobreFim } from '../../components/Sobre';

export const metadata = {
  title: 'Sobre João Dias, especialista em consórcio em Mococa | Gaia Group e HS',
  description: 'João Dias, especialista em planejamento patrimonial pela Gaia Group, com a HS Consórcios (Grupo Herval) como administradora. Escritórios em Ribeirão Preto, São José do Rio Pardo e Mococa.',
  openGraph: { title: 'Sobre João Dias, especialista em consórcio em Mococa | Gaia Group e HS', description: 'João Dias, especialista em planejamento patrimonial pela Gaia Group, com a HS Consórcios (Grupo Herval) como administradora. Escritórios em Ribeirão Preto, São José do Rio Pardo e Mococa.', url: '/sobre' },
  alternates: { canonical: '/sobre' },
};

export default function PaginaSobre() {
  return (
    <>
      <SobreTopo />
      <SobreEmpresas />
      <SobreRegiao />
      <SobreMetodo />
      <SobreDocs />
      <SobreFim />
    </>
  );
}
