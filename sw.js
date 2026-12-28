// Only the directory refreshes automatically. Linked tools have separate scopes.
const prefix = 'webapp:' + self.registration.scope + ':';
const installed = prefix + 'directory';
const files = [
  './', './index.html', './style.css', './app.js', './directory-view.js', './manifest.webmanifest', './home-names.js',
  './manifest-zh-TW.webmanifest', './manifest-zh-CN.webmanifest', './manifest-ja.webmanifest',
  './manifest-ko.webmanifest', './manifest-es.webmanifest', './manifest-pt.webmanifest',
  './manifest-fr.webmanifest', './manifest-de.webmanifest', './manifest-it.webmanifest',
  './manifest-ru.webmanifest', './manifest-tr.webmanifest', './manifest-ar.webmanifest',
  './manifest-hi.webmanifest', './manifest-bn.webmanifest', './manifest-id.webmanifest',
  './manifest-vi.webmanifest', './manifest-th.webmanifest',
  './version.js', './startup.js', ...'en zh-TW zh-CN ja ko es pt fr de it ru tr ar hi bn id vi th'.split(' ').map(code => './i18n/' + code + '.json'), './site.js', './download.js', './versions.js', './offline.html', './LICENSE',
  './icons/app-180.png', './icons/app-192.png', './icons/app-512.png'
];

async function versionOf(response) {
  if (!response?.ok) throw Error('Missing version');
  const match = /^const RELEASE = 'v(\d+)';$/.exec((await response.text()).trim());
  if (!match) throw Error('Invalid version');
  return Number(match[1]);
}

// Cache.addAll replaces the batch atomically. A failed download leaves the old files intact.
function installFiles(cache) {
  return cache.addAll(files.map(url => new Request(url, {cache:'reload'})));
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(installed).then(async cache => {
    // The previous worker may have updated version.js using its shorter file list.
    const present = await Promise.all(files.map(async url => !!(await cache.match(url))));
    if (!present.every(Boolean)) await installFiles(cache);
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const migrating = keys.includes(prefix + 'manual');
    await self.clients.claim();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== installed)
      .map(key => caches.delete(key)));
    // Legacy directory pages have no auto-check code. Move them to the new
    // shell once, after the complete bundle is cached. Never navigate a tool.
    if (migrating) {
      const pages = await self.clients.matchAll({type:'window'});
      const root = self.registration.scope;
      // A navigation can only finish after activation releases the fetch queue.
      for (const page of pages) {
        const url = page.url.split(/[?#]/)[0];
        if (url === root || url === root + 'index.html') {
          page.navigate(page.url).catch(() => {});
        }
      }
    }
  })());
});

async function checkAndUpdate() {
  const cache = await caches.open(installed);
  const current = await versionOf(await cache.match('./version.js'));
  const latest = await versionOf(await fetch('./version.js', {cache:'no-store'}));
  if (latest <= current) return current;
  await installFiles(cache);
  return versionOf(await cache.match('./version.js'));
}

// Multiple tabs share one directory check.
let pending;
self.addEventListener('message', event => {
  const port = event.ports[0];
  if (event.data !== 'check-and-update' || !port) return;
  pending ??= checkAndUpdate().finally(() => { pending = null; });
  event.waitUntil(pending.then(n => port.postMessage(n), () => port.postMessage(null)));
});

// Only a page that uses the history menu requests this script. Repair the
// missing entry in its own cache, without installing a different release.
async function fetchHistoryScript(cache) {
  const response = await fetch('./versions.js', {cache:'no-store'});
  if (response.status === 200 && !response.redirected &&
      /^(text|application)\/(java|ecma)script\b/i.test(response.headers.get('Content-Type'))) {
    try { await cache.put('./versions.js', response.clone()); }
    catch { /* A full cache must not prevent online use. */ }
  }
  return response;
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(installed).then(async cache => {
    const hit = await cache.match(event.request, {ignoreSearch:true});
    if (!hit && event.request.url.split('?')[0] === self.registration.scope+'versions.js')
      return fetchHistoryScript(cache);
    if (!hit) return fetch(event.request);
    // A soft reload can reuse scripts from the renderer even after Cache Storage changed.
    if (!['script','style'].includes(event.request.destination)) return hit;
    const headers = new Headers(hit.headers);
    headers.set('Cache-Control', 'no-store');
    headers.delete('Content-Encoding');
    headers.delete('Content-Length');
    return new Response(hit.body, {headers});
  }));
});
