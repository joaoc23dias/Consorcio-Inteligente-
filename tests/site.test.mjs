import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { TABELA_HS, IMOVEL, VEICULO } from '../app/lib/tabela.js';
import { whatsValido } from '../app/components/conversao/lead.js';
import { POST } from '../app/api/lead/route.js';

process.env.LEAD_WEBHOOK_URL = 'https://destino.teste/exec';
let recebido = null;
let resposta = () => new Response('ok');
globalThis.fetch = async (url, op) => { recebido = JSON.parse(op.body); return resposta(); };

let n = 0;
const envia = (extra = {}, origem = 'https://site.teste') => POST(new Request('https://site.teste/api/lead', {
  method: 'POST',
  headers: { origin: origem, host: 'site.teste', 'x-forwarded-for': `10.0.0.${++n}` },
  body: JSON.stringify({ nome: 'Teste', whatsapp: `199990000${String(n).padStart(2, '0')}`, consentimento: true, ...extra }),
}));

test('entrega válida', async () => assert.equal((await envia()).status, 200));
test('origem de fora é recusada', async () => assert.equal((await envia({}, 'https://outro.teste')).status, 403));
test('sem autorização não registra', async () => assert.equal((await envia({ consentimento: false })).status, 422));
test('campo antirrobô preenchido é descartado', async () => { recebido = null; await envia({ isca: 'x' }); assert.equal(recebido, null); });
test('fórmula entra como texto', async () => { await envia({ nome: '=1+1' }); assert.equal(recebido.nome, "'=1+1"); });
test('página de erro do destino não conta como entrega', async () => {
  resposta = () => new Response('<html>erro</html>', { headers: { 'content-type': 'text/html' } });
  assert.equal((await envia()).status, 502);
  resposta = () => new Response('ok');
});
test('link no nome é recusado', async () => assert.equal((await envia({ nome: 'site.com.br' })).status, 422));
test('link no campo de e-mail não chega ao destino', async () => {
  for (const email of ['https://golpe.example/pix', 'www.golpe.com@x.com']) {
    recebido = null;
    await envia({ email, whatsapp: '19998187561' });
    assert.equal(recebido.email, '', email);
  }
});
test('WhatsApp', () => { assert.ok(whatsValido('(19) 99818-7567')); assert.ok(!whatsValido('(19) 99999-9999')); });

// A tabela HS é escrita num único arquivo (app/lib/tabela.js).
test('tabela HS: todo crédito do simulador existe e os valores são coerentes', () => {
  for (const l of [...TABELA_HS.imovel, ...TABELA_HS.veiculo]) assert.ok(l, 'crédito sem linha na tabela');
  for (const [credito, integral, metade, prazo] of [...IMOVEL, ...VEICULO]) {
    assert.ok(Math.abs(integral / 2 - metade) <= 1.01, `½ parcela diverge em ${credito}`);
    assert.ok(prazo >= 100 && prazo <= 240, `prazo fora da faixa em ${credito}`);
  }
});

test('nenhum outro arquivo escreve linhas da tabela HS', () => {
  const soltas = readdirSync('app', { recursive: true })
    .filter((f) => /\.(js|jsx)$/.test(f) && f !== 'lib/tabela.js')
    .filter((f) => /\[\s*\d{5,7},\s*[\d.]+,\s*[\d.]+,\s*\d{2,3}\s*\]/.test(readFileSync(`app/${f}`, 'utf8')));
  assert.deepEqual(soltas, []);
});
