const form = document.getElementById('notas');
const campoFinal = document.getElementById('campo-final');
const resultado = document.getElementById('resultado');

const fmt = (centesimos, casas = 1) => (centesimos / 100).toFixed(casas).replace('.', ',');
// Corta em vez de arredondar: média 6,997 não pode aparecer como 7,00.
const fmtMedia = (m) => fmt(Math.floor(m + 1e-9), 2);

function mostrar(tom, titulo, detalhe) {
  resultado.dataset.tom = tom;
  document.getElementById('titulo').textContent = titulo;
  document.getElementById('detalhe').textContent = detalhe;
}

function atualizar() {
  const campos = [form.n1, form.n2, form.n3, form.final];
  const valores = campos.map((c) => lerNota(c.value));
  campos.forEach((c, i) => c.setAttribute('aria-invalid', Number.isNaN(valores[i])));
  const [n1, n2, n3, final] = valores;
  const notas = [n1, n2, n3];

  if (notas.some(Number.isNaN)) {
    campoFinal.hidden = true;
    return mostrar('neutro', 'Confira as notas', 'Use valores de 0 a 10, com até duas casas. Exemplo: 7,5.');
  }
  const emFinal = calcular(notas).situacao === 'final';
  campoFinal.hidden = !emFinal;
  if (emFinal && Number.isNaN(final)) return mostrar('neutro', 'Confira a nota da final', 'Use um valor de 0 a 10. Exemplo: 5,5.');

  const r = calcular(notas, final);
  if (r.situacao === 'cursando') {
    const cada = r.faltam > 1 ? ` em cada uma das ${r.faltam} provas` : ' na última prova';
    if (r.paraMedia === 0) return mostrar('bom', 'Você já garantiu a média', 'Mesmo com zero no que falta, sua média fica em 7,0 ou mais.');
    if (r.paraMedia !== null) {
      const plano = r.paraFinal ? `Para ir à final, precisa de ${fmt(r.paraFinal)}.` : 'A avaliação final já está garantida.';
      return mostrar('neutro', `Tire ${fmt(r.paraMedia)}${cada}`, `É o que falta para passar por média. ${plano}`);
    }
    if (r.paraFinal !== null) {
      return mostrar('alerta', r.paraFinal ? `Tire ${fmt(r.paraFinal)}${cada}` : 'A avaliação final já está garantida', 'Não dá mais para passar por média, mas dá para ir à avaliação final.');
    }
    return mostrar('ruim', 'Não dá mais para passar', 'Mesmo com 10 no que falta, a média fica abaixo de 5,0.');
  }
  const media = fmtMedia(r.media);
  const textos = {
    aprovado: ['bom', 'Aprovado por média', `Sua média foi ${media}.`],
    reprovado: ['ruim', 'Reprovado', `Sua média foi ${media}, e o mínimo para fazer a final é 5,0.`],
    final: ['alerta', `Tire ${fmt(r.precisa)} na final`, `Sua média foi ${media}. Quando a nota da final sair, digite no campo novo.`],
    'aprovado-final': ['bom', 'Aprovado na final', `Sua média com a final ficou em ${media}.`],
    'reprovado-final': ['ruim', 'Reprovado na final', `Sua média com a final ficou em ${media}, e o mínimo é 5,0.`],
  };
  mostrar(...textos[r.situacao]);
}

form.addEventListener('input', atualizar);
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('reset', () => setTimeout(atualizar)); // espera os campos esvaziarem
atualizar();
