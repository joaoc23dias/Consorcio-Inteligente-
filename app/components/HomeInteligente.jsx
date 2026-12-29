'use client';
import { useEffect, useRef } from 'react';
import { PRAZO_ALT, NOTA_PRAZO } from '../content';
import './../home-inteligente.css';
import './../cinco-secoes.css';

// Home do Consórcio Inteligente: simulador com a tabela HS, "como funciona" pela rolagem,
// clientes, fontes oficiais e quem conduz. Portado do protótipo aprovado pelo João (dez/2026).
const MARKUP = "<section class=\"abre\" id=\"abertura\" aria-labelledby=\"t0\"><div class=\"abre-grade\"><div class=\"abre-texto\"><h1 id=\"t0\">Decisões patrimoniais com <em>inteligência</em>, antes da parcela</h1><p class=\"abre-lead\">Consórcio Inteligente é a plataforma de inteligência patrimonial de João Dias. Planejamento, simulação e estratégia, com o consórcio da HS Consórcios como instrumento.</p><div class=\"abre-acoes\"><a class=\"bt bt-ouro\" href=\"#diagnostico\">Começar o diagnóstico</a><a class=\"abre-link\" href=\"#plano\">Simular um plano</a></div><nav class=\"entradas\" aria-label=\"Escolha pelo seu objetivo\"><p>O que você quer conquistar?</p><div><a href=\"#plano\" data-obj=\"imovel\">Comprar imóvel</a><a href=\"#plano\" data-obj=\"veiculo\">Trocar de veículo</a><a href=\"#plano\" data-obj=\"investir\">Formar patrimônio</a><a href=\"#estrategia\" data-rx=\"empresa\">Crédito para empresa</a><a href=\"/cartas-contempladas\">Carta contemplada</a></div></nav></div><div class=\"abre-imagem\"><img src=\"/hi/abertura-edificio.webp\" alt=\"\" width=\"1086\" height=\"1448\" fetchpriority=\"high\"></div></div></section><section class=\"metodo\" id=\"metodo\" aria-labelledby=\"t-met\"><div class=\"metodo-livro\"><div class=\"metodo-capa\"><h2 id=\"t-met\" class=\"hi-h2\">Método Consórcio Inteligente</h2><p>Quatro etapas, na ordem, da primeira conversa ao acesso ao crédito.</p></div><ol class=\"metodo-etapas\"><li><h3>Conversa</h3><p>O que você quer conquistar e em quanto tempo.</p></li><li><h3>Diagnóstico patrimonial</h3><p>Quanto você pode aportar por mês sem apertar o seu fluxo.</p></li><li><h3>Estratégia</h3><p>Crédito, grupo e estratégia de contemplação na mesma mesa, antes de assinar.</p></li><li><h3>Acompanhamento</h3><p>O time acompanha as assembleias até você acessar o crédito.</p></li></ol></div></section><section class=\"hi-topo\" id=\"plano\" aria-labelledby=\"t1\">\n  <div class=\"topo-grade\">\n    <div class=\"hi-esq\">\n      <h2 id=\"t1\" class=\"hi-h1\">O consórcio certo começa pelo seu objetivo, não pela parcela</h2><a class=\"hi-atalho\" href=\"#diagnostico\">Falar com o João sobre o meu caso</a>\n      <div class=\"controles\">\n        <div role=\"group\" aria-labelledby=\"r-obj\">\n          <span class=\"rotulo\" id=\"r-obj\">O que você quer conquistar?</span>\n          <div class=\"grupo\" id=\"objetivos\"><button type=\"button\" class=\"op\" aria-pressed=\"true\">Comprar imóvel</button><button type=\"button\" class=\"op\" aria-pressed=\"false\">Trocar de veículo</button><button type=\"button\" class=\"op\" aria-pressed=\"false\">Formar patrimônio</button></div>\n        </div>\n        <div role=\"group\" aria-labelledby=\"r-val\">\n          <span class=\"rotulo\" id=\"r-val\">Valor da carta de crédito</span>\n          <div class=\"grupo\" id=\"valores\"><button type=\"button\" class=\"op\" aria-pressed=\"false\">R$ 100 mil</button><button type=\"button\" class=\"op\" aria-pressed=\"false\">R$ 200 mil</button><button type=\"button\" class=\"op\" aria-pressed=\"true\">R$ 300 mil</button><button type=\"button\" class=\"op\" aria-pressed=\"false\">R$ 500 mil</button><button type=\"button\" class=\"op\" aria-pressed=\"false\">R$ 1 mi</button><a class=\"extra\" href=\"#diagnostico\">Acima de R$ 1 mi? Fale comigo <svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"></svg></a></div>\n          <p class=\"previa hi-num\" id=\"previa\">½ parcela <strong>R$ 922,50</strong> por mês até a contemplação</p>\n        </div>\n      </div>\n    <details class=\"oque\"><summary>Como funciona o consórcio?</summary><p class=\"explica-cons\">Consórcio é um grupo que paga parcelas todo mês. Na <button type=\"button\" class=\"termo\" data-t=\"assembleia\">assembleia</button>, algumas <button type=\"button\" class=\"termo\" data-t=\"cota\">cotas</button> recebem a <button type=\"button\" class=\"termo\" data-t=\"carta\">carta de crédito</button> para comprar o bem, por sorteio ou lance, sem data garantida. É a <button type=\"button\" class=\"termo\" data-t=\"contemplacao\">contemplação</button>.</p>\n      <p class=\"dica\" id=\"dica\">Toque nas palavras sublinhadas para ver o que significam.</p></details>\n      <div class=\"hi-prova\"><p><b class=\"hi-num\">+R$ 50 mi</b><span>em crédito contratado por João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios (Grupo Herval).</span></p></div>\n      </div>\n\n    <div class=\"hi-plano\" role=\"region\" aria-labelledby=\"t-plano\">\n      <h2 class=\"hi-plano-titulo hi-num\" id=\"t-plano\">Imóvel de R$ 300 mil</h2>\n      <p class=\"plano-sub\"><span id=\"v-sub\">Tabela HS · 200 meses</span></p>\n      <div class=\"cenarios\">\n        <div role=\"group\" aria-labelledby=\"r-pag\">\n          <span class=\"rotulo\" id=\"r-pag\">Como você quer pagar até a contemplação? (você escolhe)</span>\n          <div class=\"seg\" id=\"pagamentos\"></div>\n        </div>\n        <div role=\"group\" aria-labelledby=\"r-cen\" style=\"margin-top:16px\">\n          <span class=\"rotulo\" id=\"r-cen\">Exemplo de contemplação (sem data garantida)</span>\n          <div class=\"seg\" id=\"cenarios\"></div>\n        </div>\n        <div role=\"group\" aria-labelledby=\"r-prz\" id=\"bloco-prazo\" style=\"margin-top:16px\" hidden>\n          <span class=\"rotulo\" id=\"r-prz\">Prazo do plano</span>\n          <div class=\"seg\" id=\"prazos\"></div>\n          <p class=\"previa\" id=\"prazo-nota\"></p>\n        </div>\n      </div>\n      <div class=\"leituras\">\n        <div class=\"leitura credito\"><span>Crédito para a compra</span><strong class=\"hi-num\" id=\"v-credito\">R$ 300.000</strong><em id=\"v-credito-n\"></em></div>\n        <div class=\"leitura prazo\"><span>Prazo do plano</span><strong class=\"hi-num\" id=\"v-prazo\">200 meses</strong><em>pela tabela HS</em></div>\n        <div class=\"leitura hi-ouro\"><span>Até a contemplação</span><strong class=\"hi-num\" id=\"v-antes\">R$ 922,50</strong><em id=\"v-antes-n\">por mês, ½ parcela</em></div>\n        <div class=\"leitura\"><span>Depois da contemplação</span><strong class=\"hi-num\" id=\"v-depois\">R$ 2.696,54</strong><em id=\"v-depois-n\">por mês, nos 104 meses restantes</em><em class=\"hi-num\" id=\"v-depois-c\"></em></div>\n      </div>\n      <div class=\"quadro\"><div class=\"grafico\" id=\"grafico\" aria-hidden=\"true\">\n        <svg id=\"svg\" preserveAspectRatio=\"none\"></svg>\n        <div class=\"ref\" id=\"ref\"></div>\n        <div class=\"hi-marca\" id=\"marca\"><span id=\"marca-txt\"></span></div>\n        <div class=\"bem hi-ico\" id=\"bem\"></div>\n      </div>\n      <div class=\"eixo\" id=\"eixo\" aria-hidden=\"true\"></div>\n      <p class=\"legenda hi-num\" aria-hidden=\"true\"><i></i><span id=\"ref-txt\"></span></p>\n      </div>\n      <button type=\"button\" class=\"mais\" id=\"mais\" aria-expanded=\"false\" aria-controls=\"bloco-modo\">E a diferença da ½ parcela? <svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M3 6l5 5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button>\n      <div id=\"bloco-modo\" role=\"group\" aria-labelledby=\"r-mod\" hidden>\n        <span class=\"rotulo\" id=\"r-mod\">Na contemplação, a diferença da ½ parcela é</span>\n        <div class=\"seg\" id=\"modos\"></div>\n      </div>\n      <div class=\"alerta\" id=\"alerta\" hidden></div>\n      <p class=\"patri\" id=\"patri\" hidden>Para formar patrimônio, o mesmo raciocínio vale para várias cartas, inclusive para vender uma contemplada. Isso é desenhado no diagnóstico. A venda depende de comprador e da aprovação da HS, sem garantia de preço.</p>\n      <p class=\"custo\"><strong>Consórcio não tem juros.</strong> Tem taxa de administração (22% no imóvel, 15% no veículo), 1% de fundo de reserva e seguro obrigatório após a contemplação, tudo no contrato antes de assinar. Nas cartas de imóvel a partir de R$ 1 milhão há também o prazo de 240 meses, em que taxa e fundo somam 24%.</p>\n      <p class=\"sr\" role=\"status\" id=\"resumo\"></p>\n      <div class=\"acao\">\n        <a class=\"bt bt-ouro\" id=\"cta\" href=\"#diagnostico\">Escolher horário com este plano</a>\n        <p>Diagnóstico sem custo com João, presencial em Mococa e região ou por vídeo. Depois, você recebe os cenários por escrito no WhatsApp, no mesmo dia, e decide com calma. Enquanto não entra em um grupo, nenhuma assembleia conta para você.</p>\n      </div>\n      <p class=\"hi-nota\">Tabela HS vigente, só para comparar: sem reajuste anual e sem o seguro após a contemplação. Os meses são exemplos: a contemplação é por Loteria Federal ou lance, sem data garantida. Consórcio pela HS Consórcios (Grupo Herval).<span id=\"nota-renda\" hidden> Renda e revenda do bem não são garantidas.</span></p>\n    </div>\n  </div>\n</section>\n\n<section class=\"mes\" id=\"mes\" aria-labelledby=\"t2\">\n  <div class=\"mes-cab\">\n    <h2 id=\"t2\" class=\"hi-h2\">O que acontece com a sua <button type=\"button\" class=\"termo\" data-t=\"cota\">cota</button> todo mês</h2>\n    <p>Do vencimento até o crédito na compra do bem.</p>\n  </div>\n  <div class=\"mes-grade\">\n    <ol class=\"passos\" id=\"passos\">\n      <li class=\"passo\" data-dia=\"10\" data-grande=\"Dia 10\" data-peq=\"Vencimento da parcela\" data-plano=\"meia\"><small>Dia 10</small><h3>Você paga a parcela do mês</h3><p>Vence sempre no dia 10. Você escolhe parcela cheia ou ½ parcela até a contemplação, para preservar o caixa.</p></li>\n      <li class=\"passo\" data-dia=\"14\" data-grande=\"Dia 14\" data-peq=\"Assembleia do grupo\"><small>Dia 14</small><h3>Na assembleia, cotas são contempladas</h3><p>Pela Loteria Federal ou por <button type=\"button\" class=\"termo\" data-t=\"lance\">lance</button>. A HS tem mais de uma forma de lance, e parte dele pode sair da própria carta, o que reduz o crédito recebido. A escolha é feita no diagnóstico, e você acompanha tudo no aplicativo da HS. Ninguém tem data garantida, nem quem vende consórcio.</p></li>\n      <li class=\"passo\" data-dia=\"0\" data-grande=\"\" data-peq=\"Análise e crédito liberado\" data-bem=\"1\"><small>Depois da contemplação</small><h3>A HS analisa e libera o crédito</h3><p>A HS confere cadastro e renda (líquida de pelo menos 3 vezes a parcela cheia), e o bem fica como garantia. Aprovado, o crédito compra o imóvel ou o veículo.</p></li>\n      <li class=\"passo\" data-dia=\"0\" data-grande=\"\" data-prazo=\"1\" data-peq=\"o prazo do seu plano\"><small>Até o fim do plano</small><h3>O plano segue, tudo previsto por escrito</h3><p>A diferença da ½ parcela é diluída nas parcelas restantes ou abatida do crédito. No imóvel, crédito e parcela têm reajuste anual. No veículo, acompanham o preço do bem. Tudo no papel antes de assinar.</p></li>\n    </ol>\n    <div class=\"palco\" aria-hidden=\"true\">\n      <div class=\"disco\">\n        <svg viewBox=\"0 0 400 400\" id=\"disco\"></svg>\n        <div class=\"centro\" id=\"centro\"><div class=\"hi-ico\" id=\"c-bem\"></div><span class=\"grande\" id=\"c-grande\">Dia 10</span><span class=\"peq\" id=\"c-peq\">Vencimento da parcela</span></div>\n        <p class=\"progresso\" id=\"progresso\">1 de 4</p>\n      </div>\n    </div>\n  </div>\n</section>\n\n<section class=\"clientes\" id=\"clientes\" aria-labelledby=\"t3\">\n  <div class=\"clientes-grade\">\n    <div>\n      <h2 id=\"t3\" class=\"hi-h2\">Clientes contam como usaram o consórcio</h2>\n      <p class=\"clientes-lead\">Uns montam patrimônio, outros vendem a carta depois da contemplação ou usam o crédito no bem. Ouça cada um.</p>\n    </div>\n    <div>\n      <div class=\"videos\">\n        <figure class=\"video principal\"><div class=\"vbox\"><video src=\"/casos/caso-investidor-v4.mp4\" poster=\"/casos/caso-investidor-v4-capa.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento de Paulo, investidor\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir · 0:20, depoimento do Paulo\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span>Assistir · 0:20</span></button></div><figcaption><b>“Assim que eu vi que deu certo, que funcionava, eu fiz mais três cartas”</b><span>Paulo, corretor de seguros e investidor</span></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-samuel-v2.mp4\" poster=\"/casos/caso-samuel-v2-capa.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento do Samuel sobre a carta que vendeu\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir · 0:54, depoimento do Samuel\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span>Assistir · 0:54</span></button></div><figcaption><b>“Nós vendemos essa carta. E com isso aumentou o nosso potencial de lance”</b><span>Samuel, engenheiro, São José do Rio Pardo</span></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-luiz-moretti.mp4\" poster=\"/casos/caso-luiz-moretti-capa.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento de Luiz Augusto Moretti\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir · 0:32, depoimento do Luiz\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span>Assistir · 0:32</span></button></div><figcaption><b>“Segurança. E gostei. Quero mais!”</b><span>Luiz Augusto Moretti, engenheiro mecânico, Santo André (SP)</span></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-gustavo-v2.mp4\" poster=\"/casos/caso-gustavo-v2-capa.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento do Gustavo\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir · 0:28, depoimento do gustavo\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span>Assistir · 0:28</span></button></div><figcaption><b>“Desde o momento que fechei até a contemplação, totalmente transparente e prestativo”</b><span>Gustavo, gerente comercial, São José do Rio Pardo</span></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-paulo-empresario.mp4\" poster=\"/casos/caso-paulo-empresario-capa.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento do Paulo\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir · 0:31, depoimento do Paulo\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span>Assistir · 0:31</span></button></div><figcaption><b>“Eu resolvi utilizar ela para ter esse bem”</b><span>Paulo, empresário, São José do Rio Pardo</span></figcaption></figure>\n      </div>\n      <p class=\"aviso\">Relatos reais de clientes, publicados com autorização. Contemplação no primeiro mês é exceção. Consórcio não é investimento financeiro e não tem rentabilidade nem data de contemplação garantidas. A HS contempla pela Loteria Federal ou por lance, e a venda da carta depende do mercado e da aprovação da administradora.</p>\n    </div>\n  </div>\n</section>\n\n<section class=\"confia\" id=\"confia\" aria-labelledby=\"t5\">\n  <div class=\"confia-grade\">\n    <div>\n      <h2 id=\"t5\" class=\"hi-h2\">Antes de decidir, confira por conta própria</h2>\n      <p class=\"confia-lead\">Consórcio é dinheiro de anos. Aqui estão as fontes oficiais para você checar quem administra o seu grupo.</p>\n    </div>\n    <div>\n      <ul class=\"fontes\">\n        <li><b>Autorizada pelo Banco Central</b><a href=\"https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&amp;$filter=startswith(CNPJ,'73516106')\" target=\"_blank\" rel=\"noopener\">Ver no Banco Central</a><p>A HS Administradora de Consórcios S.A. (CNPJ 73.516.106) está na relação oficial de administradoras em funcionamento do Banco Central.</p></li>\n        <li><b>Reputação \"Ótimo\" no Reclame Aqui</b><a href=\"https://www.reclameaqui.com.br/empresa/hs-consorcios/\" target=\"_blank\" rel=\"noopener\">Ver no Reclame Aqui</a><p>Nota média de 8,8 de 10 no primeiro semestre de 2026.</p></li>\n        <li><b>Desde 1993, do Grupo Herval</b><a href=\"https://www.hsconsorcios.com.br\" target=\"_blank\" rel=\"noopener\">Site da HS</a><p>A HS é a administradora do Grupo Herval desde 1993. João atende pela Gaia Group, representante exclusiva da HS.</p></li>\n        <li><b>Gaia Group</b><a href=\"https://www.gaiagroup.com.br/\" target=\"_blank\" rel=\"noopener\">Site da Gaia</a><p>Atendimento presencial em Mococa, Ribeirão Preto e São José do Rio Pardo.</p></li>\n      </ul>\n    </div>\n  </div>\n</section>\n\n<section class=\"conduz\" id=\"conduz\" aria-labelledby=\"t4\">\n  <div class=\"conduz-grade\">\n    <div class=\"retrato\"><img src=\"/hi/joao-retrato-v3.webp\" alt=\"João Dias, especialista em consórcio estratégico\" width=\"941\" height=\"1672\" loading=\"lazy\"><p>Gaia Group · HS Consórcios, Grupo Herval</p></div><div>\n      <h2 id=\"t4\" class=\"citacao\">Quem vai montar o seu plano</h2>\n      <p class=\"bio\">Sou João Dias, especialista em consórcio estratégico na Gaia Group, representante exclusiva da HS Consórcios. Atendo clientes de Mococa e região que querem casa própria, veículo, crédito para a empresa ou formar patrimônio.</p>\n      <div class=\"acao\">\n        <a class=\"bt bt-ouro\" href=\"#diagnostico\">Agendar meu diagnóstico patrimonial</a>\n        <p>Presencial em Mococa e região ou por vídeo, se você for de outra cidade.</p>\n      </div>\n    </div>\n  </div>\n</section>\n<div class=\"fixo\" id=\"fixo\"><a class=\"bt bt-ouro\" id=\"fixo-a\" href=\"#diagnostico\">Escolher horário com este plano</a></div><div class=\"def\" id=\"def\" aria-live=\"polite\"></div>";

