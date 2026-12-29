// Formatos usados em mais de um componente.
export const brl0 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
export const brl2 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Troca {nome} pelo valor correspondente.
export const preenche = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
