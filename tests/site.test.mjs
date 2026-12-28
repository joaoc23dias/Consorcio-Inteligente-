import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TABELA_HS } from '../app/content.js';
import { whatsValido } from '../app/components/lead.js';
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
test('WhatsApp', () => { assert.ok(whatsValido('(19) 99818-7567')); assert.ok(!whatsValido('(19) 99999-9999')); });

// As tabelas repetidas na início e no Raio-X têm de bater com a tabela oficial.
for (const arquivo of ['app/components/HomeInteligente.jsx', 'app/raiox.js']) {
  test(`tabela HS igual em ${arquivo}`, () => {
    const oficiais = [...TABELA_HS.imovel, ...TABELA_HS.veiculo].map((l) => l.join('|'));
    const codigo = readFileSync(arquivo, 'utf8').split('\n').filter((l) => !l.startsWith('const MARKUP')).join('\n');
    const linhas = [...codigo.matchAll(/\[\s*(\d{5,7}),\s*([\d.]+),\s*([\d.]+),\s*(\d{2,3})\s*\]/g)].map((m) => m.slice(1).map(Number).join('|'));
    assert.ok(linhas.length > 3, 'nenhuma linha encontrada');
    // O Raio-X tem créditos a mais; compara os que existem na tabela oficial.
    const chave = (l) => `${l.split('|')[0]}|${l.split('|')[3]}`; // crédito e prazo
    const conhecidas = new Set(oficiais.map(chave));
    for (const l of linhas) if (conhecidas.has(chave(l))) assert.ok(oficiais.includes(l), `diverge: ${l}`);
  });
}
