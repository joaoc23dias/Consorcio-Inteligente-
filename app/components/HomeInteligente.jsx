'use client';
import { useEffect, useRef } from 'react';
import './../home-inteligente.css';

// Home do Consórcio Inteligente: simulador com a tabela HS, "como funciona" pela rolagem,
// clientes, fontes oficiais e quem conduz. Portado do protótipo aprovado pelo João (dez/2026).
const MARKUP = "<section class=\"hi-topo\" id=\"plano\" aria-labelledby=\"t1\">\n  <div class=\"topo-grade\">\n    <div class=\"hi-esq\">\n      <h1 id=\"t1\" class=\"hi-h1\">O consórcio certo começa pelo seu objetivo, não pela parcela.</h1>\n      <p class=\"explica-cons\">No consórcio, um grupo de pessoas paga parcelas todo mês. Na <button type=\"button\" class=\"termo\" data-t=\"assembleia\">assembleia</button>, algumas <button type=\"button\" class=\"termo\" data-t=\"cota\">cotas</button> recebem a <button type=\"button\" class=\"termo\" data-t=\"carta\">carta de crédito</button> para comprar o bem, e isso se chama <button type=\"button\" class=\"termo\" data-t=\"contemplacao\">contemplação</button>.</p>\n      <div class=\"hi-prova\"><img src=\"/hi/joao-avatar.webp\" alt=\"\" width=\"64\" height=\"64\"><p><b class=\"hi-num\">+R$ 50 mi</b><span>em crédito contratado por João Dias, especialista em consórcio estratégico na Gaia Group, pela HS Consórcios (Grupo Herval).</span></p></div>\n      <div class=\"controles\">\n        <div role=\"group\" aria-labelledby=\"r-obj\">\n          <span class=\"rotulo\" id=\"r-obj\">O que você quer conquistar?</span>\n          <div class=\"grupo\" id=\"objetivos\"></div>\n        </div>\n        <div role=\"group\" aria-labelledby=\"r-val\">\n          <span class=\"rotulo\" id=\"r-val\">Valor da carta de crédito</span>\n          <div class=\"grupo\" id=\"valores\"></div>\n          <p class=\"previa hi-num\" id=\"previa\"></p>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"hi-plano\" aria-labelledby=\"t-plano\">\n      <h2 class=\"hi-plano-titulo hi-num\" id=\"t-plano\">Imóvel de R$ 300 mil</h2>\n      <p class=\"plano-sub\"><span id=\"v-sub\">Tabela HS, 200 meses</span></p>\n      <div class=\"cenarios\">\n        <div role=\"group\" aria-labelledby=\"r-pag\">\n          <span class=\"rotulo\" id=\"r-pag\">Como você quer pagar até a contemplação?</span>\n          <div class=\"seg\" id=\"pagamentos\"></div>\n        </div>\n        <div role=\"group\" aria-labelledby=\"r-cen\" style=\"margin-top:16px\">\n          <span class=\"rotulo\" id=\"r-cen\">Exemplo de contemplação (sem data garantida)</span>\n          <div class=\"seg\" id=\"cenarios\"></div>\n        </div>\n      </div>\n      <div class=\"grafico\" id=\"grafico\" aria-hidden=\"true\">\n        <svg id=\"svg\" preserveAspectRatio=\"none\"></svg>\n        <div class=\"ref\" id=\"ref\"></div>\n        <div class=\"hi-marca\" id=\"marca\"><span id=\"marca-txt\"></span></div>\n        <div class=\"bem hi-ico\" id=\"bem\"></div>\n      </div>\n      <div class=\"eixo\" id=\"eixo\" aria-hidden=\"true\"></div>\n      <p class=\"legenda hi-num\" aria-hidden=\"true\"><i></i><span id=\"ref-txt\"></span></p>\n      <div class=\"leituras\">\n        <div class=\"leitura hi-ouro\"><span>Até a contemplação</span><strong class=\"hi-num\" id=\"v-antes\">R$ 0</strong><em id=\"v-antes-n\">por mês, ½ parcela</em></div>\n        <div class=\"leitura\"><span>Depois da contemplação</span><strong class=\"hi-num\" id=\"v-depois\">R$ 0</strong><em id=\"v-depois-n\">por mês</em><em class=\"hi-num\" id=\"v-depois-c\"></em></div>\n        <div class=\"leitura credito\"><span>Crédito para a compra</span><strong class=\"hi-num\" id=\"v-credito\">R$ 0</strong><em id=\"v-credito-n\"></em></div>\n      </div>\n      <button type=\"button\" class=\"mais\" id=\"mais\" aria-expanded=\"false\" aria-controls=\"bloco-modo\">E a diferença da ½ parcela? <svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M3 6l5 5 5-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button>\n      <div id=\"bloco-modo\" role=\"group\" aria-labelledby=\"r-mod\" hidden>\n        <span class=\"rotulo\" id=\"r-mod\">Na contemplação, a diferença da ½ parcela é</span>\n        <div class=\"seg\" id=\"modos\"></div>\n      </div>\n      <div class=\"alerta\" id=\"alerta\" hidden></div>\n      <p class=\"patri\" id=\"patri\" hidden>Na estratégia patrimonial, o mesmo raciocínio vale para mais de uma carta, inclusive para vender uma carta contemplada. Isso é desenhado no diagnóstico, caso a caso. A venda depende de comprador e da aprovação da HS, sem garantia de preço.</p>\n      <p class=\"sr\" role=\"status\" id=\"resumo\"></p>\n      <div class=\"acao\">\n        <a class=\"bt bt-ouro\" id=\"cta\" href=\"https://wa.me/5519998187567?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20Vim%20pelo%20seu%20site%20e%20quero%20agendar%20meu%20diagn%C3%B3stico%20patrimonial.\" target=\"_blank\" rel=\"noopener\">Enviar meu plano pelo WhatsApp</a>\n        <p>No diagnóstico, presencial em Mococa e região ou por vídeo, eu refaço este plano com a sua renda e o seu lance. Não tem custo, e você leva os cenários por escrito para decidir com calma.</p>\n      </div>\n      <p class=\"custo\"><strong>Consórcio não tem juros.</strong> Os custos são a taxa de administração, o fundo de reserva e o seguro obrigatório depois da contemplação, todos escritos no contrato antes da assinatura.</p>\n      <p class=\"hi-nota\">Valores da tabela HS vigente, sem o reajuste anual, só para comparar. Os meses são exemplos: a contemplação acontece pela Loteria Federal ou por lance, sem data garantida. Consórcio pela HS Consórcios (Grupo Herval).<span id=\"nota-renda\" hidden> Renda e revenda do bem não são garantidas.</span></p>\n    </div>\n  </div>\n</section>\n\n<section class=\"mes\" id=\"mes\" aria-labelledby=\"t2\">\n  <div class=\"mes-cab\">\n    <h2 id=\"t2\" class=\"hi-h2\">O que acontece com a sua <button type=\"button\" class=\"termo\" data-t=\"cota\">cota</button> todo mês.</h2>\n    <p>Role a página e acompanhe, do vencimento até o crédito na mão.</p>\n  </div>\n  <div class=\"mes-grade\">\n    <ol class=\"passos\" id=\"passos\">\n      <li class=\"passo\" data-dia=\"10\" data-grande=\"Dia 10\" data-peq=\"Vencimento da parcela\" data-plano=\"meia\"><h3>Dia 10, você paga a parcela do mês.</h3><p>O vencimento é sempre no dia 10. Você escolhe entre a parcela cheia e a ½ parcela até a contemplação, que deixa mais dinheiro no seu caixa agora.</p></li>\n      <li class=\"passo\" data-dia=\"14\" data-grande=\"Dia 14\" data-peq=\"Assembleia do grupo\"><h3>Dia 14, a assembleia contempla cotas.</h3><p>Pelo resultado da Loteria Federal ou por <button type=\"button\" class=\"termo\" data-t=\"lance\">lance</button>. Parte do lance pode sair da própria carta, o que reduz o crédito que você recebe. Você acompanha assembleias e lances em tempo real pelo aplicativo da HS. Ninguém pode garantir data de contemplação, nem eu.</p></li>\n      <li class=\"passo\" data-dia=\"0\" data-grande=\"\" data-peq=\"Análise e crédito liberado\" data-bem=\"1\"><h3>Depois da contemplação, a HS analisa e libera o crédito.</h3><p>A HS confere o cadastro e a renda (pelo menos 3 vezes a parcela) e o bem fica como garantia. Aprovado, o crédito vai para a compra do imóvel ou do veículo.</p></li>\n      <li class=\"passo\" data-dia=\"0\" data-grande=\"\" data-prazo=\"1\" data-peq=\"reajuste do crédito e da parcela uma vez por ano\"><h3>Até o fim do plano, tudo segue previsto por escrito.</h3><p>A diferença da ½ parcela é diluída nas parcelas restantes ou abatida do crédito, e crédito e parcela são reajustados uma vez por ano. Você vê tudo isso no papel antes de assinar.</p></li>\n    </ol>\n    <div class=\"palco\" aria-hidden=\"true\">\n      <div class=\"disco\">\n        <svg viewBox=\"0 0 400 400\" id=\"disco\"></svg>\n        <div class=\"centro\" id=\"centro\"><div class=\"hi-ico\" id=\"c-bem\"></div><span class=\"grande\" id=\"c-grande\">Dia 10</span><span class=\"peq\" id=\"c-peq\">Vencimento da parcela</span></div>\n        <p class=\"progresso\" id=\"progresso\">1 de 4</p>\n      </div>\n    </div>\n  </div>\n</section>\n\n<section class=\"clientes\" id=\"clientes\" aria-labelledby=\"t3\">\n  <div class=\"clientes-grade\">\n    <div>\n      <h2 id=\"t3\" class=\"hi-h2\">Clientes contam como usaram o consórcio.</h2>\n      <p class=\"clientes-lead\">Paulo conta como saiu de uma carta para 15, outro cliente vendeu a carta depois da contemplação e o Luiz explica por que escolheu o consórcio.</p>\n    </div>\n    <div>\n      <div class=\"videos\">\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-paulo-investidor.mp4\" poster=\"/casos/caso-paulo-investidor.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento de Paulo, investidor\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir ao depoimento do Paulo, 37 segundos\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span class=\"dur\">0:37</span><span class=\"vtit\" aria-hidden=\"true\">Paulo começou com uma carta para entender. Hoje tem 15.</span></button></div><figcaption class=\"sr\"><b>Paulo começou com uma carta para entender. Hoje tem 15.</b></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-carta-vendida.mp4\" poster=\"/casos/caso-carta-vendida.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento de cliente que vendeu a carta\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir ao depoimento do cliente, 54 segundos\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span class=\"dur\">0:54</span><span class=\"vtit\" aria-hidden=\"true\">Um cliente fez a carta de imóvel e vendeu depois da contemplação.</span></button></div><figcaption class=\"sr\"><b>Um cliente fez a carta de imóvel e vendeu depois da contemplação.</b></figcaption></figure>\n        <figure class=\"video\"><div class=\"vbox\"><video src=\"/casos/caso-luiz-moretti.mp4\" poster=\"/casos/caso-luiz-moretti.jpg\" playsinline preload=\"none\" aria-label=\"Depoimento de Luiz Augusto Moretti\"></video><button type=\"button\" class=\"vplay\" aria-label=\"Assistir ao depoimento do Luiz, 32 segundos\"><span class=\"circ\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4l14 8-14 8z\"/></svg></span><span class=\"dur\">0:32</span><span class=\"vtit\" aria-hidden=\"true\">Luiz Augusto Moretti, engenheiro em Santo André, escolheu o consórcio pela segurança.</span></button></div><figcaption class=\"sr\"><b>Luiz Augusto Moretti, engenheiro em Santo André, escolheu o consórcio pela segurança.</b></figcaption></figure>\n      </div>\n      <p class=\"aviso\">Depoimentos reais, publicados com autorização. São resultados individuais: contemplação no primeiro mês é exceção, e o ganho de um cliente não garante rentabilidade para você. A HS contempla pela Loteria Federal ou por lance, sem data garantida, e a venda da carta depende de comprador e da aprovação da administradora.</p>\n    </div>\n  </div>\n</section>\n\n<section class=\"confia\" id=\"confia\" aria-labelledby=\"t5\">\n  <div class=\"confia-grade\">\n    <div>\n      <h2 id=\"t5\" class=\"hi-h2\">Antes de decidir, confira por conta própria.</h2>\n      <p class=\"confia-lead\">Consórcio é dinheiro de anos. Aqui estão as fontes oficiais para você checar quem administra o seu grupo.</p>\n    </div>\n    <div>\n      <ul class=\"fontes\">\n        <li><b>Autorizada pelo Banco Central</b><a href=\"https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&amp;$filter=startswith(CNPJ,'73516106')\" target=\"_blank\" rel=\"noopener\">Ver no Banco Central</a><p>A HS Administradora de Consórcios S.A. (CNPJ 73.516.106) está na relação oficial de administradoras em funcionamento do Banco Central.</p></li>\n        <li><b>Reputação \"Ótimo\" no Reclame Aqui</b><a href=\"https://www.reclameaqui.com.br/empresa/hs-consorcios/\" target=\"_blank\" rel=\"noopener\">Ver no Reclame Aqui</a><p>Nota média de 8,8 de 10 no primeiro semestre de 2026.</p></li>\n        <li><b>Administradora do Grupo Herval desde 1993</b><a href=\"https://www.hsconsorcios.com.br\" target=\"_blank\" rel=\"noopener\">Site da HS</a><p>Eu atendo pela Gaia Group, representante exclusiva da HS.</p></li>\n        <li><b>Três escritórios na região</b><a href=\"https://www.gaiagroup.com.br/\" target=\"_blank\" rel=\"noopener\">Site da Gaia</a><p>A Gaia Group atende presencialmente em Mococa, Ribeirão Preto e São José do Rio Pardo.</p></li>\n      </ul>\n      <div class=\"faq\">\n        <details><summary>O meu dinheiro fica com a administradora?</summary><p>Fica sob a gestão da HS, mas separado. Pela Lei 11.795/2008, cada grupo tem patrimônio próprio, que não se mistura com o de outros grupos nem com o da administradora.</p></details>\n        <details><summary>E se eu precisar parar de pagar?</summary><p>Você pode sair do grupo. Pela Lei 11.795/2008, a cota cancelada continua participando dos sorteios das assembleias, e você recebe o valor pago quando ela for sorteada, com os descontos previstos no regulamento. Essas regras ficam por escrito antes da assinatura.</p></details>\n        <details><summary>Consórcio tem juros?</summary><p>Não. Os custos são a taxa de administração, o fundo de reserva e o seguro obrigatório depois da contemplação, todos escritos no contrato. Crédito e parcela são reajustados uma vez por ano.</p></details>\n      </div>\n    </div>\n  </div>\n<div class=\"confia-selos\"><div class=\"selos selos-escuro selos-confia\"><p class=\"selos-t\">Gaia Group, representante exclusiva da HS Consórcios</p><ul><li><a href=\"https://www.hsconsorcios.com.br\" target=\"_blank\" rel=\"noopener\"><img src=\"/selos/hs-escuro.png\" alt=\"HS Consórcios, uma empresa do Grupo Herval\" width=\"666\" height=\"178\" class=\"selo-hs\" loading=\"lazy\"></a></li><li><img src=\"/selos/abac-escuro.png\" alt=\"ABAC, Associação Brasileira de Administradoras de Consórcios\" width=\"234\" height=\"231\" class=\"selo-abac\" loading=\"lazy\"></li><li><a href=\"https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&amp;$filter=startswith(CNPJ,'73516106')\" target=\"_blank\" rel=\"noopener\"><img src=\"/selos/bc-escuro.png\" alt=\"Banco Central do Brasil: consultar a autorização da HS\" width=\"215\" height=\"187\" class=\"selo-bc\" loading=\"lazy\"></a></li><li><a href=\"https://www.reclameaqui.com.br/empresa/hs-consorcios/\" target=\"_blank\" rel=\"noopener\"><img src=\"/selos/ra-escuro.png\" alt=\"Empresa verificada no Reclame Aqui\" width=\"802\" height=\"246\" class=\"selo-ra\" loading=\"lazy\"></a></li></ul></div></div></section>\n\n<section class=\"conduz\" id=\"conduz\" aria-labelledby=\"t4\">\n  <div class=\"conduz-grade\">\n    <div class=\"retrato\"><img src=\"/hi/joao-retrato-v2.webp\" alt=\"João Dias, especialista em consórcio estratégico\" width=\"1040\" height=\"1300\" loading=\"lazy\"></div>\n    <div>\n      <h2 id=\"t4\" class=\"citacao\">Eu começo pelo que você quer conquistar. A parcela vem depois.</h2>\n      <p class=\"bio\">Sou João Dias, especialista em consórcio estratégico na Gaia Group, representante exclusiva da HS Consórcios. Atendo clientes de Mococa e região que querem casa própria, veículo, crédito para a empresa ou formar patrimônio, sempre começando pelo objetivo.</p>\n      <div class=\"acao\">\n        <a class=\"bt bt-ouro\" href=\"#diagnostico\">Agendar meu diagnóstico</a>\n        <p>Presencial em Mococa e região ou por vídeo, se você for de outra cidade.</p>\n      </div>\n    </div>\n  </div>\n</section>\n<div class=\"fixo\" id=\"fixo\"><a class=\"bt bt-ouro\" id=\"fixo-a\" href=\"https://wa.me/5519998187567?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20Vim%20pelo%20seu%20site%20e%20quero%20agendar%20meu%20diagn%C3%B3stico%20patrimonial.\" target=\"_blank\" rel=\"noopener\">Enviar meu plano pelo WhatsApp</a></div><div class=\"def\" id=\"def\" aria-live=\"polite\"></div>";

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
    veiculo: { nome: 'Veículo', botao: 'Trocar de veículo', bem: 'carro', linhas: [[50000, 580.00, 290.00, 100], [100000, 1160.00, 580.00, 120], [200000, 1933.20, 966.60, 120], [300000, 2899.80, 1449.90, 120], [500000, 4142.50, 2071.50, 140]] },
    investir: { nome: 'Patrimônio', botao: 'Formar patrimônio', bem: 'predio', renda: 1, linhas: [[300000, 1845.00, 922.50, 200], [500000, 2795.00, 1397.50, 220], [1000000, 5590.90, 2795.00, 220], [1500000, 8386.00, 4193.00, 220]] }
  };
  // meses múltiplos de 12: o marcador cai sempre na borda de uma barra
  const CEN = [['cedo', 'Cedo', () => 12], ['meio', 'No meio', (n) => Math.round(n / 24) * 12], ['tarde', 'E se demorar?', (n) => n - 24]];
  const MOD = [['diluir', 'Diluída nas parcelas'], ['abater', 'Abatida do crédito']];
  let tipo = 'imovel', faixa = 2, cen = 'meio', modo = 'diluir', pag = 'meia', primeira = true, planoMes = { meia: '', n: 0 }, foco = null;
  const PAG = [['meia', '½ parcela', 'até a contemplação'], ['cheia', 'Parcela cheia', 'do começo ao fim']];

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
    const r = t.getBoundingClientRect(), w = Math.min(280, innerWidth - 24);
    def.style.left = Math.max(12, Math.min(r.left + scrollX, innerWidth - w - 12)) + 'px';
    def.classList.add('hi-on'); const dh = def.offsetHeight;
    def.style.top = (r.top > dh + 90 ? r.top + scrollY - dh - 10 : r.bottom + scrollY + 10) + 'px';
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharDef(); });
  document.querySelectorAll('.termo').forEach((t) => t.setAttribute('aria-expanded', 'false'));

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
    const n = T[tipo].linhas[faixa][3];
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
    const n = T[tipo].linhas[faixa][3]; G = innerWidth < 600 ? 6 : 3; const nTri = Math.ceil(n / G);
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

  const correr = (el, alvo) => {
    const de = Number(el.dataset.v || 0); el.dataset.v = alvo;
    if (calmo || primeira) { el.textContent = brl(alvo); return; }
    const t0 = performance.now(), D = 420;
    const f = (t) => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = brl(de + (alvo - de) * e); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  let tResumo;
  function atualizar() {
    const [cred, inteira, meia, n] = T[tipo].linhas[faixa];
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
      b.style.fill = fim <= c ? '#CDA662' : 'rgba(233,226,210,.62)';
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
    $('v-sub').textContent = 'Tabela HS, ' + n + ' meses, ' + (cheia ? 'parcela cheia' : '½ parcela até a contemplação');
    correr($('v-antes'), antes); $('v-antes-n').textContent = cheia ? 'por mês, parcela cheia' : 'por mês, ½ parcela'; correr($('v-depois'), depois); correr($('v-credito'), credito);
    $('v-depois-n').textContent = cheia ? 'por mês, a mesma parcela' : modo === 'diluir' ? 'por mês, nos ' + (n - c) + ' meses restantes' : 'por mês, parcela cheia';
    $('v-depois-c').textContent = cheia ? '' : modo === 'diluir' ? brl(inteira) + ' + ' + brl(dif / (n - c)) + ' da diferença' : '';
    $('previa').innerHTML = (cheia ? 'Parcela cheia <strong>' + brl(inteira) + '</strong> por mês' : '½ parcela <strong>' + brl(meia) + '</strong> por mês até a contemplação');
    $('mais').hidden = cheia; if (cheia) $('bloco-modo').hidden = true;
    $('patri').hidden = !T[tipo].renda;
    const susto = depois > inteira * 2 || credito < cred * .75;
    const al = $('alerta'); al.hidden = cheia || !(cen === 'tarde' || susto);
    if (!al.hidden) {
      al.innerHTML = 'Se a contemplação demorar, a diferença acumulada pesa mais no fim. Há duas saídas: pagar a parcela cheia desde o início, que fica em ' + brl(inteira) + ' o plano inteiro, ou planejar o lance no diagnóstico. Sem promessa de data.<br><button type="button" id="ver-cheia">Ver com parcela cheia</button>';
      $('ver-cheia').onclick = () => { pag = 'cheia'; foco = 'pagamentos:cheia'; controles(); atualizar(); };
    }
    $('nota-renda').hidden = !T[tipo].renda;
    $('fixo-a').href = $('cta').href;
    planoMes = { meia: brl(antes), cheia: cheia, n: n };
    $('v-credito-n').textContent = (cheia || modo === 'diluir') ? 'carta inteira' : 'carta menos a diferença de ' + brl(dif);
    $('cta').href = waMsg(T[tipo].renda ? 'Olá, João. Quero montar uma estratégia de patrimônio com consórcio, começando por uma carta de ' + mil(cred) + ' (' + (cheia ? 'parcela cheia' : '½ parcela') + ' de ' + brl(antes) + '). Quero levar para o meu diagnóstico patrimonial.' : 'Olá, João. Montei no site um plano de ' + T[tipo].nome.toLowerCase() + ' com carta de ' + mil(cred) + ' (' + (cheia ? 'parcela cheia' : '½ parcela') + ' de ' + brl(antes) + ', ' + n + ' meses). Quero levar para o meu diagnóstico patrimonial.');
    $('fixo-a').href = $('cta').href;
    clearTimeout(tResumo);
    tResumo = setTimeout(() => { $('resumo').textContent = T[tipo].nome + ' de ' + mil(cred) + '. Até o mês ' + c + ', ' + brl(antes) + ' por mês. Depois, ' + brl(depois) + ' por mês. Crédito para a compra: ' + brl(credito) + '.'; }, 500);
    primeira = false;
    if (atual >= 0) { const i = atual; atual = -1; passo(i); }
  }
  addEventListener('resize', () => { if (!barras.length) return; if ((innerWidth < 600 ? 6 : 3) !== G) construir(false); else atualizar(); });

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
    pq.textContent = meuValor ? (planoMes.cheia ? 'dia 10, a parcela do seu plano' : 'dia 10, a ½ parcela do seu plano') : prazo ? 'o prazo do seu plano, com reajuste uma vez por ano' : p.dataset.peq;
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
  document.querySelectorAll('#conduz .acao, #mes, #estrategia, #diagnostico, #clientes .aviso').forEach((el) => new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); conferir(); }).observe(el));

  document.querySelectorAll('.vplay').forEach((bt) => bt.onclick = () => { const box = bt.parentElement, v = box.querySelector('video'); document.querySelectorAll('.hi video').forEach((o) => { if (o !== v) o.pause(); }); v.controls = true; box.classList.add('tocando'); v.onended = () => { box.classList.remove('tocando'); v.controls = false; bt.focus(); }; v.play(); v.focus(); });

  construir(true);
  setTimeout(() => { const i = atual < 0 ? 0 : atual; atual = -1; passo(i); }, 400);
}

export default function HomeInteligente() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || ref.current.dataset.pronto) return;
    ref.current.dataset.pronto = '1';
    iniciar();
  }, []);
  return <div className="hi" ref={ref} dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
