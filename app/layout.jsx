import './styles/tokens.css';
import './globals.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/montserrat';
import '@fontsource-variable/montserrat/wght-italic.css';
import Melhorias from './components/Melhorias';
import { ESCRITORIOS, WHATSAPP, GAIA, OG_BASE } from './content';

const SITE_URL = 'https://consorcio-inteligente.vercel.app';

// CEPs publicados em gaiagroup.com.br
const CEPS = { 'Ribeirão Preto': '14010-210', 'São José do Rio Pardo': '13720-049' };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Consórcio estratégico em Mococa e região | João Dias · HS',
  description:
    'Consórcio de imóvel e veículo pela HS Consórcios com João Dias, especialista em consórcio estratégico. Diagnóstico patrimonial em Mococa e região.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  verification: { google: 'SKLiPfIjHc9dq9-4dD9QMCrA7dGPbsfEgWC0KGMPpb4' },
  openGraph: {
    ...OG_BASE,
    title: 'João Dias · Consórcio estratégico em Mococa e região',
    description: 'Consórcio de imóvel e veículo pela HS Consórcios, com a estratégia de contemplação desenhada no diagnóstico patrimonial.',
    url: SITE_URL,
  },
  twitter: { card: 'summary_large_image', images: ['/og-consorcio-joao.jpg'] },
};

export const viewport = {
  themeColor: '#F3EFE6',
};

const TELEFONE = `+${WHATSAPP}`;
const REGIAO = ['Ribeirão Preto', 'São José do Rio Pardo', 'Mococa', 'Guaxupé', 'Monte Santo de Minas', 'Tambaú', 'Casa Branca'];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#site`,
      url: SITE_URL,
      name: 'João Dias · Consórcio Inteligente',
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#joao`,
      name: 'João Dias',
      jobTitle: 'Especialista em consórcio estratégico',
      homeLocation: { '@type': 'City', name: 'Mococa' },
      url: SITE_URL,
      image: `${SITE_URL}/og-consorcio-joao.jpg`,
      sameAs: ['https://www.instagram.com/joaodias.consorcio/'],
      worksFor: { '@id': `${SITE_URL}/#gaia` },
      knowsAbout: ['Consórcio', 'Carta contemplada', 'Planejamento patrimonial', 'Consórcio de imóvel', 'Consórcio de veículo'],
    },
    {
      '@type': 'FinancialService',
      '@id': `${SITE_URL}/#gaia`,
      name: 'Gaia Group Investimentos & Consórcios',
      url: 'https://www.gaiagroup.com.br/',
      telephone: TELEFONE,
      email: GAIA.email,
      logo: `${SITE_URL}/logo-gaia-vermelho.png`,
      address: ESCRITORIOS.filter((e) => e.cidade === 'Mococa').map((e) => ({ '@type': 'PostalAddress', streetAddress: e.endereco, addressLocality: e.cidade, addressRegion: 'SP', addressCountry: 'BR' }))[0],
      areaServed: REGIAO.map((c) => ({ '@type': 'City', name: c })),
      makesOffer: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Consórcio estratégico de imóvel e veículo (HS Consórcios)' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Compra e venda de carta contemplada' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diagnóstico patrimonial' } },
      ],
      department: ESCRITORIOS.map((e) => ({
        '@type': 'FinancialService',
        name: `Gaia Group ${e.cidade}`,
        telephone: TELEFONE,
        address: { '@type': 'PostalAddress', streetAddress: e.endereco, addressLocality: e.cidade, addressRegion: 'SP', addressCountry: 'BR', ...(CEPS[e.cidade] ? { postalCode: CEPS[e.cidade] } : {}) },
      })),
    }
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Melhorias />
      </body>
    </html>
  );
}
