// Regra única de validação do contato, usada pelos formulários (navegador) e por /api/lead (servidor).
export const soDigitos = (v) => String(v || '').replace(/\D/g, '');
// Número sem o código do país.
export const semPais = (v) => soDigitos(v).replace(/^55(?=\d{10,11}$)/, '');
// DDD de 11 a 99; celular com 11 dígitos começa em 9; recusa número repetido.
export const whatsValido = (v) => {
  const n = semPais(v);
  return /^[1-9][1-9](9\d{8}|[2-8]\d{7})$/.test(n) && !/^(\d)\1+$/.test(n.slice(2));
};
export const emailValido = (v) => /^[^\s@/:?#]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(String(v || ''));
// Endereço digitado num campo (com ou sem http): nunca entra no nome, no aviso ou na planilha.
export const LINK = /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|br|io|ly|me|co|app|xyz|top|info|online|site|link|click|shop|ru|cn|gg|to|cc)\b(?:\/\S*)?/gi;
export const temLink = (v) => new RegExp(LINK.source, 'i').test(String(v || ''));
