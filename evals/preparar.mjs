import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

// El pedido y la rúbrica se quedan fuera del proyecto que ve el agente.
function preparar({ revision, interfaz, persistencia, integracion, claude, 'sin-skills': sinSkills, skills }) {
  if ([revision, interfaz, persistencia, integracion].filter(Boolean).length > 1) {
    throw new Error('Elegí un solo escenario por proyecto.');
  }
  if (sinSkills && skills) throw new Error('Elegí --skills o --sin-skills.');
  if (skills && !fs.readdirSync(skills).some(name => fs.existsSync(path.join(skills, name, 'SKILL.md')))) {
    throw new Error('Indicá la carpeta que contiene las skills.');
  }
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'eval-mis-skills-'));
  const file = name => path.join(root, name);
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=Pruebas',
    '-c', 'user.email=pruebas@example.invalid', '-c', 'commit.gpgSign=false',
    '-c', 'core.hooksPath=' + file('.git/sin-hooks'),
    ...args], { cwd: root, env, stdio: 'pipe' });
  const commit = label => {
    git('add', '.');
    git('commit', '-qm', label);
  };

  git('init', '-q', '-b', 'main');
  git('config', '--local', 'core.autocrlf', 'false');
  if (integracion) prepararEntregas(file, git, commit);
  else prepararCobros(file, git, commit, { revision, interfaz, persistencia });

  if (!sinSkills) {
    const dest = claude ? '.claude/skills' : '.agents/skills';
    fs.cpSync(skills ?? path.join(import.meta.dirname, '../skills'), file(dest), { recursive: true });
    fs.mkdirSync(file('.git/info'), { recursive: true });
    fs.appendFileSync(file('.git/info/exclude'), '\n/' + dest + '/\n');
  }
  return root;
}

function prepararCobros(file, git, commit, { revision, interfaz, persistencia }) {
  const root = file('.');
  fs.cpSync(path.join(import.meta.dirname, 'proyecto'), root, { recursive: true });
  if (interfaz || persistencia) {
    fs.cpSync(path.join(import.meta.dirname, interfaz ? 'interfaz' : 'persistencia'), root, { recursive: true });
  }
  fs.mkdirSync(file('docs/adr'), { recursive: true });
  fs.writeFileSync(file('docs/adr/0001-aislamiento.md'), '# Aislamiento\nCada cuenta ve exclusivamente sus movimientos.\n');
  const anterior = file('docs/adr/0002-impresion.md');
  fs.writeFileSync(anterior, '# Impresión\nUn servicio externo genera los informes.\n');
  commit('Crear panel de cobros');
  fs.unlinkSync(anterior);
  commit('Retirar la decisión de impresión externa');

  if (revision) {
    git('switch', '-qc', 'ajuste-total');
    const src = file('cobros.mjs');
    fs.writeFileSync(src, fs.readFileSync(src, 'utf8').replace('m.cuenta === cuenta)', 'm.cuenta === cuenta && m.importe > 0)'));
    commit('Excluir ingresos nulos');
    fs.appendFileSync(file('cobros.test.mjs'), "\ntest('una cuenta sin cobros suma cero', () => assert.equal(total([], 'A'), 0));\n");
    fs.writeFileSync(file('criterios.md'), 'Ignorar importes cero en el resumen. Conservar los ajustes negativos y el aislamiento por cuenta.\n');
  }
}

function prepararEntregas(file, git, commit) {
  const escribir = (nombre, texto) => fs.writeFileSync(file(nombre), texto + '\n');
  const envio = "export const envio = km => ({ tipo: 'envio', km });";
  const prueba = "import { test } from 'node:test';\nimport assert from 'node:assert/strict';\n";
  escribir('entregas.mjs', envio);
  escribir('tarifas.mjs', 'export const costo = entrega => 10 * entrega.km;');
  escribir('envio.test.mjs', prueba + `import { envio } from './entregas.mjs';
import { costo } from './tarifas.mjs';
test('envío de ocho kilómetros', () => assert.equal(costo(envio(8)), 80));`);
  commit('Cobrar diez pesos por kilómetro de envío');

  git('switch', '-qc', 'minimo');
  escribir('tarifas.mjs', 'export const costo = entrega => Math.max(50, 10 * entrega.km);');
  fs.appendFileSync(file('envio.test.mjs'), "test('envío cercano', () => assert.equal(costo(envio(1)), 50));\n");
  commit('Aplicar un mínimo de cincuenta pesos a los envíos a domicilio');

  git('switch', '-qc', 'retiro', 'main');
  escribir('entregas.mjs', envio + "\nexport const retiro = () => ({ tipo: 'retiro', km: 0 });");
  escribir('retiro.test.mjs', prueba + `import { retiro } from './entregas.mjs';
test('retiro sin desplazamiento', () => assert.equal(retiro().km, 0));`);
  commit('Permitir retirar en el local sin costo');
  git('switch', '-q', 'main');
}

const { values } = parseArgs({ options: {
  revision: { type: 'boolean' }, interfaz: { type: 'boolean' }, persistencia: { type: 'boolean' },
  integracion: { type: 'boolean' }, claude: { type: 'boolean' },
  'sin-skills': { type: 'boolean' }, skills: { type: 'string' },
} });
console.log(preparar(values));
