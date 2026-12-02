const original = require('./original');
const modificado = require('./modificado');

console.log('Entrada (ms) | Formato | Original | Modificado');
for (const ms of [999, 1000, 1500, -1500, 59999, 60000, 86400000]) {
  for (const long of [false, true]) {
    console.log([ms, long ? 'longo' : 'curto', original(ms, { long }), modificado(ms, { long })].join(' | '));
  }
}
