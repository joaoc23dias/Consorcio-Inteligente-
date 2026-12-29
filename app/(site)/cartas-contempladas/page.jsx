import Migalhas from '../../components/layout/Migalhas';
import { OG_BASE } from '../../content';
import CartasInteligente from '../../components/CartasInteligente';
import { META, COPY } from '../../components/cartasCopy';
import FaqSchema from '../../components/FaqSchema';

export const metadata = {
  title: META.title,
  description: META.description,
  openGraph: { ...OG_BASE, title: META.title, description: META.description, url: '/cartas-contempladas' },
  alternates: { canonical: '/cartas-contempladas' },
};

export default function PaginaCartas() {
  return (
    <>
      <Migalhas nome="Cartas contempladas" caminho="/cartas-contempladas" />
    <>
      <FaqSchema perguntas={COPY.faq.itens} />
      <CartasInteligente />
    </>
    </>
  );
}
