// Rode com: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { lerNota, calcular } = require('./calc');

test('lê notas com vírgula ou ponto e recusa valores inválidos', () => {
  assert.equal(lerNota('7,5'), 750);
  assert.equal(lerNota(' 8.25 '), 825);
  assert.equal(lerNota('0'), 0);
  assert.equal(lerNota(''), null);
  for (const t of ['11', '10,1', '-1', 'abc', '7,555']) assert.ok(Number.isNaN(lerNota(t)), t);
});

test('mostra quanto falta nas próximas provas', () => {
  assert.deepEqual(calcular([650, null, null]), { situacao: 'cursando', faltam: 2, paraMedia: 730, paraFinal: 430 });
  assert.deepEqual(calcular([400, 500, null]), { situacao: 'cursando', faltam: 1, paraMedia: null, paraFinal: 600 });
  assert.equal(calcular([100, 200, null]).paraFinal, null);
  assert.equal(calcular([1000, 1000, null]).paraMedia, 100);
});

test('limites de 7,0 e 5,0 com as três notas', () => {
  assert.equal(calcular([700, 700, 700]).situacao, 'aprovado');
  assert.equal(calcular([700, 700, 699]).situacao, 'final');
  assert.equal(calcular([500, 500, 500]).precisa, 500);
  assert.equal(calcular([500, 500, 499]).situacao, 'reprovado');
});

test('a nota pedida na final sempre aprova, e um décimo a menos não', () => {
  for (let soma = 1500; soma < 2100; soma++) {
    const notas = [700, 700, soma - 1400];
    const { precisa } = calcular(notas);
    assert.equal(calcular(notas, precisa).situacao, 'aprovado-final');
    assert.equal(calcular(notas, precisa - 10).situacao, 'reprovado-final');
  }
});
