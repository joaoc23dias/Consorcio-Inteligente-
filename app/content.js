// Conteúdo central do site. Itens entre colchetes [ ] são espaços reservados:
// troque pelo material real antes de publicar (depoimentos, números, logo HS).

export const WHATSAPP = '5519998187567';

export const ESCRITORIOS = [
  { cidade: 'Ribeirão Preto', endereco: 'Av. Independência, 712, Centro' },
  { cidade: 'São José do Rio Pardo', endereco: 'Rua Benjamin Constant, 368, Centro' },
  { cidade: 'Mococa', endereco: 'Rua João Anzaloni Filho, 511, Sala 1' },
];

export const PASSOS = [
  { n: '01', t: 'Conversa', d: 'O que você quer conquistar e em quanto tempo.' },
  { n: '02', t: 'Diagnóstico patrimonial', d: 'Quanto você pode aportar por mês sem apertar o seu fluxo.' },
  { n: '03', t: 'Estratégia', d: 'Crédito, grupo e estratégia de contemplação na mesma mesa, antes de assinar.' },
  { n: '04', t: 'Acompanhamento', d: 'O time acompanha as assembleias até você acessar o crédito.' },
];

export const QUANDO_NAO = [
  { t: 'Você precisa do bem amanhã', d: 'Consórcio não é compra imediata. Se você tem entrada, avaliamos uma carta contemplada; se não tem, dizemos que não é o caso.' },
  { t: 'A parcela aperta o seu mês', d: 'Se não couber com folga, refazemos o plano ou recuamos.' },
  { t: 'O objetivo ainda não está claro', d: 'Primeiro estruturamos, depois escolhemos o crédito.' },
  { t: 'Alguém prometeu data de contemplação', d: 'Ninguém pode garantir data de contemplação. Desconfie de quem promete.' },
];

export const PILARES = [
  { t: 'Segurança', d: 'O plano respeita o seu fluxo e a sua reserva.' },
  { t: 'Patrimônio', d: 'Cada parcela constrói o crédito do seu próximo ativo.' },
  { t: 'Alavancagem', d: 'Estratégia de lance pensada com os dados reais do grupo.' },
];

export const DEPOIMENTOS = [
  { nome: 'Samuel, engenheiro', detalhe: 'Carta de imóvel · contemplado no primeiro mês, vendeu a carta', aviso: 'Depoimento real, publicado com autorização. Resultado individual: contemplação no primeiro mês é exceção. A HS contempla pela Loteria Federal ou por lance, sem data garantida, e a venda da carta depende do mercado e da aprovação da administradora.', citacao: 'Logo no primeiro mês nós já fomos contemplados. Vendemos essa carta e aumentou o nosso potencial de lance para as próximas.', video: '/casos/caso-carta-vendida-v2.mp4', poster: '/casos/caso-carta-vendida-v2.jpg' },
  { nome: '[Nome do cliente] · [cidade]', detalhe: 'Plano de investimento · atendido por [consultor] · [mês/ano]' },
  { nome: '[Nome do cliente] · [cidade]', detalhe: 'Contemplado no veículo · atendido por [consultor] · [mês/ano]' },
];

// Números do João confirmados por ele (dez/2026). Os antigos da Gaia saíram: não aparecem em gaiagroup.com.br (conferido em 27/12/2026).
export const NUMEROS_JOAO = [
  { valor: '+R$ 50 mi', rotulo: 'em crédito contratado por João' },
  { valor: '3', rotulo: 'escritórios na região' },
];

// Fonte: demonstrações financeiras auditadas da HS Administradora de Consórcios S.A., 31/12/2025 (hsconsorcios.com.br).
export const HS_DESTAQUE = 'Administradora do Grupo Herval desde 1993';
export const NUMEROS_HS = [
  { valor: 'R$ 11 bi', rotulo: 'em créditos liberados desde 1993' },
  { valor: '361 mil', rotulo: 'consorciados ativos' },
  { valor: '282', rotulo: 'grupos administrados' },
  { valor: '65 mil', rotulo: 'bens entregues' },
];
// Fonte: página da HS Consórcios no Reclame Aqui.
export const RECLAME_AQUI = { selo: 'Ótimo', nota: '8,8', fonte: 'Reclame Aqui, média de 01/01/2026 a 30/06/2026, consultada em 27/12/2026', url: 'https://www.reclameaqui.com.br/empresa/hs-consorcios/' };
export const NUMEROS_HS_FONTE = 'Demonstrações financeiras auditadas da HS, 31/12/2025.';

