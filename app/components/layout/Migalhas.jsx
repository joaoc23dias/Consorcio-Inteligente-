// Dados estruturados da trilha que já aparece na tela.
const SITE = 'https://consorcio-inteligente.vercel.app';

export default function Migalhas({ nome, caminho }) {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
    { '@type': 'ListItem', position: 2, name: nome, item: SITE + caminho },
  ] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
