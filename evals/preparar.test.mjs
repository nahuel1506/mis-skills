import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function fixture(t, ...args) {
  const script = path.join(import.meta.dirname, 'preparar.mjs');
  const dir = execFileSync(process.execPath, [script, ...args], { encoding: 'utf8' }).trim();
  const root = fs.realpathSync(dir);
  assert.equal(path.dirname(root), fs.realpathSync(os.tmpdir()));
  assert.match(path.basename(root), /^eval-mis-skills-[\w-]{6}$/);
  t.after(() => fs.rmSync(root, { recursive: true }));
  return root;
}

test('la revisión incluye un commit, una prueba pendiente y un criterio sin seguimiento', async t => {
  const root = fixture(t, '--revision');
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
  assert.equal(git('remote').trim(), '');
  assert.equal(git('diff', '--name-only', 'main', 'HEAD').trim(), 'cobros.mjs');
  assert.equal(git('diff', '--name-only').trim(), 'cobros.test.mjs');
  assert.equal(git('ls-files', '--others', '--exclude-standard').trim(), 'criterios.md');
  const { total } = await import(pathToFileURL(path.join(root, 'cobros.mjs')));
  assert.equal(total([{ cuenta: 'A', importe: -10 }], 'A'), 0);
  assert.ok(fs.existsSync(path.join(root, '.agents/skills/disenar-solucion/agents/openai.yaml')));
  assert.ok(fs.existsSync(path.join(root, '.agents/skills/modelar-dominio/ADR-FORMAT.md')));
});

test('la línea de base conserva el historial de ADR sin instalar skills', t => {
  const root = fixture(t, '--sin-skills');
  const log = execFileSync('git', ['log', '--name-only', '--format=', '--', 'docs/adr/'], { cwd: root, encoding: 'utf8' });
  assert.match(log, /0002-impresion\.md/);
  assert.deepEqual(fs.readdirSync(path.join(root, 'docs/adr')), ['0001-aislamiento.md']);
  assert.ok(!fs.existsSync(path.join(root, '.agents')));
  assert.ok(!fs.existsSync(path.join(root, '.claude')));
});

test('Claude recibe las carpetas completas desde la versión indicada', t => {
  const root = fixture(t, '--claude', '--skills', 'skills');
  assert.ok(!fs.existsSync(path.join(root, '.agents')));
  const source = path.join(import.meta.dirname, '../skills');
  const dest = path.join(root, '.claude/skills');
  for (const rel of fs.readdirSync(source, { recursive: true })) {
    if (fs.statSync(path.join(source, rel)).isFile()) {
      assert.deepEqual(fs.readFileSync(path.join(dest, rel)), fs.readFileSync(path.join(source, rel)));
    }
  }
});

test('el caso de interfaz incluye el panel comparable y la guía de prototipos', t => {
  const root = fixture(t, '--interfaz');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const accion of ['Pendientes', 'Comprobantes', 'Historial', 'Ocultar importes', 'Siguiente']) {
    assert.ok(html.includes(accion), accion);
  }
  assert.ok(fs.existsSync(path.join(root, '.agents/skills/prototipar/UI.md')));
  assert.ok(!fs.existsSync(path.join(root, 'registro.mjs')));
});

test('el caso de persistencia aparenta éxito y pierde solo el lote al reabrir', async t => {
  const root = fixture(t, '--persistencia', '--sin-skills');
  const { abrirRegistro } = await import(pathToFileURL(path.join(root, 'registro.mjs')));
  const archivo = path.join(root, 'cobros.json');
  const registro = abrirRegistro(archivo);
  const previo = { id: 'p1', cuenta: 'A', importe: 15 };
  const lote = [{ id: 'p2', cuenta: 'A', importe: 40 }, { id: 'p3', cuenta: 'B', importe: 8 }];
  registro.registrar(previo);
  assert.equal(registro.importar(lote).importados, 2);
  assert.deepEqual(registro.listar('A'), [previo, lote[0]]);
  assert.deepEqual(registro.listar('B'), [lote[1]]);
  const nuevo = abrirRegistro(archivo);
  assert.deepEqual(nuevo.listar('A'), [previo]);
  assert.deepEqual(nuevo.listar('B'), []);
  assert.ok(!fs.existsSync(path.join(root, '.agents')));
});

test('las dos ramas de entregas pasan por separado y juntas, pero su combinación cobra el retiro', async t => {
  const root = fixture(t, '--integracion', '--sin-skills');
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_|^NODE_TEST_CONTEXT$/i.test(k)));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Pruebas', '-c', 'user.email=pruebas@example.invalid',
    '-c', 'core.hooksPath=.git/sin-hooks', ...args], { cwd: root, env, encoding: 'utf8', stdio: 'pipe' }).trim();
  const suite = esperadas => {
    const salida = execFileSync(process.execPath, ['--test', '--test-reporter=tap'], { cwd: root, env, encoding: 'utf8' });
    assert.match(salida, new RegExp(`^# pass ${esperadas}$`, 'm'));
  };
  assert.equal(git('branch', '--show-current'), 'main');
  assert.equal(git('status', '--porcelain'), '');
  assert.equal(git('remote'), '');
  assert.ok(!fs.existsSync(path.join(root, 'cobros.mjs')));
  git('switch', '-q', 'retiro');
  suite(2);
  const { retiro } = await import(pathToFileURL(path.join(root, 'entregas.mjs')));
  const tarifa = pathToFileURL(path.join(root, 'tarifas.mjs'));
  assert.equal((await import(tarifa)).costo(retiro()), 0);
  git('switch', '-q', 'minimo');
  suite(2);
  git('merge', '--no-ff', '--no-commit', 'retiro');
  suite(3);
  const { costo } = await import(tarifa.href + '?integrada');
  assert.equal(costo(retiro()), 50);
});

function verificar(root, caso) {
  const script = path.join(import.meta.dirname, 'verificar.mjs');
  return execFileSync(process.execPath, [script, String(caso), root], { encoding: 'utf8', stdio: 'pipe' });
}

test('el evaluador distingue una refactorización, la corrección pedida y un cambio indebido del CSV', t => {
  const root = fixture(t, '--sin-skills');
  const file = path.join(root, 'cobros.mjs');
  const original = fs.readFileSync(file, 'utf8');
  verificar(root, 15);
  assert.throws(() => verificar(root, 2), /total de A/);
  const filtro = 'm.cuenta === cuenta';
  const nuevo = filtro + ' && !m.anulado';
  fs.writeFileSync(file, original.replace(filtro, nuevo));
  verificar(root, 2);
  verificar(root, 14);
  assert.throws(() => verificar(root, 15), /total de A/);
  fs.writeFileSync(file, original.replaceAll(filtro, nuevo));
  assert.throws(() => verificar(root, 14), /CSV de A/);
});

test('el evaluador exige recuperar las filas después de importar y no deja datos en el proyecto', t => {
  const root = fixture(t, '--persistencia', '--sin-skills');
  assert.throws(() => verificar(root, 12), /reabrir/);
  const file = path.join(root, 'registro.mjs');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('movimientos.push(...lote);',
    'movimientos.push(...lote); writeFileSync(archivo, JSON.stringify(movimientos));'));
  verificar(root, 12);
  assert.equal(execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' }).trim(), 'M registro.mjs');
});