export const FAQ = [
  { q: 'Quando o consórcio não faz sentido?', a: 'Quando você precisa do bem amanhã e não tem entrada, quando a parcela aperta o seu mês, quando o objetivo ainda não está claro ou quando alguém promete data de contemplação. Nesses casos, eu digo isso na primeira conversa.', lista: QUANDO_NAO.map((x) => `${x.t}: ${x.d}`) },
  { q: 'Qual a relação entre João Dias, a Gaia Group e a HS?', a: 'João atende pela Gaia Group, representante exclusiva da HS Consórcios (Grupo Herval). A HS é autorizada pelo Banco Central e administra os grupos, as assembleias e as contemplações.' },
  { q: 'Em quanto tempo sou contemplado?', a: 'Ninguém pode garantir uma data. A HS contempla todo mês, em assembleia, pela Loteria Federal e pelas modalidades de lance. No diagnóstico, montamos a estratégia de lance com os dados reais do grupo.' },
  { q: 'Consórcio tem juros?', a: 'Não tem juros. Os custos são a taxa de administração, o fundo de reserva e o seguro obrigatório depois da contemplação. Crédito e parcela são reajustados uma vez por ano. Tudo vem por escrito antes da assinatura.' },
  { q: 'Vocês trabalham com carta contemplada?', a: 'Sim. Para quem já tem entrada e quer o crédito agora, ou para quem contemplou e quer vender. A cotação é individual, direto no WhatsApp, na página Cartas contempladas.' },
  { q: 'Quanto custa o diagnóstico patrimonial?', a: 'Nada. Depois da conversa, você recebe crédito, parcela, prazo e estratégia de lance por escrito no WhatsApp, no mesmo dia, e decide com calma, sem compromisso.' },
  { q: 'E se eu esperar um momento melhor?', a: 'Esperar não reduz o custo do consórcio, e cada mês fora do grupo é uma assembleia em que você não concorre. Esperar só faz sentido se a parcela ainda não cabe com folga, e isso eu digo no diagnóstico.' },
  { q: 'Já sou cliente. Com quem falo?', a: 'Com o seu consultor, direto no WhatsApp.' },
];

// Tabelas oficiais HS Consórcios (referência out/2026). Atualizar sempre que a HS mudar a tabela.
// [crédito, aporte integral, meio aporte, prazo em meses]
export const TABELA_REF = 'Tabela HS Consórcios de referência (dez/2026)';
export const TABELA_HS = {
  imovel: [
    [100000, 683.2, 341.5, 180], [150000, 1024.8, 512.25, 180], [200000, 1230, 615, 200],
    [250000, 1537.5, 768.75, 200], [300000, 1845, 922.5, 200], [350000, 2152.5, 1076.25, 200],
    [400000, 2460, 1230, 200], [500000, 2795, 1397.5, 220], [600000, 3354, 1677, 220],
    [700000, 3913, 1956.5, 220], [800000, 4472, 2236, 220], [1000000, 5590.9, 2795, 220],
    [1200000, 6708, 3354, 220], [1500000, 8386, 4193, 220],
  ],
  veiculo: [
    [40000, 464, 232, 100], [50000, 580, 290, 100], [60000, 696, 348, 100],
    [80000, 928, 464, 100], [100000, 1160, 580, 100], [120000, 1160, 580, 120],
    [150000, 1450, 725, 120], [200000, 1933.33, 966.67, 120], [250000, 2416.52, 1208.25, 120],
    [300000, 2899.8, 1449.9, 120], [400000, 3314, 1657.2, 140], [500000, 4142.5, 2071.5, 140],
  ],
};

// Segundo prazo oferecido em algumas cartas (simulador público da HS, 28/12/2026).
// crédito: [aporte integral, meio aporte, meses]. Imóvel em 240 meses: taxa + fundo = 24%. Veículo de 100 mil em 120 meses: 16%.
export const PRAZO_ALT = {
  imovel: { 1000000: [5166, 2583, 240], 1200000: [6199.2, 3099.6, 240], 1500000: [7749, 3874.5, 240] },
  veiculo: { 100000: [966.6, 483.4, 120] },
};
export const NOTA_PRAZO = {
  imovel: 'Em 240 meses a parcela é menor e o total é maior: taxa de administração e fundo de reserva somam 24%, contra 23% em 220 meses.',
  veiculo: 'Em 120 meses a parcela é menor, por mais tempo. Taxa de administração e fundo de reserva somam 16% nos dois prazos.',
};

