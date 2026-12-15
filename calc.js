// Regras: regimento da graduação da UEMA, Res. 1816/2024, arts. 118 a 123
// As notas ficam em centésimos (7,25 = 725) porque conta com vírgula no JS dá erro
const SOMA_MEDIA = 2100; // 3 notas x 7,0
const SOMA_FINAL = 1500; // 3 notas x 5,0

// "7,5" -> 750, vazio -> null, inválido -> NaN
function lerNota(texto) {
  const t = texto.trim().replace(',', '.');
  if (t === '') return null;
  if (!/^\d{1,2}(\.\d{1,2})?$/.test(t) || Number(t) > 10) return NaN;
  return Math.round(Number(t) * 100);
}

// arredonda pra cima, senão a nota mostrada pode não bastar
const decimoAcima = (centesimos) => Math.ceil(centesimos / 10) * 10;

// null = nota que ainda não saiu
function calcular(notas, final = null) {
  const feitas = notas.filter((n) => n !== null);
  const faltam = 3 - feitas.length;
  const soma = feitas.reduce((s, n) => s + n, 0);

  if (faltam > 0) {
    const precisa = (meta) => {
      const nota = decimoAcima(Math.max(0, meta - soma) / faltam);
      return nota <= 1000 ? nota : null; // não dá mais
    };
    return { situacao: 'cursando', faltam, paraMedia: precisa(SOMA_MEDIA), paraFinal: precisa(SOMA_FINAL) };
  }

  const media = soma / 3;
  if (soma >= SOMA_MEDIA) return { situacao: 'aprovado', media };
  if (soma < SOMA_FINAL) return { situacao: 'reprovado', media };
  // (média + final) / 2 tem que dar 5
  if (final === null) return { situacao: 'final', media, precisa: decimoAcima((3000 - soma) / 3) };
  return { situacao: soma + final * 3 >= 3000 ? 'aprovado-final' : 'reprovado-final', media: (media + final) / 2 };
}

if (typeof module !== 'undefined') module.exports = { lerNota, calcular };
