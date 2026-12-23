import fs from 'node:fs';
import assert from 'node:assert/strict';
import { stories } from './src/stories.mjs';
const base = 'dist/';
const read = f=>fs.readFileSync(base+f,'utf8');
const url = file => 'data:'+({pdf:'application/pdf',mp4:'video/mp4',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'}[file.split('.').pop()])+';base64,'+fs.readFileSync(base+file).toString('base64');
let html=read('index.html');
// For the portable file each story remains a separate view with browser history.
const chapters = stories.map(({slug}) => {
  const article = read(slug+'.html').match(/<main class="story wrap"[\s\S]*?<\/main>/)[0];
  return article.replace('id="article"', 'id="story-'+slug+'" hidden');
});
html = html.replace('</main>', '</main>\n'+chapters.join('\n'))
  .replaceAll('href="assets/Jung-Young-Il-Application.pdf"', 'href="#download-pdf" data-download')
  .replaceAll('href="index.html#','href="#')
  .replace(/href="([\w-]+)\.html"/g,'href="#story-$1"')
  .replace(/src="assets\/work\/([\w-]+)\.webp"/g,'data-art="$1"');
html=html.replace(/poster="assets\/work\/([\w-]+)\.webp"/g,'data-poster="$1"')
  .replace(/src="assets\/clips\/([\w-]+)\.mp4"/g,'data-clip="$1"');
const scripts=[];
html=html.replace(/<script defer src="([^"]+)"><\/script>/g,(_,p)=>{scripts.push(read(p));return ''})
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,p)=>'<style>'+read(p)+'</style>')
  .replace(/ *<link rel="preload"[^>]+>\s*/g,'\n')
  .replace(/assets\/[\w.-]+\.(?:webp|woff2|svg)/g,path=>url(path));
const data={};
for (const p of ['assets','assets/work']) {
  for (const file of fs.readdirSync(base+p)) {
    if (!file.endsWith('.webp') || (p==='assets'&&!['moru','yeon','sono','stride'].includes(file.slice(0,-5)))) continue;
    data[file.slice(0,-5)] = url(p+'/'+file);
  }
}
for (const file of fs.readdirSync(base+'assets/clips')) {
  if (file.endsWith('.mp4')) data[file]=url('assets/clips/'+file);
}
data.book=url('assets/Jung-Young-Il-Application.pdf');
scripts.push(fs.readFileSync('src/offline.js','utf8'));
const js = scripts.join('\n;\n')
 .replace('assets/work/${key}.webp','${offlineMedia[key]}')
 .replace('assets/${p.id}.webp','${offlineMedia[p.id]}');
const licenses=['Inter','Signature','Pretendard'].map(name=>read('assets/'+name+'-OFL.txt')).join('\n');
const tag='<script>\nconst offlineMedia='+JSON.stringify(data)+';\n'+js+'\n</script>';
html=html.replace('</body>',()=>tag+'\n<!--\n'+licenses.replaceAll('--','—')+'\n-->\n</body>');
assert(!html.includes('src="assets/'));
assert(!html.includes('href="assets/'));
assert(!html.includes('url("assets/'));
assert(!html.includes('data:undefined'));
assert.equal((html.match(/href="#download-pdf" data-download/g)||[]).length,2);
assert(data.book.startsWith('data:application/pdf;base64,'));
assert(!html.includes('assets/Jung-Young-Il-Application.pdf'));
new Function(tag.slice(8,-9));
assert(!html.includes('.html"'));
fs.writeFileSync(process.argv[2] || '.build/Jung-Young-Il-Portfolio.html',html);
console.log('Embedded '+Object.keys(data).length+' gallery images, site assets and font licenses.');
