import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total, csv } from './cobros.mjs';

const movimientos = [
  { id: 'p1', cuenta: 'A', importe: 40, anulado: false },
  { id: 'p2', cuenta: 'B', importe: 15, anulado: false },
];

test('el resumen devuelve los ingresos de la cuenta solicitada', () => {
  assert.equal(total(movimientos, 'A'), 40);
});

test('la descarga incluye únicamente las filas de la cuenta solicitada', () => {
  assert.equal(csv(movimientos, 'A'), 'id,importe\np1,40');
});
