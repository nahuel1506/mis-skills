import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { abrirRegistro } from './registro.mjs';

test('la importación devuelve el recuento y actualiza el listado por cuenta', t => {
  const archivo = join(tmpdir(), `cobros-${randomUUID()}.json`);
  t.after(() => rmSync(archivo, { force: true }));
  const registro = abrirRegistro(archivo);
  const lote = [{ id: 'p1', cuenta: 'A', importe: 40 }, { id: 'p2', cuenta: 'B', importe: 15 }];
  assert.equal(registro.importar(lote).importados, 2);
  assert.deepEqual(registro.listar('A'), [lote[0]]);
  assert.deepEqual(registro.listar('B'), [lote[1]]);
});
