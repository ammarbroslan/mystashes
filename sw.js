// Simpan paparan app untuk kegunaan luar talian. Rekod kewangan tidak disimpan di sini.
const V = 'mystashes-v7', F = ['./', 'index.html', 'ikon.js', 'manifest.json', 'logo.svg', 'negara.js', 'bendera.webp', 'ikon-192.png', 'ikon-180.png', 'qr.js', 'imbas.js', 'bahasa-en.json', 'bahasa-zh.json', 'bahasa-hi.json', 'bahasa-es.json', 'bahasa-ar.json', 'bahasa-fr.json', 'bahasa-bn.json', 'bahasa-pt.json', 'bahasa-ur.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mystashes-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(V).then(c => c.put(e.request, k))); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
