// The portable copy keeps the site's own pages. "?works" opens the page that the
// website serves as works.html, so links, hashes and history behave the same way.
(() => {
  const name = location.search.slice(1).split('&')[0];
  let page = offlinePages[name] || offlinePages.index;
  const inline = text => text.replace(/assets\/[\w./-]+\.(?:webp|woff2|svg|pdf|mp4)/g, path => offlineAssets[path] || path);
  window.offlineMedia = new Proxy({}, { get: (_, key) => typeof key !== 'string' ? undefined :
    key.endsWith('.mp4') ? offlineAssets['assets/clips/' + key] : offlineAssets['assets/work/' + key + '.webp'] || offlineAssets['assets/' + key + '.webp'] });
  const deferred = [];
  page = inline(page)
    .replace(/<link rel="stylesheet" href="([\w-]+\.css)">/g, (_, file) => '<style>' + inline(offlineCode[file]) + '</style>')
    .replace(/<script defer src="([\w-]+\.js)"><\/script>/g, (_, file) => { deferred.push(offlineCode[file]); return ''; })
    .replace(/<script src="([\w-]+\.js)"><\/script>/g, (_, file) => '<script>' + offlineCode[file] + '<\/script>')
    .replace('</body>', () => deferred.map(code => '<script>' + code + '<\/script>').join('\n') + '\n</body>');
  addEventListener('load', () => {
    document.open();
    document.write(page);
    document.close();
  });
})();
