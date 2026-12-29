// Jornadas no navegador. Nenhum lead real é criado: /api/lead é interceptado no próprio navegador.
// Uso: npm run build && npm run test:fluxos  (BASE=http://... para testar um servidor já no ar)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const PORTA = 3199;
const BASE = process.env.BASE || `http://localhost:${PORTA}`;
let servidor, navegador;

before(async () => {
  if (!process.env.BASE) {
    servidor = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORTA)], { stdio: 'ignore' });
    for (let i = 0; i < 60; i++) {
      try { if ((await fetch(BASE)).ok) break; } catch { /* ainda subindo */ }
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  navegador = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
});
after(async () => { await navegador?.close(); servidor?.kill(); });

// Abre a página com o envio de lead controlado. `resposta` decide o que o "servidor" devolve.
async function abre(caminho, { largura = 390, resposta = { status: 200, ok: true } } = {}) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: 844 }, reducedMotion: 'reduce' });
  const pagina = await contexto.newPage();
  const leads = [], erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  await contexto.route('**/api/lead', (rota) => {
    leads.push(rota.request().postDataJSON());
    rota.fulfill({ status: resposta.status, contentType: 'application/json', body: JSON.stringify({ ok: resposta.ok }) });
  });
  // A verificação anti-robô (BotID) só existe na Vercel: aqui o desafio dela é simulado.
  await contexto.route('**/149e9513-*/**', (rota) => rota.fulfill({ status: 200, contentType: 'application/javascript', body: "window.V_C && window.V_C.push('teste')" }));
  // WhatsApp não abre de verdade.
  await contexto.addInitScript(() => { window.open = () => null; });
  await contexto.route(/wa\.me|whatsapp\.com/, (rota) => rota.fulfill({ status: 200, body: 'ok' }));
  await pagina.goto(BASE + caminho, { waitUntil: 'networkidle' });
  return { pagina, leads, erros, fecha: () => contexto.close() };
}
const texto = (p, seletor) => p.locator(seletor).first().innerText();
const preenche = async (p) => {
  await p.fill('#ag-nome', '[TESTE QA] Visitante');
  await p.fill('#ag-whatsapp', '(19) 99818-7560');
  await p.fill('#ag-cidade', 'Mococa');
  await p.check('#diagnostico input[name="ok"]');
};
const enviar = (p) => p.click('.ag-enviar');
// Raio-X ao vivo: escolhe o crédito no controle (posição na tabela) e marca uma opção de cada grupo.
const credito = (p, pos) => p.locator('#rxh-credito').fill(String(pos));
const marca = (p, grupo, i = 0) => p.locator(`label:has(input[name="rxh-${grupo}"])`).nth(i).click();
const raiox = async (p, { pos = 3, resposta = 0 } = {}) => {
  await credito(p, pos);
  for (const g of ['tempo', 'rec', 'pri']) await marca(p, g, resposta);
};

test('todas as páginas abrem sem erro, com um h1 e sem rolagem lateral', async () => {
  for (const largura of [320, 390, 768, 1366]) {
    for (const caminho of ['/', '/simulador', '/cartas-contempladas', '/duvidas', '/sobre', '/privacidade', '/raio-x']) {
      const { pagina, erros, fecha } = await abre(caminho, { largura });
      const medida = await pagina.evaluate(() => ({ h1: document.querySelectorAll('h1').length, sobra: document.documentElement.scrollWidth - innerWidth }));
      assert.deepEqual(erros, [], `${caminho} ${largura}`);
      assert.equal(medida.h1, 1, `h1 em ${caminho} ${largura}`);
      assert.ok(medida.sobra <= 0, `rolagem lateral em ${caminho} ${largura}: ${medida.sobra}px`);
      await fecha();
    }
  }
});

test('endereço que não existe responde 404', async () => {
  assert.equal((await fetch(`${BASE}/nao-existe`)).status, 404);
});

test('links internos apontam para páginas e âncoras que existem', async () => {
  const vistos = new Map();
  for (const caminho of ['/', '/simulador', '/cartas-contempladas', '/duvidas', '/sobre', '/privacidade']) {
    const { pagina, fecha } = await abre(caminho, { largura: 1366 });
    for (const href of await pagina.$$eval('a[href]', (a) => a.map((x) => x.href))) {
      const u = new URL(href);
      if (u.origin === new URL(BASE).origin && !u.pathname.startsWith('/casos/') && !vistos.has(u.pathname + u.hash)) vistos.set(u.pathname + u.hash, caminho);
    }
    await fecha();
  }
  for (const [destino, origem] of vistos) {
    const [caminho, ancora] = destino.split('#');
    const { pagina, fecha } = await abre(caminho);
    assert.equal(await pagina.locator('text=Página não encontrada').count(), 0, `${destino} (de ${origem})`);
    if (ancora && !ancora.includes('=')) assert.equal(await pagina.locator(`[id="${ancora}"]`).count(), 1, `âncora ${destino} (de ${origem})`);
    await fecha();
  }
});