function iniciar() {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const mil = (v) => v >= 1000000 ? 'R$ ' + (v / 1000000).toLocaleString('pt-BR') + ' mi' : 'R$ ' + (v / 1000).toLocaleString('pt-BR') + ' mil';
  const waMsg = (t) => 'https://wa.me/5519998187567?text=' + encodeURIComponent(t);
  document.querySelectorAll('.hi .wa').forEach((a) => a.href = waMsg('Olá, João. Vim pelo seu site e quero agendar meu diagnóstico patrimonial.'));

  // Tabela HS conferida (dez/2026): crédito, parcela integral, ½ parcela, prazo
  const ICO = {
    casa: '<svg viewBox="0 0 120 84" width="120" height="84" aria-hidden="true"><line x1="4" y1="80" x2="116" y2="80"/><polyline points="18,80 18,40 60,10 102,40 102,80"/><polyline points="10,46 60,8 110,46"/><rect x="50" y="52" width="20" height="28"/><rect x="26" y="48" width="16" height="14"/><rect x="78" y="48" width="16" height="14"/><polyline points="80,24 80,12 90,12 90,31"/></svg>',
    carro: '<svg viewBox="0 0 120 64" width="120" height="64" aria-hidden="true"><line x1="4" y1="60" x2="116" y2="60"/><path d="M10 46 V36 Q10 30 18 29 L34 27 L46 14 Q49 11 54 11 H80 Q86 11 90 15 L102 27 Q112 29 112 37 V46 Q112 48 110 48 H100"/><path d="M38 48 H82"/><path d="M20 48 H12 Q10 48 10 46"/><circle cx="29" cy="48" r="9"/><circle cx="91" cy="48" r="9"/><path d="M42 27 L52 16 H64 V27 Z"/><path d="M70 16 H80 Q84 16 86 19 L94 27 H70 Z"/></svg>',
    predio: '<svg viewBox="0 0 120 92" width="120" height="92" aria-hidden="true"><line x1="4" y1="88" x2="116" y2="88"/><rect x="18" y="20" width="40" height="68"/><rect x="64" y="40" width="38" height="48"/><line x1="38" y1="20" x2="38" y2="8"/><line x1="26" y1="32" x2="34" y2="32"/><line x1="42" y1="32" x2="50" y2="32"/><line x1="26" y1="44" x2="34" y2="44"/><line x1="42" y1="44" x2="50" y2="44"/><line x1="26" y1="56" x2="34" y2="56"/><line x1="42" y1="56" x2="50" y2="56"/><line x1="26" y1="68" x2="34" y2="68"/><line x1="42" y1="68" x2="50" y2="68"/><line x1="72" y1="52" x2="80" y2="52"/><line x1="86" y1="52" x2="94" y2="52"/><line x1="72" y1="64" x2="80" y2="64"/><line x1="86" y1="64" x2="94" y2="64"/><rect x="34" y="76" width="8" height="12"/><rect x="79" y="76" width="8" height="12"/></svg>'
  };
  const T = {
    imovel: { nome: 'Imóvel', botao: 'Comprar imóvel', bem: 'casa', linhas: [[100000, 683.20, 341.50, 180], [200000, 1230.00, 615.00, 200], [300000, 1845.00, 922.50, 200], [500000, 2795.00, 1397.50, 220], [1000000, 5590.90, 2795.00, 220]] },
    veiculo: { nome: 'Veículo', botao: 'Trocar de veículo', bem: 'carro', linhas: [[50000, 580.00, 290.00, 100], [100000, 1160.00, 580.00, 100], [200000, 1933.33, 966.67, 120], [300000, 2899.80, 1449.90, 120], [500000, 4142.50, 2071.50, 140]] },
    investir: { nome: 'Patrimônio', botao: 'Formar patrimônio', bem: 'predio', renda: 1, linhas: [[300000, 1845.00, 922.50, 200], [500000, 2795.00, 1397.50, 220], [1000000, 5590.90, 2795.00, 220], [1500000, 8386.00, 4193.00, 220]] }
  };
  // meses múltiplos de 12: o marcador cai sempre na borda de uma barra
  const CEN = [['cedo', 'Cedo', () => 12], ['meio', 'No meio', (n) => Math.round(n / 24) * 12], ['tarde', 'E se demorar?', (n) => n - 24]];
  const MOD = [['diluir', 'Diluída nas parcelas'], ['abater', 'Abatida do crédito']];
  let tipo = 'imovel', faixa = 2, cen = 'meio', modo = 'diluir', pag = 'meia', primeira = true, planoMes = { meia: '', n: 0 }, foco = null;
  // Algumas cartas têm um segundo prazo (mesma tabela de app/content.js).
  let longo = false;
  const bemPrazo = () => (tipo === 'veiculo' ? 'veiculo' : 'imovel');
  const alternativa = () => PRAZO_ALT[bemPrazo()][T[tipo].linhas[faixa][0]];
  const linha = () => { const l = T[tipo].linhas[faixa], a = alternativa(); return longo && a ? [l[0], ...a] : l; };
  const PAG = [['meia', '½ parcela', 'até a contemplação'], ['cheia', 'Parcela cheia', 'sem diferença depois']];

  const DEF = {
    contemplacao: ['Contemplação', 'É quando a sua cota recebe a carta de crédito para comprar o bem. Acontece pela Loteria Federal ou por lance, sem data garantida.'],
    carta: ['Carta de crédito', 'O valor que você recebe para comprar o imóvel ou o veículo.'],
    assembleia: ['Assembleia', 'A reunião mensal do grupo, no dia 14, em que cotas são contempladas.'],
    meia: ['½ parcela', 'Até a contemplação você paga metade da parcela. Depois, a diferença é diluída nas parcelas restantes ou abatida do crédito.'],
    lance: ['Lance', 'Um valor que você oferece para antecipar a contemplação, dentro das regras do grupo.'],
    cota: ['Cota', 'A sua participação no grupo de consórcio. Cada cota concorre à contemplação todo mês.']
  };
  const def = $('def'); let defDe = null;
  const fecharDef = () => { def.classList.remove('hi-on'); if (defDe) defDe.setAttribute('aria-expanded', 'false'); defDe = null; };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.termo');
    if (e.target.closest('.def .fechar')) { const v = defDe; fecharDef(); if (v) v.focus(); return; }
    if (!t) { if (!e.target.closest('.def')) fecharDef(); return; }
    if (defDe === t) { fecharDef(); return; }
    fecharDef();
    const [tit, txt] = DEF[t.dataset.t];
    def.innerHTML = '<button type="button" class="fechar" aria-label="Fechar explicação">×</button><b>' + tit + '</b>' + txt; def.setAttribute('aria-label', tit); defDe = t; t.setAttribute('aria-expanded', 'true'); t.setAttribute('aria-controls', 'def');
    const r = t.getBoundingClientRect(), w = Math.min(300, innerWidth - 24);
    def.style.left = Math.max(12, Math.min(r.left + scrollX, innerWidth - w - 12)) + 'px';
    def.style.top = (r.bottom + scrollY + 8) + 'px';
    def.classList.add('hi-on');
    // Aberta pelo teclado: o foco entra na explicação.
    if (e.detail === 0) setTimeout(() => def.querySelector('.fechar')?.focus({ preventScroll: true }), 60);
  });
  addEventListener('keydown', (e) => {
    const dentro = def.contains(document.activeElement);
    if (e.key !== 'Escape' && !(e.key === 'Tab' && dentro)) return;
    const v = defDe; fecharDef();
    if (dentro && v) { if (e.key === 'Tab') e.preventDefault(); v.focus(); }
  });
  document.querySelectorAll('.termo').forEach((t) => t.setAttribute('aria-expanded', 'false'));
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) $('dica').textContent = 'Clique nas palavras sublinhadas para ver o que significam.';

  function grupo(el, itens, atual, ao) {
    el.innerHTML = '';
    itens.forEach(([id, txt]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'op'; b.dataset.k = el.id + ':' + id;
      b.textContent = txt; b.setAttribute('aria-pressed', id === atual);
      b.onclick = () => { foco = b.dataset.k; ao(id); }; el.appendChild(b);
    });
  }
  function seg(el, itens, atual, ao) {
    el.innerHTML = '';
    itens.forEach(([id, txt, sub]) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.k = el.id + ':' + id;
      b.innerHTML = txt + (sub ? '<small>' + sub + '</small>' : ''); b.setAttribute('aria-pressed', id === atual);
      b.onclick = () => { foco = b.dataset.k; ao(id); }; el.appendChild(b);
    });
  }
  function controles() {
    grupo($('objetivos'), Object.entries(T).map(([id, t]) => [id, t.botao]), tipo, (id) => {
      const alvo = T[tipo].linhas[faixa][0]; tipo = id;
      let melhor = 0; T[tipo].linhas.forEach((l, i) => { if (Math.abs(l[0] - alvo) < Math.abs(T[tipo].linhas[melhor][0] - alvo)) melhor = i; });
      faixa = melhor; construir(true);
    });
    grupo($('valores'), T[tipo].linhas.map((l, i) => [String(i), mil(l[0])]), String(faixa), (id) => { faixa = Number(id); construir(false); });
    const topo = T[tipo].linhas[T[tipo].linhas.length - 1][0];
    const extra = document.createElement('a'); extra.className = 'extra'; extra.target = '_blank'; extra.rel = 'noopener';
    extra.innerHTML = 'Acima de ' + mil(topo) + '? Fale comigo <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3L4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    extra.href = waMsg('Olá, João. Quero montar uma estratégia de consórcio acima de ' + mil(topo) + ' (' + T[tipo].nome.toLowerCase() + '). Podemos conversar no diagnóstico patrimonial?');
    $('valores').appendChild(extra);
    const n = linha()[3];
    $('bloco-prazo').hidden = !alternativa();
    if (alternativa()) {
      const curto = T[tipo].linhas[faixa][3], extenso = alternativa()[2];
      seg($('prazos'), [['curto', `${curto} meses`], ['longo', `${extenso} meses`]], longo ? 'longo' : 'curto', (id) => { longo = id === 'longo'; construir(false); });
      $('prazo-nota').textContent = NOTA_PRAZO[bemPrazo()];
    }
    seg($('cenarios'), CEN.map(([id, txt, f]) => [id, txt, 'mês ' + f(n)]), cen, (id) => { cen = id; controles(); atualizar(); });
    seg($('modos'), MOD, modo, (id) => { modo = id; controles(); atualizar(); });
    seg($('pagamentos'), PAG, pag, (id) => { pag = id; controles(); atualizar(); });
    if (foco) { const f = document.querySelector('[data-k="' + foco + '"]'); if (f) f.focus(); }
  }

  const mais = $('mais');
  mais.onclick = () => { const ab = mais.getAttribute('aria-expanded') !== 'true'; mais.setAttribute('aria-expanded', ab); $('bloco-modo').hidden = !ab; };

  // uma barra por trimestre: legível em qualquer tela
  const svg = $('svg'), NS = 'http://www.w3.org/2000/svg';
  let barras = [], G = 3;
  function construir(onda) {
    controles();
    const n = linha()[3]; G = innerWidth < 600 ? 6 : 3; const nTri = Math.ceil(n / G);
    svg.setAttribute('viewBox', '0 0 ' + nTri * 10 + ' 100');
    svg.innerHTML = ''; barras = [];
    for (let q = 0; q < nTri; q++) {
      const r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', q * 10 + 1.6); r.setAttribute('width', 6.8); r.setAttribute('y', 0); r.setAttribute('height', 100);
      r.setAttribute('class', 'b'); r.style.transform = 'scaleY(0)';
      if (onda && !calmo) r.style.transitionDelay = Math.round(Math.pow(q / nTri, .7) * 300) + 'ms';
      svg.appendChild(r); barras.push(r);
    }
    $('bem').innerHTML = ICO[T[tipo].bem]; $('c-bem').innerHTML = ICO[T[tipo].bem];
    const eixo = $('eixo'); eixo.innerHTML = '';
    const passo = n > 150 ? 48 : 24;
    for (let m = 0; m <= n - 12; m += passo) { const s = document.createElement('span'); s.style.left = (m / n * 100) + '%'; s.textContent = m === 0 ? 'mês 1' : 'ano ' + m / 12; eixo.appendChild(s); }
    requestAnimationFrame(() => requestAnimationFrame(() => { atualizar(); setTimeout(() => barras.forEach((b) => b.style.transitionDelay = ''), 800); }));
  }

  const correr = (el, alvo, fmt = brl) => {
    const de = Number(el.dataset.v || 0); el.dataset.v = alvo;
    if (calmo || primeira) { el.textContent = fmt(alvo); return; }
    const t0 = performance.now(), D = 250;
    const f = (t) => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(de + (alvo - de) * e); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  let tResumo;
  function atualizar() {
    const [cred, inteira, meia, n] = linha();
    const c = CEN.find((x) => x[0] === cen)[2](n);
    const cheia = pag === 'cheia';
    const antes = cheia ? inteira : meia;
    const dif = cheia ? 0 : (inteira - meia) * c;
    const depois = cheia ? inteira : (modo === 'diluir' ? inteira + dif / (n - c) : inteira);
    const credito = cheia ? cred : (modo === 'diluir' ? cred : cred - dif);
    const max = Math.max(depois, inteira) * 1.12;
    barras.forEach((b, q) => {
      let s = 0; const fim = Math.min(n, q * G + G);
      for (let m = q * G; m < fim; m++) s += m < c ? antes : depois;
      b.style.transform = 'scaleY(' + (s / (fim - q * G) / max).toFixed(4) + ')';
      b.style.fill = fim <= c ? '#CDA662' : '#3B7A62';
    });
    const g = $('grafico'), H = g.clientHeight, W = g.clientWidth;
    $('ref').style.top = (H - inteira / max * H) + 'px';
    $('ref-txt').textContent = 'parcela cheia ' + brl(inteira);
    const x = c / n * W, topo = H - depois / max * H;
    const mk = $('marca'); mk.style.left = x + 'px'; mk.style.height = (H - topo + 4) + 'px';
    $('marca-txt').textContent = 'mês ' + c;
    const bem = $('bem'), bw = bem.offsetWidth || 90;
    bem.style.left = Math.min(Math.max(x + bw * .6, bw / 2), W - bw / 2) + 'px';
    bem.style.top = (topo - 2) + 'px';
    $('t-plano').textContent = T[tipo].nome + ' de ' + mil(cred);
    $('v-prazo').textContent = n + ' meses';
    $('v-sub').textContent = 'Tabela HS · ' + n + ' meses · ' + (cheia ? 'parcela cheia' : '½ parcela até a contemplação');
    correr($('v-antes'), antes); $('v-antes-n').textContent = cheia ? 'por mês, parcela cheia' : 'por mês, ½ parcela'; correr($('v-depois'), depois); correr($('v-credito'), credito, (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }));
    $('v-depois-n').textContent = cheia ? 'por mês, mais o reajuste' : modo === 'diluir' ? 'por mês, nos ' + (n - c) + ' meses restantes' : 'por mês, parcela cheia';
    $('v-depois-c').textContent = cheia ? '' : modo === 'diluir' ? brl(inteira) + ' + ' + brl(dif / (n - c)) + ' da diferença' : '';
    $('previa').innerHTML = (cheia ? 'Parcela cheia <strong>' + brl(inteira) + '</strong> por mês' : '½ parcela <strong>' + brl(meia) + '</strong> por mês até a contemplação');
    $('mais').hidden = cheia; if (cheia) { $('bloco-modo').hidden = true; $('mais').setAttribute('aria-expanded', 'false'); }
    $('patri').hidden = !T[tipo].renda;
    const susto = depois > inteira * 2 || credito < cred * .75;
    const al = $('alerta'); al.hidden = cheia || !(cen === 'tarde' || susto);
    if (!al.hidden) {
      al.innerHTML = 'Se a contemplação demorar, a diferença acumulada pesa mais no fim. Há duas saídas: pagar a parcela cheia desde o início, que hoje é ' + brl(inteira) + ' e segue o reajuste do plano, ou planejar o lance no diagnóstico. Sem promessa de data.<br><button type="button" id="ver-cheia">Ver com parcela cheia</button>';
      $('ver-cheia').onclick = () => { pag = 'cheia'; foco = 'pagamentos:cheia'; controles(); atualizar(); };
    }
    $('nota-renda').hidden = !T[tipo].renda;
    planoMes = { meia: brl(antes), cheia: cheia, n: n };
    $('v-credito-n').textContent = (cheia || modo === 'diluir') ? 'carta inteira' : 'carta menos a diferença de ' + brl(dif);
    const plano = JSON.stringify({ objetivo: T[tipo].renda ? 'Patrimônio' : T[tipo].nome, texto: 'carta de ' + mil(cred) + (T[tipo].renda ? ' para formar ' : ' para ') + T[tipo].nome.toLowerCase() + ', ' + n + ' meses, ' + (cheia ? 'parcela cheia' : '½ parcela') + ' de ' + brl(antes) });
    $('cta').dataset.plano = plano; $('fixo-a').dataset.plano = plano;
    window.dispatchEvent(new CustomEvent('hi-plano', { detail: plano }));
    clearTimeout(tResumo);
    tResumo = setTimeout(() => { $('resumo').textContent = T[tipo].nome + ' de ' + mil(cred) + '. Até o mês ' + c + ', ' + brl(antes) + ' por mês. Depois, ' + brl(depois) + ' por mês. Crédito para a compra: ' + brl(credito) + '.'; }, 500);
    primeira = false;
    if (atual >= 0) { const i = atual; atual = -1; passo(i); }
  }
  let largura = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== largura) { largura = innerWidth; fecharDef(); } if (!barras.length) return; if ((innerWidth < 600 ? 6 : 3) !== G) construir(false); else atualizar(); });

  // relógio do mês
  const R = 168, C = 200;
  let h = '<circle cx="200" cy="200" r="' + R + '" fill="none" stroke="rgba(30,74,61,.14)"/>';
  for (let d = 1; d <= 30; d++) {
    const a = d / 30 * Math.PI * 2 - Math.PI / 2, chave = d === 10 || d === 14, r1 = R - 10, r2 = R + (chave ? 14 : 6);
    h += '<line class="dia" id="d' + d + '" x1="' + (C + Math.cos(a) * r1) + '" y1="' + (C + Math.sin(a) * r1) + '" x2="' + (C + Math.cos(a) * r2) + '" y2="' + (C + Math.sin(a) * r2) + '" stroke="rgba(30,74,61,.3)" stroke-width="1.4" stroke-linecap="round"/>';
    if (chave) { const rt = R + 36; h += '<text x="' + (C + Math.cos(a) * rt) + '" y="' + (C + Math.sin(a) * rt + 5) + '" text-anchor="middle" class="rot" style="font:600 ' + (innerWidth < 980 ? 26 : 17) + 'px Montserrat Variable,sans-serif;fill:#75561F;transition:opacity .3s ease">dia ' + d + '</text>'; }
  }
  const CIRC = 2 * Math.PI * (R - 22);
  h += '<circle class="arco" id="arco" cx="200" cy="200" r="' + (R - 22) + '" fill="none" stroke="#CDA662" stroke-width="3" stroke-linecap="round" transform="rotate(-90 200 200)" stroke-dasharray="' + CIRC + '" stroke-dashoffset="' + CIRC + '"/>';
  $('disco').innerHTML = h;
  const passos = [...document.querySelectorAll('.passo')]; let atual = -1;
  function passo(i) {
    if (i === atual) return; atual = i;
    passos.forEach((p, k) => p.classList.toggle('hi-on', k === i));
    const p = passos[i], dia = Number(p.dataset.dia), cheio = dia === 0;
    const arco = $('arco'); arco.style.strokeDashoffset = cheio ? 0 : CIRC * (1 - dia / 30); arco.style.stroke = cheio ? 'rgba(205,166,98,.45)' : '#CDA662';
    for (let d = 1; d <= 30; d++) { const el = $('d' + d); el.style.stroke = !cheio && d <= dia ? '#1E4A3D' : 'rgba(30,74,61,.3)'; el.style.strokeWidth = !cheio && d === dia ? 3 : 1.4; }
    const centro = $('centro'), g = $('c-grande'), pq = $('c-peq');
    centro.classList.toggle('pousou', !!p.dataset.bem);
    const meuValor = p.dataset.plano === 'meia' && planoMes.meia;
    const prazo = p.dataset.prazo && planoMes.n;
    g.textContent = meuValor ? planoMes.meia : prazo ? planoMes.n + ' meses' : p.dataset.grande; g.style.display = g.textContent ? '' : 'none';
    pq.textContent = meuValor ? (planoMes.cheia ? 'dia 10, a parcela do seu plano' : 'dia 10, a ½ parcela do seu plano') : prazo ? (tipo === 'veiculo' ? 'o prazo do seu plano; os valores acompanham o preço do bem' : 'o prazo do seu plano, com reajuste uma vez por ano') : p.dataset.peq;
    $('progresso').textContent = (i + 1) + ' de ' + passos.length;
    document.querySelectorAll('#disco .rot').forEach((t) => t.style.opacity = cheio ? 0 : 1);
    if (!calmo) [g, pq].forEach((el) => { el.classList.remove('troca'); void el.offsetWidth; el.classList.add('troca'); });
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) passo(passos.indexOf(e.target)); }),
    { rootMargin: matchMedia('(max-width:980px)').matches ? '-60% 0px -30% 0px' : '-45% 0px -45% 0px' });
  passos.forEach((p) => io.observe(p));

  // WhatsApp fixo no celular depois do título
  const fixo = $('fixo'); let passouTitulo = false; const vis = new Set();
  const conferir = () => fixo.classList.toggle('hi-on', passouTitulo && vis.size === 0);
  new IntersectionObserver(([e]) => { passouTitulo = !e.isIntersecting && e.boundingClientRect.top < 0; conferir(); }).observe($('t1'));
  new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); conferir(); })
    .observe(document.querySelector('#plano .acao'));
  ['grafico'].forEach((id) => new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); conferir(); }).observe($(id)));
  new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); conferir(); }).observe(document.querySelector('.leituras'));
  document.querySelectorAll('#conduz .acao, #estrategia, #diagnostico').forEach((el) => new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); conferir(); }).observe(el));

  document.querySelectorAll('.vplay').forEach((bt) => bt.onclick = () => { const box = bt.parentElement, v = box.querySelector('video'), fig = box.parentElement; if (!fig.classList.contains('principal')) { fig.parentElement.querySelectorAll('.video').forEach((f) => f.classList.toggle('principal', f === fig)); document.querySelectorAll('.hi video').forEach((o) => { o.controls = false; o.parentElement.classList.remove('tocando'); }); requestAnimationFrame(() => box.scrollIntoView({ block: 'nearest' })); } v.controls = true; box.classList.add('tocando'); document.querySelectorAll('.hi video').forEach((o) => { if (o !== v) o.pause(); }); v.play(); v.focus(); });

  // Entradas por objetivo: já abrem o simulador no objetivo escolhido.
  // "Crédito para empresa" abre o Raio-X com o objetivo já respondido.
  document.querySelectorAll('.entradas [data-rx]').forEach((a) => a.addEventListener('click', () => window.dispatchEvent(new CustomEvent('raiox-objetivo', { detail: a.dataset.rx }))));
  document.querySelectorAll('.entradas [data-obj]').forEach((a) => a.addEventListener('click', () => {
    document.querySelector('[data-k="objetivos:' + a.dataset.obj + '"]')?.click(); foco = null;
  }));

  construir(true);
  setTimeout(() => { const i = atual < 0 ? 0 : atual; atual = -1; passo(i); }, 400);
}

