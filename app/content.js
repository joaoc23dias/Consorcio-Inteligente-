// Dados do site usados em mais de um lugar. Textos de cada página ficam em app/components/*Copy.js.

export const WHATSAPP = '5519998187567';

export const ESCRITORIOS = [
  { cidade: 'Ribeirão Preto', endereco: 'Av. Independência, 712, Centro' },
  { cidade: 'São José do Rio Pardo', endereco: 'Rua Benjamin Constant, 368, Centro' },
  { cidade: 'Mococa', endereco: 'Rua João Anzaloni Filho, 511, Sala 1' },
];

// Valores da HS: ver app/lib/tabela.js.
export { TABELA_REF, TABELA_HS, PRAZO_ALT, NOTA_PRAZO } from './lib/tabela.js';

// Dados institucionais (preencher antes de publicar)
export const GAIA = {
  razaoSocial: 'GAIAGROUP LTDA',
  cnpj: '52.178.248/0001-40',
  email: 'joao@gaiagroup.com.br',
  horario: 'Segunda a sexta, das 9h às 18h',
};

// Consulta oficial de instituições autorizadas no Banco Central
export const BC_URL = 'https://www.bcb.gov.br/estabilidadefinanceira/encontreinstituicao';

// Base de Open Graph compartilhada (cada página repete, porque o openGraph da página substitui o da raiz).
export const OG_BASE = { siteName: 'João Dias | Consórcio Inteligente', locale: 'pt_BR', type: 'website', images: [{ url: '/og-consorcio-joao.jpg', width: 1200, height: 630, alt: 'João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios' }] };
