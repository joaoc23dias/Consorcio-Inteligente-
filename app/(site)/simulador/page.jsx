import SimuladorInteligente from '../../components/SimuladorInteligente';

export const metadata = {
  title: 'Simulador de consórcio de imóvel e veículo HS | João Dias',
  description: 'Veja a ½ parcela de cada crédito pelas tabelas da HS Consórcios e compare o consórcio estratégico com o financiamento.',
  openGraph: { title: 'Simulador de consórcio de imóvel e veículo HS | João Dias', description: 'Veja a ½ parcela de cada crédito pelas tabelas da HS Consórcios e compare o consórcio estratégico com o financiamento.', url: '/simulador' },
  alternates: { canonical: '/simulador' },
};

export default function PaginaSimulador() {
  return (
    <>
      <SimuladorInteligente />
    </>
  );
}
