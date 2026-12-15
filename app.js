const form = document.getElementById('notas');
const campoFinal = document.getElementById('campo-final');
const resultado = document.getElementById('resultado');

const fmt = (centesimos, casas = 1) => (centesimos / 100).toFixed(casas).replace('.', ',');
// sem arredondar, pra 6,997 não aparecer como 7,00
const fmtMedia = (m) => fmt(Math.floor(m + 1e-9), 2);

function zoeira(r) {
  switch (r.situacao) {
    case 'cursando':
      if (r.faltam === 3) return 'Semestre novinho, ainda dá pra prometer que vai estudar kkk';
      if (r.paraFinal === null) return 'Se lascou, até período que vem kkk';
      if (r.paraMedia === null) return 'A média já era, agora é café e oração kkk';
      if (r.paraMedia > 900) return 'Só um milagre, mas milagre acontece kkk';
      if (r.paraMedia > 700) return 'Dá pra passar, mas larga o celular e vai estudar';
      return 'Tá tranquilo, só não inventa de faltar na prova';
    case 'aprovado':
      if (r.media >= 900) return 'Olha o nerd aí, me ensina kkk';
      if (r.media < 720) return 'Passou raspando, mas ninguém precisa saber kkk';
      return 'Passou! O churrasco é por sua conta';
    case 'final':
      return r.precisa <= 400 ? 'Essa dá, só não vai chegar atrasado kkk' : 'Ainda dá! Cancela o rolê e abre o caderno';
    case 'aprovado-final':
      return 'Aos 45 do segundo tempo, mas foi kkk';
    case 'reprovado-final':
      return r.media >= 450 ? 'Bateu na trave. Até período que vem kkk' : 'Se lascou, até período que vem kkk';
    default:
      return 'Se lascou, até período que vem kkk';
  }
}

function mostrar(tom, titulo, detalhe, piada) {
  resultado.dataset.tom = tom;
  document.getElementById('titulo').textContent = titulo;
  document.getElementById('detalhe').textContent = detalhe;
  document.getElementById('zoeira').textContent = piada;
}

function atualizar() {
  const campos = [form.n1, form.n2, form.n3, form.final];
  const valores = campos.map((c) => lerNota(c.value));
  campos.forEach((c, i) => c.setAttribute('aria-invalid', Number.isNaN(valores[i])));
  const [n1, n2, n3, final] = valores;
  const notas = [n1, n2, n3];

  if (notas.some(Number.isNaN)) {
    campoFinal.hidden = true;
    return mostrar('neutro', 'Confira as notas', 'Use valores de 0 a 10, com até duas casas. Exemplo: 7,5.', 'Essa nota aí nem o professor entende kkk');
  }
  const emFinal = calcular(notas).situacao === 'final';
  campoFinal.hidden = !emFinal;
  if (emFinal && Number.isNaN(final)) return mostrar('neutro', 'Confira a nota da final', 'Use um valor de 0 a 10. Exemplo: 5,5.', 'Essa nota aí nem o professor entende kkk');

  const r = calcular(notas, final);
  const piada = zoeira(r);
  if (r.situacao === 'cursando') {
    const cada = r.faltam > 1 ? ` em cada uma das ${r.faltam} provas` : ' na última prova';
    if (r.paraMedia !== null) {
      const plano = r.paraFinal ? `Para ir à final, precisa de ${fmt(r.paraFinal)}.` : 'A avaliação final já está garantida.';
      return mostrar('neutro', `Tire ${fmt(r.paraMedia)}${cada}`, `É o que falta para passar por média. ${plano}`, piada);
    }
    if (r.paraFinal !== null) {
      return mostrar('alerta', r.paraFinal ? `Tire ${fmt(r.paraFinal)}${cada}` : 'A avaliação final já está garantida', 'Não dá mais para passar por média, mas dá para ir à avaliação final.', piada);
    }
    return mostrar('ruim', 'Não dá mais para passar', 'Mesmo com 10 no que falta, a média fica abaixo de 5,0.', piada);
  }
  const media = fmtMedia(r.media);
  const textos = {
    aprovado: ['bom', 'Aprovado por média', `Sua média foi ${media}.`],
    reprovado: ['ruim', 'Reprovado', `Sua média foi ${media}, e o mínimo para fazer a final é 5,0.`],
    final: ['alerta', `Tire ${fmt(r.precisa)} na final`, `Sua média foi ${media}. Quando a nota da final sair, digite no campo novo.`],
    'aprovado-final': ['bom', 'Aprovado na final', `Sua média com a final ficou em ${media}.`],
    'reprovado-final': ['ruim', 'Reprovado na final', `Sua média com a final ficou em ${media}, e o mínimo é 5,0.`],
  };
  mostrar(...textos[r.situacao], piada);
}

form.addEventListener('input', atualizar);
form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('reset', () => setTimeout(atualizar)); // espera limpar os campos
atualizar();
