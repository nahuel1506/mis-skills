import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const validator = fileURLToPath(new URL('./validate-skills.mjs', import.meta.url));
const skill = 'skills/ejemplo/SKILL.md';
const config = 'skills/ejemplo/agents/openai.yaml';
const files = {
  [skill]: '---\nname: ejemplo\ndescription: Una prueba\ndisable-model-invocation: true\n---\n',
  [config]: 'interface:\n  display_name: Ejemplo\npolicy:\n  allow_implicit_invocation: false\n',
  'README.md': '| Skill | Uso | Invocación |\n| --- | --- | --- |\n| [$ejemplo](./skills/ejemplo/SKILL.md) | Prueba | Manual |\n',
};

// Ejecutar el mismo comando que CI sobre una colección mínima y descartable.
function check(t, overrides, expectedError) {
  const temp = fs.realpathSync(os.tmpdir());
  const root = fs.mkdtempSync(path.join(temp, 'mis-skills-test-'));
  t.after(() => {
    assert.equal(path.dirname(fs.realpathSync(root)), temp);
    fs.rmSync(root, { recursive: true });
  });
  for (const [name, value] of Object.entries({ ...files, ...overrides })) {
    const dest = path.join(root, name);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, value);
  }
  const result = spawnSync(process.execPath, [validator], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, expectedError ? 1 : 0, result.stderr || result.stdout);
  if (expectedError) assert.match(result.stderr, expectedError);
}

test('acepta YAML multilínea, CRLF y enlaces con código, e ignora ejemplos literales', t => {
  const body = '[`guía`](guia.md) y `[literal](ausente.md)`\n\n```md\n[`demo`](otro.md) `$otra`\n```';
  check(t, {
    [skill]: (files[skill].replace('Una prueba', '>\n  Primera línea\n  Segunda línea') + body).replaceAll('\n', '\r\n'),
    'skills/ejemplo/guia.md': 'Ejemplo',
  });
});

test('la invocación automática se puede configurar por omisión', t => {
  check(t, {
    [skill]: files[skill].replace('disable-model-invocation: true\n', ''),
    [config]: 'interface:\n  display_name: Ejemplo\n',
    'README.md': files['README.md'].replace('Manual', 'Auto'),
  });
});

test('una referencia interna puede volver a la raíz de la skill', t => {
  check(t, {
    [skill]: files[skill] + '[ejemplo](guias/ejemplo.md)',
    'skills/ejemplo/guias/ejemplo.md': '[volver](../SKILL.md#inicio) y [sitio](https://example.org/)',
  });
});

for (const [name, patch, reason] of [
  ['política comentada', { [config]: 'interface: {}\n# allow_implicit_invocation: false' }, /invocación/],
  ['política fuera de policy', { [config]: 'interface:\n  allow_implicit_invocation: false' }, /allow_implicit_invocation/],
  ['booleano entre comillas', { [config]: 'policy: { allow_implicit_invocation: "false" }' }, /booleano/],
  ['YAML inválido', { [skill]: files[skill].replace('Una prueba', 'texto: inválido') }, /YAML/],
  ['clave duplicada', { [config]: files[config] + 'policy: {}' }, /YAML/],
  ['descripción vacía', { [skill]: files[skill].replace('Una prueba', '"  "') }, /description/],
  ['enlace con texto de código', { [skill]: files[skill] + '[`guía`](rota.md)' }, /rota\.md/],
  ['referencia que se perdería al instalar la skill sola', { [skill]: files[skill] + '[guía](../../README.md)' }, /no portátil/],
  ['archivo local de la máquina del autor', { [skill]: files[skill] + '[guía](file:///tmp/guia.md)' }, /no portátil/],
  ['ruta absoluta de Windows', { [skill]: files[skill] + '[guía](C:/local/guia.md)' }, /no portátil/],
  ['skill inexistente en el flujo', { [skill]: files[skill] + 'Aplicá `$revisarr-codigo`.' }, /revisarr-codigo/],
  ['invocación directa sin prefijo', { [skill]: files[skill] + 'Aplicá `revisarr-codigo`.' }, /revisarr-codigo/],
  ['dependencia inexistente', { 'README.md': files['README.md'] + '\n| Si instalás… | Incluí también… |\n| --- | --- |\n| `ejemplo` | `ausente` |' }, /ausente/],
  ['ruta del catálogo equivocada', { 'README.md': files['README.md'].replace('./skills/ejemplo/SKILL.md', './README.md') }, /README/],
  ['referencia en una guía', { 'skills/ejemplo/guia.md': 'Usá la skill `inexistente`.' }, /inexistente/],
  ['modo distinto en el catálogo', { 'README.md': files['README.md'].replace('Manual', 'Auto') }, /README/],
  ['título sin fila en el catálogo', { 'README.md': '[$ejemplo](./skills/ejemplo/SKILL.md)' }, /README/],
]) {
  test('rechaza ' + name, t => check(t, patch, reason));
}