test('menu do celular abre e fecha com Esc', async () => {
  const { pagina, fecha } = await abre('/');
  const botao = pagina.locator('header button').last();
  await botao.click();
  assert.equal(await botao.getAttribute('aria-expanded'), 'true');
  await pagina.keyboard.press('Escape');
  assert.equal(await botao.getAttribute('aria-expanded'), 'false');
  await fecha();
});

test('formulário vazio mostra os três erros e não envia', async () => {
  const { pagina, leads, fecha } = await abre('/');
  await enviar(pagina);
  assert.equal(await pagina.locator('#diagnostico .ag-erro').count(), 3);
  assert.equal(leads.length, 0);
  await fecha();
});

test('agendamento: sucesso', async () => {
  const { pagina, leads, erros, fecha } = await abre('/');
  await preenche(pagina);
  await enviar(pagina);
  await pagina.locator('.ag-feito').waitFor();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].origem, 'agendamento');
  assert.equal(leads[0].consentimento, true);
  assert.deepEqual(erros, []);
  await fecha();
});

test('agendamento: falha mostra o caminho pelo WhatsApp e permite tentar de novo', async () => {
  const resposta = { status: 502, ok: false };
  const { pagina, leads, fecha } = await abre('/', { resposta });
  await preenche(pagina);
  await enviar(pagina);
  await pagina.locator('.ag-falhou').waitFor();
  assert.match(await pagina.locator('.ag-falhou a').getAttribute('href'), /^https:\/\/wa\.me\/5519998187567\?text=/);
  resposta.status = 200; resposta.ok = true;
  await pagina.click('.ag-falhou button');
  await pagina.locator('.ag-feito').waitFor();
  assert.equal(leads.length, 2);
  await fecha();
});

test('Início: as entradas por objetivo ajustam o simulador e o plano vai para o formulário', async () => {
  const { pagina, leads, fecha } = await abre('/');
  for (const [objetivo, nome] of [['imovel', 'Imóvel'], ['veiculo', 'Veículo'], ['investir', 'Patrimônio']]) {
    await pagina.click(`.entradas [data-obj="${objetivo}"]`);
    await pagina.waitForFunction((n) => document.querySelector('#t-plano').textContent.startsWith(n), nome, { timeout: 5000 });
  }
  await pagina.click('.entradas [data-obj="imovel"]');
  await pagina.click('#valores >> text=R$ 500 mil');
  await pagina.waitForFunction(() => document.querySelector('#t-plano').textContent === 'Imóvel de R$ 500 mil', null, { timeout: 5000 });
  assert.match(await texto(pagina, '#v-antes'), /1\.397,50/);
  await pagina.click('#cta');
  assert.match(await texto(pagina, '.ag-plano'), /carta de R\$ 500 mil/);
  await preenche(pagina);
  await enviar(pagina);
  await pagina.locator('.ag-feito').waitFor();
  assert.match(leads[0].respostas['Simulação'], /carta de R\$ 500 mil.*1\.397,50/);
  await fecha();
});

test('Simulador: leva a carta escolhida para o diagnóstico e registra contato', async () => {
  const { pagina, leads, fecha } = await abre('/simulador');
  assert.match(await texto(pagina, '.pi-painel'), /R\$\s400\.000/);
  await pagina.click('.rr summary');
  await pagina.fill('.rr input[name="nome"]', '[TESTE QA]');
  await pagina.fill('.rr input[name="whatsapp"]', '(19) 99818-7560');
  await pagina.check('.rr input[name="ok"]');
  await pagina.click('.rr button[type="submit"]');
  await pagina.locator('.rr >> text=Pedido registrado').waitFor();
  assert.equal(leads[0].origem, 'simulador');
  await pagina.click('.pi-painel .ci-acoes a.bt');
  await pagina.locator('.ag-plano').waitFor();
  assert.match(await texto(pagina, '.ag-plano'), /R\$\s400\.000/);
  await fecha();
});

