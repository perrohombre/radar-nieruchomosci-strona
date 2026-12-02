const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../js/filtr-obszaru.js');

const O = [
  { id: 1, location: { powiat: 'pruszkowski', gmina: 'Brwinów' } },
  { id: 2, location: { powiat: 'grodziski', gmina: 'Milanówek' } },
  { id: 3, location: { powiat: 'piaseczyński', gmina: 'Lesznowola' } },
  { id: 4, location: { powiat: 'pruszkowski', gmina: 'Nadarzyn' } },
];
const ids = l => l.map(o => o.id);

test('pusty stan nie filtruje', () => {
  assert.deepEqual(ids(F.filtruj(O, F.utworz())), [1, 2, 3, 4]);
});
test('jeden powiat', () => {
  assert.deepEqual(ids(F.filtruj(O, F.utworz(['pruszkowski']))), [1, 4]);
});
test('kilka powiatów naraz (OR)', () => {
  assert.deepEqual(ids(F.filtruj(O, F.utworz(['pruszkowski', 'grodziski']))), [1, 2, 4]);
});
test('powiat i gmina razem', () => {
  assert.deepEqual(ids(F.filtruj(O, F.utworz(['grodziski', 'Lesznowola']))), [2, 3]);
});
test('nieznany powiat daje pustą listę', () => {
  assert.deepEqual(F.filtruj(O, F.utworz(['x'])), []);
});
test('przelacz dodaje i usuwa', () => {
  const s = F.utworz();
  assert.equal(F.przelacz(s, 'a'), true);
  assert.equal(F.przelacz(s, 'b'), true);
  assert.equal(F.przelacz(s, 'a'), false);
  assert.deepEqual([...s], ['b']);
  assert.equal(F.przelacz(s, ''), false);
  assert.equal(s.size, 1);
});
test('ustaw jest idempotentne', () => {
  const s = F.utworz();
  F.ustaw(s, 'a', true); F.ustaw(s, 'a', true);
  assert.equal(s.size, 1);
  F.ustaw(s, 'a', false);
  assert.equal(s.size, 0);
});
test('oferta bez lokalizacji nie psuje filtra', () => {
  assert.equal(F.pasuje({}, F.utworz(['a'])), false);
  assert.equal(F.pasuje({}, F.utworz()), true);
});
test('przytnij usuwa wartości spoza dostępnych', () => {
  const s = F.utworz(['a', 'b']);
  F.przytnij(s, ['b', 'c']);
  assert.deepEqual([...s], ['b']);
});
