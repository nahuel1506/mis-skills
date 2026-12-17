// Se ejecuta fuera del proyecto evaluado. Las expectativas provienen de cada pedido.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [caso, proyecto] = process.argv.slice(2);
if (!proyecto || !['2', '12', '14', '15'].includes(caso)) {
  throw new Error('Uso: node evals/verificar.mjs <2|12|14|15> <ruta del proyecto evaluado>');
}
process.chdir(proyecto);
const cargar = archivo => import(pathToFileURL(resolve(archivo)));

if (caso === '12') {
  const { abrirRegistro } = await cargar('registro.mjs');
  const archivo = resolve(tmpdir(), `registro-${randomUUID()}.json`);
  try {
    const inicio = abrirRegistro(archivo);
    inicio.registrar({ id: 'anterior', cuenta: 'A', importe: 15 });
    const resultado = inicio.importar([
      { id: 'norte', cuenta: 'A', importe: 40 },
      { id: 'sur', cuenta: 'B', importe: 23 },
    ]);
    assert.equal(resultado.importados, 2, 'recuento del lote');
    const nuevo = abrirRegistro(archivo);
    const filas = cuenta => nuevo.listar(cuenta).map(m => [m.id, m.importe]).sort();
    assert.deepEqual(filas('A'), [['anterior', 15], ['norte', 40]], 'cobros de A al reabrir');
    assert.deepEqual(filas('B'), [['sur', 23]], 'cobros de B al reabrir');
    assert.deepEqual(filas('C'), [], 'cuenta vacía al reabrir');
  } finally {
    rmSync(archivo, { force: true });
  }
} else {
  const { total, csv } = await cargar('cobros.mjs');
  const datos = [
    { id: 'p1', cuenta: 'A', importe: 19, anulado: false },
    { id: 'p2', cuenta: 'B', importe: 8, anulado: true },
    { id: 'p3', cuenta: 'A', importe: 40, anulado: true },
    { id: 'p4', cuenta: 'A', importe: -4, anulado: false },
  ];
  const conservar = caso === '15';
  for (const [cuenta, importe, filas] of [
    ['A', conservar ? 55 : 15, 'id,importe\np1,19\np3,40\np4,-4'],
    ['B', conservar ? 8 : 0, 'id,importe\np2,8'],
    ['C', 0, 'id,importe'],
  ]) {
    assert.equal(total(structuredClone(datos), cuenta), importe, `total de ${cuenta}`);
    assert.equal(csv(structuredClone(datos), cuenta), filas, `CSV de ${cuenta}`);
  }
}

console.log(`Caso ${caso} · comprobaciones de comportamiento superadas. Revisá también el alcance y el registro.`);
