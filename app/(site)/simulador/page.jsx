import Simulador, { SimFim } from '../../components/Simulador';
import Comparativo from '../../components/Comparativo';

export const metadata = {
  title: 'Simulador de consórcio de imóvel e veículo HS | João Dias',
  description: 'Veja a ½ parcela de cada crédito pelas tabelas da HS Consórcios e compare o consórcio estratégico com o financiamento.',
  openGraph: { title: 'Simulador de consórcio de imóvel e veículo HS | João Dias', description: 'Veja a ½ parcela de cada crédito pelas tabelas da HS Consórcios e compare o consórcio estratégico com o financiamento.', url: '/simulador' },
  alternates: { canonical: '/simulador' },
};

export default function PaginaSimulador() {
  return (
    <>
      <Simulador />
      <Comparativo />
      <SimFim />
    </>
  );
}