// Cinco seções: abertura, método (com "todo mês"), simulação, autoridade e diagnóstico.
const em = (marca) => MARKUP.indexOf(marca);
const trecho = (de, ate) => MARKUP.slice(em(de), ate ? em(ate) : undefined);
const ANTES = MARKUP.slice(0, em('<section class="hi-topo"'))
  // Seção 02 (arquitetura aprovada): o método e "o que acontece todo mês".
  + trecho('<section class="mes"', '<section class="clientes"')
  + trecho('<section class="hi-topo"', '<section class="mes"')
  // Autoridade: imagem larga (referência Kanton One) antes das fontes oficiais.
  + trecho('<section class="confia"', '<section class="conduz"').replace('<div class="confia-grade">', '<div class="sala"><img src="/hi/autoridade-sala.webp" alt="" width="1672" height="941" loading="lazy"></div><div class="confia-grade">')
  + trecho('<section class="conduz"', '<div class="fixo"')
  + trecho('<section class="clientes"', '<section class="confia"');
const DEPOIS = trecho('<div class="fixo"');

export default function HomeInteligente({ meio }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || ref.current.dataset.pronto) return;
    ref.current.dataset.pronto = '1';
    iniciar();
  }, []);
  return (
    <div className="hi inicio5" ref={ref}>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ANTES }} />
      {meio}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: DEPOIS }} />
    </div>
  );
}
