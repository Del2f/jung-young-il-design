import { readFileSync, statSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';

const read = name => readFileSync('dist/' + name, 'utf8');
import { scope } from './src/stories.mjs';
import { cuts } from './src/collections.mjs';
import { stories, frames, total } from './src/board.mjs';

for (const {key, spans, frames, from} of cuts) {
  assert(spans.every(n=>Number.isInteger(n) && n>0),key);
  assert.equal(spans.reduce((sum,n)=>sum+n,0),frames,'Cut duration mismatch: '+key);
  assert(from>=0 && from*30<frames,key);
}

const html = read('index.html');
const refs = new Set();
const scripts = [...read('works.html').matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
const data = ['concepts.js', 'media.js', 'work.js'];
if (total) for (const file of data) {
  assert(scripts.includes(file) && scripts.indexOf(file) < scripts.indexOf('projects.js'), file);
}
const { projects, studies, processExamples, media } = runInNewContext(
  data.map(file => readFileSync('src/data/' + file, 'utf8')).join('\n') + '\n;({projects,studies,processExamples,media})', {}, {timeout:1000}
);
const all = [...projects,...studies];
const projectIds = new Set(all.map(p=>p.id));
assert(projects.length && projectIds.size === all.length, 'Check project IDs');
for (const p of all) assert(/^[a-z0-9-]+$/.test(p.id), p.id);
const pages = new Map(['index.html','works.html','about.html'].map(file => [file, read(file)]));
for (const {slug, parts} of stories) {
  assert(pages.get('works.html').includes('href="'+slug+'.html"'), 'Missing story link: '+slug);
  assert(scope[slug] && read(slug+'.html').includes(scope[slug]), 'Missing role: '+slug);
  const page = read(slug+'.html');
  assert(page.includes('data-story="'+slug+'"'), slug);
  assert.equal([...page.matchAll(/<section class="chapter"/g)].length,parts.length,slug);
  assert(parts.every(part => part.short && part.title && part.body && part.art.length), slug);
  pages.set(slug+'.html',page);
}

for (const [file,page] of pages) {
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length,new Set(ids).size,'Duplicate element id in '+file);
  for (const [,target] of page.matchAll(/aria-controls="([^"]+)"/g)) {
    assert(ids.includes(target), 'Missing control target in '+file+': '+target);
  }
  assert.equal((page.match(/<h1\b/g)||[]).length,1,file);
  for (const [, path] of page.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
    if (path.startsWith('#project/')) assert(projectIds.has(path.slice(9)),path);
    else if (path.startsWith('#')) assert(ids.includes(path.slice(1)),path);
    else if (path.startsWith('works.html#view/')) assert(media[path.slice(16)],path);
    else if (!/^[a-z]+:/i.test(path)) {
      const [target,anchor] = path.split('#');
      if (anchor) assert(pages.get(target)?.includes('id="'+anchor+'"'),path);
      refs.add(target);
    }
  }
  for (const [tag,key] of page.matchAll(/<img [^>]*src="assets\/work\/([\w-]+)\.webp"[^>]*>/g)) {
    assert(media[key] && /\salt(?:=|\s|>)/.test(tag),file+' '+key);
    const [width,height] = media[key];
    assert(tag.includes('width="'+width+'"') && tag.includes('height="'+height+'"'),tag);
  }
}
for (const css of [...refs].filter(p=>p.endsWith('.css'))) {
  for (const [, path] of read(css).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
    assert(!/^[a-z]+:/i.test(path), 'Use a local asset: '+path);
    refs.add(path);
  }
}
assert(html.includes('src="home.js"') && html.includes('src="galaxy.js"'),'Home scripts');
for (const target of ['about.html','about.html#career','about.html#gear','mailto:thanks6@naver.com',...total ? ['works.html'] : []]) assert(html.includes('href="'+target+'"'),target);
for (const [,id] of pages.get('works.html').matchAll(/data-zone="([\w-]+)" aria-labelledby/g)) assert(html.includes('href="works.html#zone-'+id+'"'),id);
const pdf = readFileSync('dist/assets/Jung-Young-Il-Application.pdf').toString('latin1');
assert(pdf.startsWith('%PDF-') && (pdf.match(/\/Type\s*\/Page\b/g)||[]).length===12,'Check application PDF');
const used = new Set();
for (const page of pages.values()) {
  for (const [,key] of page.matchAll(/(?:src|poster|href)="assets\/work\/([\w-]+)\.webp"/g)) asset(key);
  for (const [,key] of page.matchAll(/<video [^>]*src="assets\/clips\/([\w-]+)\.mp4"/g)) {
    assert(media[key] && readFileSync('dist/assets/clips/'+key+'.mp4').toString('ascii',4,8)==='ftyp', key);
  }
}
function asset(key) {
  assert(Object.hasOwn(media,key), 'Unknown image: '+key);
  const path='assets/work/'+key+'.webp';
  const buf=readFileSync('dist/'+path);
  assert.equal(buf.toString('ascii',8,12),'WEBP',path);
  const type=buf.toString('ascii',12,16);
  let w, h;
  if (type === 'VP8 ') {
    w=buf.readUInt16LE(26)&16383;
    h=buf.readUInt16LE(28)&16383;
  } else if (type === 'VP8X') {
    w=buf.readUIntLE(24,3)+1;
    h=buf.readUIntLE(27,3)+1;
  } else if (type === 'VP8L') {
    const bits=buf.readUInt32LE(21);
    w=(bits&16383)+1;
    h=((bits>>>14)&16383)+1;
  }
  assert.deepEqual([w,h],Array.from(media[key]),'Wrong dimensions: '+path);
  used.add(key);
  refs.add(path);
}
if (total) {
for (const p of studies) refs.add('assets/'+p.id+'.webp');
for (const p of projects) {
  assert(p.role && p.label && p.brief && p.cover.length && p.blocks.length,p.id);
  p.cover.forEach(asset);
  for (const block of p.blocks) {
    assert(block.title && block.copy && block.images.length,p.id);
    const pair = block.layout === 'screen';
    if (pair) assert(p.device && block.images.length % 2 === 0,p.id);
    if (block.choices) {
      assert(block.choices.length * (pair ? 2 : 1) === block.images.length && block.choices.every(Boolean),p.id);
      assert.equal(new Set(block.choices).size, block.choices.length, p.id);
    } else if (pair) assert.equal(block.images.length,2,p.id);
    for (const [key,alt,caption] of block.images) {
      assert(alt && caption,key);
      asset(key);
    }
  }
  for (const [text,url] of p.links||[]) assert(text && new URL(url).protocol==='https:',url);
}
for (const [,id] of pages.get('about.html').matchAll(/data-sample="([^"]+)"/g)) {
  const sample=processExamples[id];
  assert(sample && sample.text && sample.title,id);
  for (const [key,alt] of sample.images) {
    assert(alt,key);
    asset(key);
  }
}
// The board shows every image once, each with its own thumbnail.
const pieces = [...pages.get('works.html').matchAll(/<a class="shot" href="assets\/work\/([\w-]+)\.webp" data-key="([\w-]+)"/g)];
assert.equal(pieces.length,total,'Board image count');
assert.equal(new Set(pieces.map(m=>m[2])).size,pieces.length,'Repeated board image');
for (const [,file,key] of pieces) assert(file===key && refs.has('assets/thumbs/'+key+'.webp'),key);
} else {
  // Nothing on show: no work, page or script of one may be left where the site is served from.
  for (const [file,page] of pages) assert(!/works\.html|assets\/(?:work|clips|thumbs)\/|#project\//.test(page),'Work left in '+file);
  for (const path of ['work.js','media.js','concepts.js','projects.js','assets/work','assets/clips','assets/thumbs']) assert(!existsSync('dist/'+path),path);
  assert.deepEqual(readdirSync('dist').filter(f=>f.endsWith('.html')).sort(),['about.html','index.html','works.html']);
}
for (const name of ['Inter','Signature','Pretendard','JetBrainsMono']) refs.add('assets/'+name+'-OFL.txt');
for (const path of refs) {
  assert(!path.startsWith('/') && !path.includes('..'), path);
  const file = 'dist/' + path.split(/[?#]/)[0];
  const stat = statSync(file);
  assert(stat.isFile() && stat.size, path);
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', file]);
}
console.log('Verified '+pages.size+' pages, '+refs.size+' local files, '+frames.length+' works on show with '+total+' images.');
