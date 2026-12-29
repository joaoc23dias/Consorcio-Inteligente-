import { PRAZO_ALT } from './content';
import { IMOVEL, VEICULO } from './lib/tabela.js';
// Raio-X Patrimonial: as contas do presente lacrado, a partir das 5 respostas.
// Fontes: tabela HS Consórcios (Gaia Group, nov/2026); Regulamento HS item 60.1 (renda de 3x o aporte);
// financiamento de imóvel: Caixa SBPE TR (SFH), mínima de 10,99% a.a. + TR (B3 Bora Investir, mar/2026);
// financiamento de veículo: 26,42% a.a., média ago/2026 (Banco Central, série 20749).

export { IMOVEL, VEICULO };

const FIN = {
  imovel: { taxa: 0.1099, meses: 360, entrada: 0.2, fonte: 'Caixa, SBPE (SFH): a partir de 10,99% ao ano + TR, taxa publicada em março de 2026. TR não incluída.' },
  veiculo: { taxa: 0.2642, meses: 48, entrada: 0.2, fonte: 'Média de mercado: 26,42% ao ano, agosto de 2026 (Banco Central, série 20749).' },
};
// Links antigos trazem a faixa mensal (r.mes) no lugar do crédito escolhido.
const FOLGA = { 1: 900, 2: 1500, 4: 3000, 8: 6000, 12: 9000 };

export const PERGUNTAS = [
  { id: 'obj', t: 'O que você quer conquistar primeiro?', op: [['imovel', 'Imóvel para morar'], ['renda', 'Imóvel para gerar renda'], ['terreno', 'Terreno ou construção'], ['veiculo', 'Veículo'], ['empresa', 'Algo para a empresa'], ['decidir', 'Ainda estou decidindo']], prov: '' },
  { id: 'cred', t: 'Qual valor de crédito você deseja?', lista: true, op: [], prov: 'Essa resposta mudou bastante o seu cenário.' },
  { id: 'tempo', t: 'Quando você quer o crédito na mão?', op: [['ja', 'O quanto antes'], ['12m', 'Nos próximos 12 meses'], ['3a', 'Entre 1 e 3 anos'], ['plano', 'Sem pressa, quero planejar']], prov: 'Com essa, o seu caminho já tem forma.' },
  { id: 'rec', t: 'Você tem algo guardado para usar como lance?', op: [['0', 'Ainda não'], ['10', 'Até 10% do crédito'], ['30', 'Entre 10% e 30%'], ['31', 'Mais de 30%']], prov: 'Falta uma para o seu Raio-X.' },
  { id: 'pri', t: 'O que pesa mais na sua decisão?', op: [['seg', 'Segurança: não apertar o orçamento'], ['vel', 'Velocidade: usar logo o crédito'], ['cres', 'Crescimento: somar patrimônio'], ['custo', 'Custo: pagar menos no total']], prov: '' },
];

export const brl = (v, cents = false) =>
  'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });

// Imóvel: exemplo com reajuste de 5% ao ano (o índice e a regra estão no contrato).
// Veículo acompanha o preço do bem, sem percentual fixo, por isso fica sem projeção.
export const REAJUSTE_EXEMPLO = 0.05;
export function totalConsorcio(parcela, prazo, tipo) {
  if (tipo !== 'imovel') return parcela * prazo;
  let t = 0;
  for (let m = 0; m < prazo; m++) t += parcela * (1 + REAJUSTE_EXEMPLO) ** Math.floor(m / 12);
  return t;
}

export function perfil(r) {
  // A prioridade que a pessoa marcou manda no perfil.
  if (r.pri === 'vel') return ['O Acelerador', r.rec === '30' || r.rec === '31' ? 'Você quer usar o crédito logo e já tem recursos para o lance.' : 'Você quer usar o crédito logo, e o caminho passa por uma estratégia de lance.'];
  if (r.pri === 'cres') return ['O Construtor de Patrimônio', 'Você pensa em patrimônio como algo que se soma, um bem depois do outro.'];
  if (r.pri === 'custo') return ['O Estrategista', 'Para você, pagar menos no total pesa na decisão.'];
  return ['O Guardião', 'Para você, segurança vem antes de qualquer pressa.'];
}

const tabela = (obj) => (obj === 'veiculo' ? VEICULO : IMOVEL);
// Só os créditos que existem na tabela HS.
export const creditos = (obj) => tabela(obj).map((l) => l[0]);

export const respostasValidas = (r) => Boolean(r) && PERGUNTAS.every((p) => (p.lista
  ? creditos(r.obj).includes(r.cred) || Object.hasOwn(FOLGA, r.mes ?? '')
  : p.op.some(([o]) => o === r[p.id])));

export function calcula(r) {
  const tipo = r.obj === 'veiculo' ? 'veiculo' : 'imovel';
  const tab = tabela(r.obj);
  const c = tab.find((l) => l[0] === r.cred) || tab.filter((l) => l[1] <= (FOLGA[r.mes] || 0)).at(-1) || tab[0];
  const bem = tipo === 'veiculo' ? 'veículo' : 'imóvel';
  const f = FIN[tipo];
  const valor = c[0] * (1 - f.entrada);
  const i = Math.pow(1 + f.taxa, 1 / 12) - 1;
  const pmt = (valor * i) / (1 - Math.pow(1 + i, -f.meses));
  const fin = { entrada: c[0] * f.entrada, pmt, meses: f.meses, total: pmt * f.meses + c[0] * f.entrada, fonte: f.fonte };
  const total = totalConsorcio(c[1], c[3], tipo);
  const cons = { total, pct: (c[1] * c[3]) / c[0] - 1 }; // custo do grupo, sem o reajuste
  const alt = PRAZO_ALT[tipo][c[0]] || null; // segundo prazo da mesma carta: [cheia, ½, meses]
  return { tipo, bem, c, alt, fin, cons };
}

export function jogadas(r, k) {
  const { c } = k;
  const b = [];
  if (r.rec === '31') {
    b.push(['Lance fixo com recursos próprios', `Você tem recursos para disputar o lance fixo de 30% sem tirar nada da carta. Numa carta de ${brl(c[0])}, o lance seria de ${brl(c[0] * 0.3)}, e o crédito liberado continua sendo ${brl(c[0])}. Aumenta as suas chances nas assembleias, sem data garantida.`]);
  } else if (r.rec === '10' || r.rec === '30') {
    b.push(['Lance combinado', `Os recursos que você tem guardados cobrem parte do lance. O restante pode sair da própria carta, com a alavancagem estratégica de até 30%. Numa carta de ${brl(c[0])}, um lance de 30% soma ${brl(c[0] * 0.3)}: uma parte sua, uma parte da carta. A parte que sai da carta reduz o crédito que você recebe.`]);
  } else {
    b.push(['Alavancagem estratégica, sem capital próprio', 'Mesmo sem recursos guardados, dá para disputar o lance usando até 30% da própria carta. Nesse caso o crédito que você recebe fica menor, e essa conta é feita no diagnóstico antes de escolher o valor.']);
  }
  if (r.tempo === 'ja' || r.tempo === '12m') {
    b.push(['Se o prazo não pode esperar', 'Existe um atalho: comprar uma carta já contemplada, cujo crédito é liberado depois da aprovação da HS. Exige entrada, paga a quem vende a carta, e a transferência só acontece com a aprovação da HS. Para alguns perfis, é o caminho mais rápido até o bem.']);
  }
  return b;
}

// os dados do Raio-X viajam no link como base64 (sem e-mail nem telefone)
export const codifica = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const decodifica = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
