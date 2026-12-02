const assert = require('node:assert/strict');
const original = require('./original');
const modificado = require('./modificado');

// Cada resultado esperado é independente da versão original.
const exemplos = [
  [0, '0ms', '0 ms'], [0.5, '0.5ms', '0.5 ms'],
  [999, '999ms', '999 ms'], [1000, '1s', '1 second'],
  [1499, '1s', '1 second'], [1500, '2s', '2 seconds'],
  [-1500, '-1s', '-1 seconds'], [59999, '60s', '60 seconds'],
  [60000, '1m', '1 minute'], [3600000, '1h', '1 hour'],
  [86400000, '1d', '1 day']
];
for (const formatar of [original, modificado]) {
  for (const [entrada, curto, longo] of exemplos) {
    assert.equal(formatar(entrada), curto);
    assert.equal(formatar(entrada, { long: true }), longo);
  }
  assert.equal(formatar('2h'), 7200000);
  assert.equal(formatar('abc'), undefined);
  assert.throws(() => formatar(NaN), Error);
}
console.log('OK | 11 entradas com duas saídas esperadas e 3 casos de integração por versão.');

// Compara os dois lados de cada fronteira de unidade e de plural.
let comparacoes = 0;
for (const unidade of [1000, 60000, 3600000, 86400000]) {
  for (const fator of [1, 1.5]) {
    for (const delta of [-1, 0, 1]) {
      for (const sinal of [-1, 1]) {
        const ms = sinal * (unidade * fator + delta);
        for (const long of [false, true]) {
          assert.equal(modificado(ms, { long }), original(ms, { long }), String(ms));
          comparacoes++;
        }
      }
    }
  }
}
console.log('OK | ' + comparacoes + ' comparações de fronteira sem divergência.');