// Dados institucionais (preencher antes de publicar)
export const GAIA = {
  razaoSocial: 'GAIAGROUP LTDA',
  cnpj: '52.178.248/0001-40',
  email: 'joao@gaiagroup.com.br',
  horario: 'Segunda a sexta, das 9h às 18h',
};

// Consulta oficial de instituições autorizadas no Banco Central
export const BC_URL = 'https://www.bcb.gov.br/estabilidadefinanceira/encontreinstituicao';

// Comparativo: crédito de R$ 400 mil.
// Financiamento: mesma base do Raio-X (app/raiox.js, FIN.imovel): Caixa SBPE, 12,05% a.a. + TR,
// média de setembro de 2026 (Banco Central). Tabela Price, 360 meses, entrada de 20% (imóvel de R$ 500 mil).
// Total = amortização + juros com essa taxa (sem TR, seguros e tarifas). Recalcular se a taxa mudar.
// Consórcio: tabela HS (dez/2026), taxa de administração 22% + fundo de reserva 1%, sem reajuste anual.
export const COMPARATIVO = {
  credito: 400000,
  consorcio: { prazo: 200, primeiroAporte: 1230, custoAlem: 92000, total: 492000 },
  financiamento: { prazo: 360, taxa: '12,05% a.a. + TR', primeiraPrestacao: 3940.31, entrada: 100000, custoAlem: 1018510, total: 1418510 },
  fonte: { texto: 'Caixa, SBPE, média de setembro de 2026 (Banco Central)', url: null },
};

// Cartas contempladas: prova social e caso real.
// Preencher SOMENTE com clientes reais e autorização por escrito. Enquanto houver [colchetes], o bloco aparece como espaço reservado.
export const CARTAS_DEPOIMENTOS = [
  { lado: 'Comprou uma carta', texto: '[Frase real do cliente, 1 a 2 linhas: o que ele queria e o que aconteceu]', nome: '[Nome do cliente] · [cidade]', detalhe: 'Carta de [imóvel/veículo] · [mês/ano]', foto: '' },
  { lado: 'Vendeu a carta', texto: '[Frase real do cliente, 1 a 2 linhas: por que vendeu e como foi a negociação]', nome: '[Nome do cliente] · [cidade]', detalhe: 'Carta de [imóvel/veículo] · [mês/ano]', foto: '' },
];

export const CARTAS_CASOS = [
  {
    video: '/casos/caso-investidor-v4.mp4',
    poster: '/casos/caso-investidor-v4.jpg',
    cliente: 'Paulo',
    profissao: 'Corretor de seguros',
    perfil: 'Investidor',
    titulo: 'Começou com uma carta para entender. Hoje tem 15.',
    etapas: [
      { rotulo: 'Começo', texto: 'Fez a primeira carta para entender, na prática, como o consórcio estratégico funciona para quem investe.' },
      { rotulo: 'Confiança', texto: 'Com a primeira funcionando, fez mais três. Depois da contemplação delas, montou uma carteira de 15 cartas.' },
      { rotulo: 'Resultado', texto: 'No vídeo, ele conta como monta e acompanha a carteira de cartas.' },
    ],
  },
];

// Logo da HS (public/logo-hs.png), usado na faixa de confiança das cartas.
export const LOGO_HS = '/logo-hs.png';

// Cartas contempladas: conteúdo das perguntas frequentes (usado na página e nos dados estruturados do Google)
export const CARTAS_PARA_QUEM = {
  e: [
    'Tem a entrada disponível e quer comprar o imóvel ou o veículo agora, sem esperar contemplação',
    'Tem renda compatível com as parcelas restantes e passa na análise de crédito da administradora',
    'Quer comparar, número contra número, com o financiamento antes de decidir',
    'Contemplou, não vai usar o crédito agora e quer transformar a carta em capital',
  ],
  porque: [
    'Crédito já contemplado: aprovada a transferência, você negocia o bem como comprador à vista',
    'Custo total na mesa: entrada paga a quem vende, mais o saldo do grupo, comparado com o financiamento antes de decidir',
    'Parcelas previstas no contrato até o fim do grupo, com reajuste anual',
    'Transferência formal, com contrato e aprovação da HS Consórcios',
  ],
  nao: [
    'Quem não tem entrada: para você, o caminho certo é o consórcio estratégico desde o início',
    'Quem tem restrição no nome ou renda que não comporta as parcelas restantes',
    'Quem procura crédito sem custo ou ganho garantido na revenda',
    'Quem quer apenas especular, sem um bem definido para comprar',
  ],
};

