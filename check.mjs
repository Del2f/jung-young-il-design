import { readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { strict as assert } from 'node:assert';

const read = name => readFileSync('dist/' + name, 'utf8');
const html = read('index.html');
const css = read('style.css');
const projects = read('projects.js');
const refs = new Set();
for (const [, path] of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
  if (path.startsWith('#')) assert(html.includes('id="' + path.slice(1) + '"'), path);
  else if (!/^[a-z]+:/i.test(path)) refs.add(path);
}
for (const [, path] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
  if (!/^[a-z]+:/i.test(path)) refs.add(path);
}
const ids = [...projects.matchAll(/\bid\s*:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
assert(ids.length && new Set(ids).size === ids.length, 'Check project IDs');
for (const id of ids) refs.add('assets/' + id + '.webp');
for (const path of refs) {
  assert(!path.startsWith('/') && !path.includes('..'), path);
  const file = 'dist/' + path.split(/[?#]/)[0];
  const stat = statSync(file);
  assert(stat.isFile() && stat.size, path);
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', file]);
}
console.log('Verified ' + refs.size + ' local files and ' + ids.length + ' projects.');
