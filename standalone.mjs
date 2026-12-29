// One HTML file that opens without a server. It carries every page, script and image
// once; src/offline.js puts the requested page together when the file opens.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { stories } from './src/board.mjs';
const base = 'dist/';
const read = f => fs.readFileSync(base+f,'utf8');
const types = {pdf:'application/pdf',mp4:'video/mp4',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'};
const names = ['index','works','about',...stories.map(s => s.slug)];
const link = new RegExp('\\b('+names.join('|')+')\\.html\\b','g');

const pages = {}, code = {}, assets = {};
for (const name of names) {
  pages[name] = read(name+'.html')
    .replace(/ *<link rel="preload"[^>]+>\s*/g,'\n')
    .replace(/href="assets\/work\/([\w-]+)\.webp"/g,'href="#view/$1"')
    .replace(/\.html\?box/g,'.html&box')
    .replace(link,'?$1');
  for (const [,file] of pages[name].matchAll(/(?:src|href)="([\w-]+\.(?:js|css))"/g)) {
    code[file] ??= read(file)
      .replace('assets/work/${key}.webp','${offlineMedia[key]}')
      .replace('assets/${p.id}.webp','${offlineMedia[p.id]}')
      .replace(link,'?$1');
    assert(!/<\/(?:script|style)/i.test(code[file]),file);
  }
}
function pack(path) {
  const type = types[path.split('.').pop()];
  if (type) assets[path] ??= 'data:'+type+';base64,'+fs.readFileSync(base+path).toString('base64');
}
for (const text of [...Object.values(pages),...Object.values(code)]) {
  assert(!/\.html\b/.test(text.replace(/https?:[^"'\s]+/g,'')),'Page link left behind');
  for (const [path] of text.matchAll(/assets\/[\w./-]+\.(?:webp|woff2|svg|pdf|mp4)/g)) pack(path);
}
for (const folder of ['assets/work','assets/clips']) if (fs.existsSync(base+folder)) for (const file of fs.readdirSync(base+folder)) pack(folder+'/'+file);
for (const id of ['moru','yeon','sono','stride']) if (fs.existsSync(base+'assets/'+id+'.webp')) pack('assets/'+id+'.webp');

const licenses = ['Inter','Signature','Pretendard','JetBrainsMono'].map(name => read('assets/'+name+'-OFL.txt')).join('\n');
const text = value => JSON.stringify(value).replaceAll('<','\\u003c');
const script = 'const offlinePages='+text(pages)+',offlineCode='+text(code)+',offlineAssets='+text(assets)+';\n'+fs.readFileSync('src/offline.js','utf8');
new Function(script);
const title = pages.index.match(/<title>.*?<\/title>/)[0];
const html = '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'+title+'\n<style>html{background:#000}</style>\n</head>\n<body>\n<script>\n'+script+'\n</script>\n<!--\n'+licenses.replaceAll('--','—')+'\n-->\n</body>\n</html>\n';
const out = process.argv[2] || '.build/Jung-Young-Il-Portfolio.html';
fs.writeFileSync(out,html);
console.log('Embedded '+names.length+' pages, '+Object.keys(assets).length+' assets and font licenses in '+(html.length/1048576).toFixed(1)+' MB.');