export const CARTAS_PASSOS = [
  { t: 'Separe a entrada', d: 'A entrada é o valor pago a quem está vendendo a carta. Sem ela, a compra não acontece.' },
  { t: 'Peça a cotação', d: 'Clique no botão, informe bem, crédito e entrada. A cotação chega no seu WhatsApp.' },
  { t: 'Análise e contrato', d: 'Avaliamos saldo e parcelas restantes. A transferência é formalizada e aprovada pela administradora.' },
  { t: 'Compre o bem', d: 'Com a aprovação, o crédito é usado na compra do imóvel ou veículo, e você segue com as parcelas.' },
];

export const CARTAS_FAQ_COMPLETA = [
  { q: 'Preciso ter entrada para comprar uma carta contemplada?', a: 'Sim, a entrada é obrigatória. Ela é o valor pago a quem está vendendo a carta; o restante segue em aportes mensais no grupo. Sem entrada, a compra não acontece, e o caminho certo para você é o consórcio estratégico desde o início.' },
  { q: 'Para quem é a carta contemplada?', lista: CARTAS_PARA_QUEM.e },
  { q: 'Por que usar uma carta contemplada?', lista: CARTAS_PARA_QUEM.porque },
  { q: 'Como usar uma carta contemplada?', passos: CARTAS_PASSOS },
  { q: 'Para quem a carta contemplada não é?', lista: CARTAS_PARA_QUEM.nao },
  { q: 'É seguro comprar ou vender uma carta?', a: 'Sim, quando a transferência é feita do jeito certo: com contrato, cessão registrada e aprovação da administradora. Nada de acordo de gaveta: os contratos passam pelo jurídico da Gaia Group, conduzido por advogada especialista em direito imobiliário, e nós conduzimos cada etapa.' },
  { q: 'Quem compra a minha carta?', a: 'Pessoas que já têm entrada e querem o crédito agora, e investidores que acompanham esse mercado. Nosso papel é encontrar o comprador certo e conduzir a negociação.' },
  { q: 'Quanto vale a minha carta?', a: 'Depende do crédito, do saldo devedor, das parcelas restantes e do momento do mercado. Por isso não publicamos valores: você solicita a cotação e recebe o número da sua cota, analisada individualmente.' },
  { q: 'Quanto tempo leva?', a: 'Varia conforme a negociação e a análise da administradora. Na cotação você já recebe uma estimativa realista para o seu caso.' },
];

// Avaliações públicas da Gaia Group no Google (5 estrelas), como aparecem em gaiagroup.com.br.
// Ficaram de fora as que prometem lucro ou rendimento, por conformidade.
export const AVALIACOES_GOOGLE = [
  { nome: 'Taquara Pesca', data: 'agosto de 2025', texto: 'Super recomendo! Já são duas cartas adquiridas, uma de automóvel contemplada em 12 meses. A assessoria do pessoal fez toda diferença para envolver o melhor plano de investimento! Nota 10' },
  { nome: 'Paulo Cezar Gracias Junior', data: 'agosto de 2025', texto: 'Tinha um certo receio com o consórcio até conhecer o escritório. Após toda a explicação fiz uma carta e fui contemplado. Atualmente tenho mais de 4 cartas de consórcio. Recomendo totalmente o escritório pelo seu atendimento e seriedade!' },
  { nome: 'Moacyr Petrocelli', data: 'agosto de 2025', texto: 'Excelentes serviços! Atendimento personalizado e assertivo para cada necessidade! Parabéns!' },
  { nome: 'André Luiz Abbiati', data: 'agosto de 2025', texto: 'Excelente empresa, recomendo!' },
];

// Na página, entrada, para quem é, como usar e para quem não é ficam no bloco "Antes de comprar";
// as dúvidas mostram só o que complementa. O schema de FAQ continua com todas.
const MOVIDAS = new Set(['Preciso ter entrada para comprar uma carta contemplada?', 'Para quem é a carta contemplada?', 'Como usar uma carta contemplada?', 'Para quem a carta contemplada não é?']);
export const CARTAS_FAQ = CARTAS_FAQ_COMPLETA.filter((f) => !MOVIDAS.has(f.q));

// Base de Open Graph compartilhada (cada página repete, porque o openGraph da página substitui o da raiz).
export const OG_BASE = { siteName: 'João Dias | Consórcio Inteligente', locale: 'pt_BR', type: 'website', images: [{ url: '/og-consorcio-joao.jpg', width: 1200, height: 630, alt: 'João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios' }] };
