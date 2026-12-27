import Cartas, { CartasTopo, CartasAntes, CartasFim } from '../../components/Cartas';
import FaqSchema from '../../components/FaqSchema';
import { CARTAS_FAQ_COMPLETA } from '../../content';

export const metadata = {
  title: 'Carta contemplada em Ribeirão Preto e região | Compra e venda HS',
  description: 'Compre carta contemplada com crédito liberado ou venda a sua, com cessão aprovada pela HS Consórcios. Atendimento em Ribeirão Preto, Mococa e São José do Rio Pardo.',
  openGraph: { title: 'Carta contemplada em Ribeirão Preto e região | Compra e venda HS', description: 'Compre carta contemplada com crédito liberado ou venda a sua, com cessão aprovada pela HS Consórcios. Atendimento em Ribeirão Preto, Mococa e São José do Rio Pardo.', url: '/cartas-contempladas' },
  alternates: { canonical: '/cartas-contempladas' },
};

export default function PaginaCartas() {
  return (
    <>
      <FaqSchema perguntas={CARTAS_FAQ_COMPLETA} />
      <CartasTopo />
      <CartasAntes />
      <Cartas />
      <CartasFim />
    </>
  );
}
