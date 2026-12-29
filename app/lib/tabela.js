// Tabela HS Consórcios: o único lugar onde os valores são escritos.
// Início, simulador, Raio-X, agendamento e testes leem daqui. Atualizar sempre que a HS mudar a tabela.
// [crédito, aporte integral, meio aporte, prazo em meses]
export const TABELA_REF = 'Tabela HS Consórcios de referência (dez/2026)';

export const IMOVEL = [
  [100000, 683.2, 341.5, 180], [120000, 819.84, 409.8, 180], [130000, 888.33, 444.16, 180],
  [140000, 956.48, 478.1, 180], [150000, 1024.8, 512.25, 180], [160000, 1093.12, 546.4, 180],
  [170000, 1045.5, 522.75, 200], [180000, 1107, 553.5, 200], [200000, 1230, 615, 200],
  [250000, 1537.5, 768.75, 200], [280000, 1722, 861, 200], [300000, 1845, 922.5, 200],
  [350000, 2152.5, 1076.25, 200], [400000, 2460, 1230, 200], [500000, 2795, 1397.5, 220],
  [600000, 3354, 1677, 220], [700000, 3913, 1956.5, 220], [800000, 4472, 2236, 220],
  [900000, 5031, 2515.5, 220], [1000000, 5590.9, 2795, 220], [1100000, 6149, 3074.5, 220],
  [1200000, 6708, 3354, 220], [1300000, 7268, 3634, 220], [1400000, 7827, 3913.5, 220],
  [1500000, 8386, 4193, 220],
];
// Veículo: até R$ 100 mil em 100 meses; acima disso, 120 meses (400 mil em diante, 140).
export const VEICULO = [
  [34000, 394.4, 197.2, 100], [37500, 435, 217.51, 100], [40000, 464, 232, 100], [42500, 493, 246.51, 100],
  [45000, 522, 261, 100], [50000, 580, 290, 100], [55000, 638, 319, 100], [60000, 696, 348, 100],
  [70000, 812, 406, 100], [80000, 928, 464, 100], [90000, 1044, 522, 100], [100000, 1160, 580, 100],
  [120000, 1160, 580, 120],
  [130000, 1256.58, 628.29, 120], [140000, 1353.24, 676.62, 120], [150000, 1450, 725, 120],
  [160000, 1546.56, 773.28, 120], [170000, 1643.22, 821.61, 120], [180000, 1740, 870, 120],
  [200000, 1933.33, 966.67, 120], [220000, 2126.52, 1063.26, 120], [250000, 2416.52, 1208.25, 120],
  [280000, 2706.48, 1353.24, 120], [300000, 2899.8, 1449.9, 120],
  [400000, 3314, 1657.2, 140], [500000, 4142.5, 2071.5, 140], [600000, 4971, 2485.8, 140],
  [700000, 5799.5, 2900.1, 140], [800000, 6628, 3314.4, 140],
];

const escolhe = (tabela, creditos) => creditos.map((c) => tabela.find((l) => l[0] === c));

// Créditos oferecidos no simulador e no agendamento (o Raio-X usa a tabela completa).
export const TABELA_HS = {
  imovel: escolhe(IMOVEL, [100000, 150000, 200000, 250000, 300000, 350000, 400000, 500000, 600000, 700000, 800000, 1000000, 1200000, 1500000]),
  veiculo: escolhe(VEICULO, [40000, 50000, 60000, 80000, 100000, 120000, 150000, 200000, 250000, 300000, 400000, 500000]),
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
