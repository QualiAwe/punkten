// Punkten – service worker: gör att appen startar utan täckning.
// Höj VERSION när appen uppdateras så att mobilerna hämtar nya filer.
const VERSION = 'punkten-v26';
// Ortnamn och vatten sparas i en egen cache som ligger kvar mellan versioner (så att områden finns kvar offline efter en uppdatering)
const DATA = 'punkten-data';
const FILES = ['./', './index.html', './punkten.webmanifest', './icon-v3-192.png', './icon-v3-512.png', './apple-touch-icon-v3.png',
  './fonts/roboto-bold.woff', './fonts/punktensans-regular.woff', './fonts/punktensans-bold.woff'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== DATA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Nätet först (så att uppdateringar syns direkt när det finns täckning), cachen som reserv offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok){
        const copy = res.clone(), p = new URL(req.url).pathname;
        caches.open(/\/(ortnamn|vatten)\//.test(p) ? DATA : VERSION).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
