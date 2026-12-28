// Texto da página Cartas contempladas: banca de copy (copywriting, Hormozi, compliance, psicologia, CRO, humanizer), dez/2026.
const BC = 'https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&$filter=startswith(CNPJ,\'73516106\')';
const RA = 'https://www.reclameaqui.com.br/empresa/hs-consorcios/';

export const META = {
  title: 'Carta contemplada HS | João Dias, Mococa e região',
  description: 'Compre ou venda carta contemplada da HS Consórcios em Mococa e região. Cotação individual, contrato revisado por advogada e aprovação da HS.',
};

export const COPY = {
  hero: {
    h1: 'Compre uma carta contemplada ou venda a sua.',
    lead: 'Em 4 perguntas você descobre se a carta contemplada faz sentido no seu caso ou se o consórcio estratégico sai melhor. A Gaia Group cuida da negociação e do contrato, e a HS Consórcios aprova a transferência.',
    trust: 'HS Consórcios, do Grupo Herval, desde 1993. Autorizada pelo Banco Central. Reclame Aqui "Ótimo", nota 8,8 no 1º semestre de 2026.',
  },
  panel: {
    aria: 'O que você quer fazer',
    buy: 'Quero comprar', sell: 'Quero vender',
    wait: 'Responda as {n} perguntas para ver o caminho para o seu caso.',
    wait1: 'Falta uma resposta para ver o caminho para o seu caso.',
    micro: 'Toda transferência depende de aprovação da HS Consórcios, e a venda depende também de um comprador, sem garantia de preço, prazo ou contemplação.',
  },
  buy: {
    q: {
      bem: { label: 'Qual bem você quer conquistar?', op: [['imovel', 'Imóvel'], ['veiculo', 'Veículo']] },
      entrada: { label: 'Você tem o valor da entrada?', hint: 'Na carta contemplada, a entrada é paga a quem vende a cota.', op: [['sim', 'Tenho'], ['parte', 'Uma parte'], ['nao', 'Ainda não']] },
      renda: { label: 'Sua renda é de pelo menos 3 vezes a parcela?', hint: 'É a regra da HS para liberar o crédito. Dá para somar a renda do cônjuge.', op: [['sim', 'Sim'], ['naosei', 'Não sei'], ['nao', 'Não']] },
      prazo: { label: 'Quando você precisa do bem?', hint: 'Se você pode esperar, o consórcio estratégico com lance entra na comparação.', op: [['agora', 'Agora'], ['ano', 'Até 1 ano'], ['planejar', 'Posso esperar']] },
    },
    v1: { title: 'Sem a entrada, a carta contemplada trava.', body: 'Na carta contemplada, a entrada vai para quem vende a cota antes da transferência. Sem esse valor, o caminho coerente é o consórcio estratégico, com uma estratégia de contemplação planejada desde o primeiro mês.', cta: 'Ver cenários no simulador', cta2: 'Falar com o João' },
    v2: { title: 'O crédito precisa caber na sua renda primeiro.', body: 'A HS só libera o crédito com renda líquida de pelo menos 3 vezes a parcela, e a renda do cônjuge pode entrar na conta. Ajustando o valor do crédito, a conta pode fechar, e esse ajuste a gente faz junto.', cta: 'Ajustar o crédito comigo', cta2: 'Abrir o simulador', msg: 'Olá, João. Vim pela página de cartas contempladas. Quero uma carta de {bem}, mas minha renda não chega a 3x a parcela. Dá para ajustar o crédito?' },
    v3: { title: 'Compare antes de entregar a sua entrada.', body: 'Com entrada e tempo, você tem dois caminhos: comprar a carta ou usar esse valor como lance num consórcio estratégico. No diagnóstico patrimonial eu coloco os dois lado a lado, com custo total e prazo.', cta: 'Agendar meu diagnóstico', cta2: 'Pedir cotação de carta mesmo assim' },
    v4: { title: 'A carta contemplada pode fazer sentido para você.', body: 'Você tem a entrada e precisa do bem logo, que é o perfil de quem compra carta. Cada carta tem crédito, saldo e parcelas diferentes, então eu levanto as opções disponíveis e te mando a cotação.', parte: 'Com parte da entrada, a busca vai para cartas de crédito menor ou com entrada mais baixa, então me diga quanto você tem.', naosei: 'Antes da cotação, confira a renda: a HS pede pelo menos 3 vezes a parcela, e a do cônjuge pode somar.', cta: 'Pedir cotação no WhatsApp', cta2: 'Entender a transferência', msg: 'Olá, João. Vim pela página de cartas contempladas e quero comprar uma carta de {bem}. Entrada: {entrada}. Renda de 3x a parcela: {renda}. Prazo: {prazo}. Pode me mandar uma cotação?' },
  },
  sell: {
    q: {
      cont: { label: 'Sua carta já foi contemplada?', hint: 'Para cotas da HS Consórcios.', op: [['sim', 'Sim'], ['nao', 'Ainda não']] },
      bem: { label: 'De qual bem é a carta?', op: [['imovel', 'Imóvel'], ['veiculo', 'Veículo']] },
      credito: { label: 'Valor do crédito', ph: 'Como aparece no extrato HS' },
      pagas: { label: 'Quantas parcelas você já pagou?', ph: 'Número de parcelas' },
    },
    v1: { title: 'Peça a avaliação da sua carta contemplada.', body: 'O valor depende do crédito, do saldo, das parcelas que faltam e do mercado no momento, por isso cada carta é avaliada individualmente. Enquanto ela fica parada, a parcela continua vencendo todo dia 10.', cta: 'Pedir avaliação no WhatsApp', cta2: 'Ver como funciona a transferência', msg: 'Olá, João. Tenho uma carta de {bem} contemplada e quero vender. Crédito: {credito}. Parcelas pagas: {pagas}. Pode avaliar?' },
    v2: { title: 'Cota não contemplada também tem caminho.', body: 'Dá para estudar a transferência da cota ou montar uma estratégia de contemplação com lance. O caminho certo depende do seu saldo e do seu objetivo, e isso a gente vê numa conversa.', cta: 'Conversar sobre a minha cota', msg: 'Olá, João. Tenho uma cota de {bem} ainda não contemplada. Crédito: {credito}. Parcelas pagas: {pagas}. Quero entender minhas opções.' },
  },
  trans: {
    h2: 'Como a carta passa de uma pessoa para outra.',
    sub: 'São cinco etapas, e quem vende passa pelas mesmas do outro lado da mesa.',
    steps: [
      { label: 'Cotação', h3: 'Cada carta recebe uma cotação própria.', p: 'Crédito, saldo e parcelas restantes mudam de uma carta para outra. Por isso a cotação sai com os números do extrato daquela carta.' },
      { label: 'Custo total', h3: 'Entrada mais saldo, ao lado do financiamento.', p: 'Você vê quanto paga de entrada a quem vende e quanto ainda falta pagar à HS, com reajuste anual. Esse total fica ao lado do custo de um financiamento bancário para o mesmo bem.' },
      { label: 'Contrato', h3: 'Contrato de cessão revisado pela advogada.', p: 'A troca de titular é formalizada em contrato de cessão. A advogada da Gaia Group revisa o documento antes de qualquer assinatura.' },
      { label: 'Aprovação HS', h3: 'A HS analisa quem assume a carta.', p: 'A administradora confere o cadastro e a renda de quem vai assumir, que precisa ser de pelo menos 3 vezes a parcela. Sem essa aprovação, a transferência não acontece.' },
      { label: 'Crédito na compra', h3: 'O crédito vai para a compra do bem.', p: 'Com a aprovação, o crédito é usado na compra do imóvel ou do veículo. Você segue com as parcelas restantes, todo dia 10, até o fim do grupo.' },
    ],
  },
  quem: {
    h2: 'Quem responde por cada etapa.',
    rows: [
      { k: 'Você', t: 'Paga a entrada a quem vende, comprova a renda e assume as parcelas até o fim do grupo.' },
      { k: 'Gaia Group', logo: '/logo-gaia-vermelho.png', t: 'Encontra a carta ou o comprador, negocia os valores e entrega o contrato de cessão revisado pela advogada.' },
      { k: 'HS Consórcios', logo: '/logo-hs.png', t: 'Analisa cadastro e renda e aprova a transferência, sem vender cartas contempladas diretamente.', link: { t: 'Autorizada pelo Banco Central', href: BC } },
    ],
    gaveta: 'Sem acordo de gaveta. A cota só muda de titular com contrato de cessão e aprovação da HS.',
  },
  caso: {
    h2: 'Paulo fez uma carta para entender. Hoje são 15.',
    p: ['Paulo é corretor de seguros e investidor. Ele começou com uma carta só, para conhecer o processo de perto, e conta no vídeo como chegou às 15.'],
    aviso: 'Relato de cliente da Gaia Group. Cada carta tem números próprios, e o resultado de outra pessoa não garante preço, prazo ou lucro para você. Consórcio não é investimento financeiro, não há rentabilidade nem data de contemplação garantidas.',
  },
  faq: {
    h2: 'Antes de pedir a cotação.',
    itens: [
      { q: 'Preciso ter entrada para comprar uma carta contemplada?', a: 'Sim. A entrada é paga a quem vende a cota, e o saldo você assume com a HS em parcelas até o fim do grupo, com reajuste anual. Sem esse valor, o consórcio estratégico costuma ser o caminho, e o simulador mostra os cenários.' },
      { q: 'Comprar carta contemplada é seguro?', a: 'A HS Consórcios é do Grupo Herval, atua desde 1993 e está na lista de administradoras autorizadas pelo Banco Central. A transferência é feita por contrato de cessão revisado pela advogada da Gaia Group e só vale com aprovação da HS. No Reclame Aqui, a HS tem selo "Ótimo", nota 8,8 (1º semestre de 2026).', links: [['Ver no Banco Central', BC], ['Ver no Reclame Aqui', RA]] },
      { q: 'Quem compra a minha carta?', a: 'Uma pessoa ou empresa interessada, que a Gaia Group encontra e com quem negocia por você. A HS não compra nem revende cartas, ela aprova quem vai assumir. A venda depende de existir comprador e dessa aprovação.' },
      { q: 'Quanto vale a minha carta?', a: 'Depende do crédito, do saldo, das parcelas que faltam e do mercado no momento. Por isso não existe tabela fixa, e cada carta é avaliada individualmente. Mande os dados pelo WhatsApp e eu faço a avaliação.' },
      { q: 'Quanto tempo leva a transferência?', a: 'Não dá para cravar um prazo. Ele depende de encontrar a carta ou o comprador, da negociação e da análise de cadastro e renda pela HS. Com a documentação em dia, cada etapa anda mais rápido.' },
    ],
  },
  fim: {
    h2: 'Me conte o seu caso e eu te mostro o caminho.',
    p: 'Sou João Dias, especialista em consórcio estratégico na Gaia Group, representante exclusiva da HS Consórcios, e respondo com base nos números da sua carta ou do seu objetivo.',
    cta: 'Falar com o João no WhatsApp', cta2: 'Agendar diagnóstico patrimonial',
    msg: 'Olá, João. Vim pela página de cartas contempladas e quero conversar sobre o meu caso.',
  },
};
