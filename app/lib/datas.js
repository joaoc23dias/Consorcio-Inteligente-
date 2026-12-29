// Os dois próximos horários de diagnóstico, pulando fins de semana e feriados nacionais.
export function diasUteis() {
  const hoje = new Date(); const d = new Date(hoje);
  // Feriados nacionais (mês-dia). Os móveis precisam ser atualizados a cada ano.
  const FIXOS = ['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25'];
  // Carnaval, Sexta-feira Santa e Corpus Christi são calculados a partir da Páscoa, para qualquer ano.
  const moveis = (ano) => {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const pascoa = new Date(ano, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
    return [-48, -47, -2, 60].map((n) => new Date(ano, pascoa.getMonth(), pascoa.getDate() + n).toDateString());
  };
  const feriado = (x) => { const md = `${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; return FIXOS.includes(md) || moveis(x.getFullYear()).includes(x.toDateString()); };
  const proximo = () => {
    do { d.setDate(d.getDate() + 1); } while (d.getDay() === 0 || d.getDay() === 6 || feriado(d));
    // Sempre com a data, para o horário não mudar de sentido quando o lead é lido depois.
    const dia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][d.getDay()];
    return `${dia}, ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  };
  return [`${proximo()} às 9h`, `${proximo()} às 14h`];
}
