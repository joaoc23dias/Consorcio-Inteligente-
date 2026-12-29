// Comportamento do Início: simulador e Régua dos Meses, "todo mês" pela rolagem, explicação dos termos,
// vídeos, atalho fixo e entradas por objetivo. Trabalha sobre o HTML dos componentes desta pasta,
// que não têm estado próprio e por isso não são redesenhados pelo React.
import { PRAZO_ALT, NOTA_PRAZO, TABELA_HS } from '../../content';

export default function iniciar() {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const mil = (v) => v >= 1000000 ? 'R$ ' + (v / 1000000).toLocaleString('pt-BR') + ' mi' : 'R$ ' + (v / 1000).toLocaleString('pt-BR') + ' mil';
  const waMsg = (t) => 'https://wa.me/5519998187567?text=' + encodeURIComponent(t);
  document.querySelectorAll('.hi .wa').forEach((a) => a.href = waMsg('Olá, João. Vim pelo seu site e quero agendar meu diagnóstico patrimonial.'));

  // Valores da tabela HS (app/lib/tabela.js): crédito, parcela integral, ½ parcela, prazo
  const linhas = (bem, ...creditos) => creditos.map((c) => TABELA_HS[bem].find((l) => l[0] === c));
  const ICO = {
    casa: '<svg viewBox="0 0 120 84" width="120" height="84" aria-hidden="true"><line x1="4" y1="80" x2="116" y2="80"/><polyline points="18,80 18,40 60,10 102,40 102,80"/><polyline points="10,46 60,8 110,46"/><rect x="50" y="52" width="20" height="28"/><rect x="26" y="48" width="16" height="14"/><rect x="78" y="48" width="16" height="14"/><polyline points="80,24 80,12 90,12 90,31"/></svg>',
    carro: '<svg viewBox="0 0 120 64" width="120" height="64" aria-hidden="true"><line x1="4" y1="60" x2="116" y2="60"/><path d="M10 46 V36 Q10 30 18 29 L34 27 L46 14 Q49 11 54 11 H80 Q86 11 90 15 L102 27 Q112 29 112 37 V46 Q112 48 110 48 H100"/><path d="M38 48 H82"/><path d="M20 48 H12 Q10 48 10 46"/><circle cx="29" cy="48" r="9"/><circle cx="91" cy="48" r="9"/><path d="M42 27 L52 16 H64 V27 Z"/><path d="M70 16 H80 Q84 16 86 19 L94 27 H70 Z"/></svg>',
    predio: '<svg viewBox="0 0 120 92" width="120" height="92" aria-hidden="true"><line x1="4" y1="88" x2="116" y2="88"/><rect x="18" y="20" width="40" height="68"/><rect x="64" y="40" width="38" height="48"/><line x1="38" y1="20" x2="38" y2="8"/><line x1="26" y1="32" x2="34" y2="32"/><line x1="42" y1="32" x2="50" y2="32"/><line x1="26" y1="44" x2="34" y2="44"/><line x1="42" y1="44" x2="50" y2="44"/><line x1="26" y1="56" x2="34" y2="56"/><line x1="42" y1="56" x2="50" y2="56"/><line x1="26" y1="68" x2="34" y2="68"/><line x1="42" y1="68" x2="50" y2="68"/><line x1="72" y1="52" x2="80" y2="52"/><line x1="86" y1="52" x2="94" y2="52"/><line x1="72" y1="64" x2="80" y2="64"/><line x1="86" y1="64" x2="94" y2="64"/><rect x="34" y="76" width="8" height="12"/><rect x="79" y="76" width="8" height="12"/></svg>'
  };
  const T = {
    imovel: { nome: 'Imóvel', botao: 'Comprar imóvel', bem: 'casa', linhas: linhas('imovel', 100000, 200000, 300000, 500000, 1000000) },
    veiculo: { nome: 'Veículo', botao: 'Trocar de veículo', bem: 'carro', linhas: linhas('veiculo', 50000, 100000, 200000, 300000, 500000) },
    investir: { nome: 'Patrimônio', botao: 'Formar patrimônio', bem: 'predio', renda: 1, linhas: linhas('imovel', 300000, 500000, 1000000, 1500000) }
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
