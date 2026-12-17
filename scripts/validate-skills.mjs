#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { parse } from 'yaml';

const errors = [];
const skills = new Map();
const documents = new Map();
const read = file => fs.readFileSync(file, 'utf8');
const isMap = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function parseYaml(text, file) {
  try {
    const value = parse(text, { maxAliasCount: 0 });
    if (!isMap(value)) throw new Error('Se esperaba un mapa de campos');
    return value;
  } catch (err) {
    errors.push(`YAML inválido en ${file}: ${err.message}`);
    return {};
  }
}

function checkModeKey(obj, key, expectedPath, file, prefix = '') {
  if (!isMap(obj)) return;
  for (const [k, value] of Object.entries(obj)) {
    const location = prefix + k;
    if (k === key) {
      if (location !== expectedPath) errors.push(`${file}: ${key} debe estar en ${expectedPath}`);
      if (typeof value !== 'boolean') errors.push(`${file}: ${key} debe ser booleano`);
    }
    checkModeKey(value, key, expectedPath, file, location + '.');
  }
}

function register(file, text) {
  const name = path.basename(path.dirname(file));
  if (file !== `skills/${name}/SKILL.md` || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
    errors.push(`Ruta inválida: ${file}. Usá skills/<nombre>/SKILL.md, sin categorías.`);
    return;
  }
  const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!header) {
    errors.push(`Falta la cabecera en ${file}`);
    return;
  }
  const meta = parseYaml(header[1], file);
  if (meta.name !== name) errors.push(`${file}: 'name' debe coincidir con la carpeta '${name}'`);
  if (typeof meta.description !== 'string' || !meta.description.trim()) {
    errors.push(`${file}: falta una 'description' válida`);
  }
  checkModeKey(meta, 'disable-model-invocation', 'disable-model-invocation', file);
  const manual = meta['disable-model-invocation'] === true;
  skills.set(name, { file, mode: manual ? 'Manual' : 'Auto' });
  documents.set(file, text.slice(header[0].length));

  const config = `skills/${name}/agents/openai.yaml`;
  if (!fs.existsSync(config)) {
    errors.push(`Falta ${config}`);
    return;
  }
  const agent = parseYaml(read(config), config);
  if ('policy' in agent && !isMap(agent.policy)) errors.push(`${config}: 'policy' debe ser un mapa`);
  checkModeKey(agent, 'allow_implicit_invocation', 'policy.allow_implicit_invocation', config);
  if (manual !== (agent.policy?.allow_implicit_invocation === false)) {
    errors.push(`Desfase de invocación entre ${file} y ${config}`);
  }
}

function reference(name, file) {
  if (!skills.has(name)) errors.push(`${file}: referencia a una skill inexistente '${name}'`);
}

function checkLinks(file, tokens) {
  const skillDir = file.match(/^skills\/[^/]+/)?.[0];
  marked.walkTokens(tokens, token => {
    if (token.type === 'link' || token.type === 'image') {
      const href = token.href.split(/[?#]/)[0];
      if (skillDir && (/^file:/i.test(href) || path.win32.isAbsolute(href))) {
        errors.push(`Enlace no portátil en ${file}: ${token.href}`);
        return;
      }
      if (!href || /^[a-z][a-z0-9+.-]*:/i.test(href)) return;
      const target = path.resolve(path.dirname(file), href);
      if (skillDir && /^\.\.(?:[\\/]|$)/.test(path.relative(skillDir, target))) {
        errors.push(`Enlace no portátil en ${file}: ${token.href} queda fuera de la skill`);
      } else if (!fs.existsSync(target)) {
        errors.push(`Enlace roto en ${file}: ${token.href}`);
      }
    }
    // Las referencias nuevas usan $nombre. Conservá las formas directas del catálogo anterior.
    if (token.type === 'codespan' && /^\$[\w-]+$/.test(token.text)) {
      reference(token.text.slice(1), file);
    }
    for (const [i, part] of (token.tokens ?? []).entries()) {
      if (part.type !== 'codespan' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(part.text)) continue;
      const previous = token.tokens[i - 1]?.text ?? '';
      if (/\bskill\s+$/i.test(previous) || (part.text.includes('-') && /\baplicá\s+$/i.test(previous))) {
        reference(part.text, file);
      }
    }
  });
}

function checkCatalog(tokens) {
  const listed = new Set();
  for (const table of tokens.filter(t => t.type === 'table')) {
    const columns = table.header.map(h => h.text);
    if (columns[0] === 'Si instalás…') {
      marked.walkTokens([table], token => {
        if (token.type === 'codespan') reference(token.text, 'README.md');
      });
    }
    if (columns[0] !== 'Skill') continue;
    const mode = columns.indexOf('Invocación');
    for (const row of table.rows) {
      const link = row[0].tokens.find(token => token.type === 'link');
      const name = link?.text.slice(1);
      const skill = skills.get(name);
      if (!skill || link.text !== '$' + name || link.href !== './' + skill.file || listed.has(name)) {
        errors.push(`README.md: entrada de catálogo inválida o duplicada '${row[0].text}'`);
        continue;
      }
      if (row[mode]?.text !== skill.mode) errors.push(`README.md: '${name}' debe figurar como ${skill.mode}`);
      listed.add(name);
    }
  }
  for (const name of skills.keys()) {
    if (!listed.has(name)) errors.push(`README.md: falta '${name}' en el catálogo`);
  }
}

for (const entry of fs.readdirSync('skills', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
  const file = path.join(entry.parentPath, entry.name).replaceAll('\\', '/');
  if (entry.name === 'SKILL.md') register(file, read(file));
  else documents.set(file, read(file));
}
if (!skills.size) errors.push('No se encontraron skills en skills/<nombre>/SKILL.md');

documents.set('README.md', read('README.md'));
for (const [file, text] of documents) {
  const tokens = marked.lexer(text);
  checkLinks(file, tokens);
  if (file === 'README.md') checkCatalog(tokens);
}

if (errors.length) {
  console.error(`Validación fallida (${errors.length}):`);
  for (const error of errors) console.error('  - ' + error);
  process.exitCode = 1;
} else {
  console.log(`OK: ${skills.size} skills validadas (YAML, invocación, catálogo, referencias y enlaces).`);
}