test('Raio-X: os seis objetivos chegam a um resultado', async () => {
  for (let objetivo = 0; objetivo < 6; objetivo++) {
    const { pagina, erros, fecha } = await abre('/');
    await marca(pagina, 'obj', objetivo);
    await raiox(pagina, { resposta: 1 });
    await pagina.locator('.rxh-res').waitFor();
    assert.match(await texto(pagina, '.rxh-painel'), /R\$/);
    assert.deepEqual(erros, []);
    await fecha();
  }
});

test('Raio-X: antes de mexer no crédito é só exemplo e nada vai para o formulário', async () => {
  const { pagina, fecha } = await abre('/');
  assert.match(await texto(pagina, '.rxh-cred'), /Exemplo/);
  for (const g of ['tempo', 'rec', 'pri']) await marca(pagina, g);
  assert.equal(await pagina.locator('.rxh-res').count(), 0);
  assert.equal(await pagina.locator('.rxh [data-plano]').count(), 0);
  await fecha();
});

test('Raio-X: o resultado vai junto para o formulário', async () => {
  const { pagina, leads, fecha } = await abre('/');
  await raiox(pagina);
  assert.match(await texto(pagina, '.rxh-leituras'), /Com ½ parcela[\s\S]*Renda mínima/);
  await pagina.click('.rxh-res >> text=Levar esta conta para o diagnóstico');
  assert.match(await texto(pagina, '.ag-plano'), /Raio-X: imóvel para morar/);
  // Barra do navegador recolhendo no celular não pode trocar a conta levada.
  await pagina.setViewportSize({ width: 390, height: 700 });
  await pagina.waitForTimeout(500);
  assert.match(await texto(pagina, '.ag-plano'), /Raio-X/);
  await preenche(pagina);
  await enviar(pagina);
  await pagina.locator('.ag-feito').waitFor();
  assert.match(leads[0].respostas['Simulação'], /Raio-X/);
  await fecha();
});

test('Início no celular: há agendar ou WhatsApp ao longo da página', async () => {
  const { pagina, fecha } = await abre('/');
  const altura = await pagina.evaluate(() => document.body.scrollHeight);
  const vazios = [];
  for (let y = 0; y < altura - 844; y += 400) {
    await pagina.evaluate((v) => scrollTo(0, v), y);
    await pagina.waitForTimeout(250);
    const n = await pagina.evaluate(() => [...document.querySelectorAll('a,button')].filter((e) => {
      if (!/agendar|diagn|whats|wa\.me|escolher hor|enviar|pedido/i.test((e.textContent || '') + (e.href || ''))) return false;
      const r = e.getBoundingClientRect();
      return r.width > 2 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(e).visibility !== 'hidden';
    }).length);
    if (!n) vazios.push(y);
  }
  assert.deepEqual(vazios, []);
  await fecha();
});

test('Raio-X: o controle só passa por créditos da tabela, e o segundo prazo aparece onde existe', async () => {
  const { pagina, fecha } = await abre('/');
  const ultimo = Number(await pagina.getAttribute('#rxh-credito', 'max'));
  await credito(pagina, 0);
  assert.match(await texto(pagina, '.rxh-grande'), /^R\$\s100\.000$/);
  assert.equal(await pagina.locator('input[name="rxh-prazo"]').count(), 0);
  await credito(pagina, ultimo);
  assert.match(await texto(pagina, '.rxh-grande'), /^R\$\s1\.500\.000$/);
  await marca(pagina, 'prazo', 1);
  await marca(pagina, 'modo', 1);
  assert.match(await texto(pagina, '.rxh-leituras'), /R\$\s7\.749,00[\s\S]*240 meses/);
  assert.equal(await pagina.locator('.rxh-regua rect').count(), 240);
  await fecha();
});

test('Raio-X: a Régua recalcula a parcela depois do mês de exemplo', async () => {
  const { pagina, fecha } = await abre('/');
  await credito(pagina, 0); // carta de 100 mil: 683,20 cheia e 341,50 a meia, 180 meses
  await pagina.locator('.rxh-mes input').fill('36');
  // diluída: 683,20 + 341,70 x 36 / 144 = 768,63
  assert.match(await texto(pagina, '.rxh-conta'), /341,50[\s\S]*768,6[23]/);
  await marca(pagina, 'apos', 1);
  // abatida: 100.000 - 341,70 x 36 = 87.699
  assert.match(await texto(pagina, '.rxh-conta'), /683,20[\s\S]*87\.699/);
  await fecha();
});
