import CartasInteligente from '../../components/CartasInteligente';
import { META, COPY } from '../../components/cartasCopy';
import FaqSchema from '../../components/FaqSchema';

export const metadata = {
  title: META.title,
  description: META.description,
  openGraph: { title: META.title, description: META.description, url: '/cartas-contempladas' },
  alternates: { canonical: '/cartas-contempladas' },
};

export default function PaginaCartas() {
  return (
    <>
      <FaqSchema perguntas={COPY.faq.itens} />
      <CartasInteligente />
    </>
  );
}
