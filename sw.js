// App dibuka terus daripada simpanan peranti; versi baharu dimuat turun di belakang.
// Rekod kewangan tidak disimpan di sini. Tukar V bagi setiap keluaran, dan ASET hanya jika gambar atau fon berubah.
const V = 'mystashes-v8', ASET = 'mystashes-aset-1';
const F = ['./', 'manifest.json', 'logo.svg', 'negara.js', 'qr.js'];
const A = ["onest.woff2", "onest-ext.woff2", "bendera.webp", "ikon-192.png", "ikon-180.png", "ik-ac.webp", "ik-rumah.webp", "ik-wifi.webp", "ik-api.webp", "ik-topi.webp", "ik-air.webp", "ik-jalan.webp", "ik-kereta.webp", "ik-servis.webp", "ik-beg.webp", "ik-video.webp", "ik-pin.webp", "ik-tadika.webp", "ik-cop.webp", "ik-web.webp", "ik-rtk.webp", "ik-rtm.webp", "ik-motor.webp", "ik-kecemasan.webp", "ik-umrah.webp", "ik-balang.webp", "ik-gaji.webp", "ik-koin.webp", "ik-carta.webp", "ik-kerja.webp", "ik-hadiah.webp", "ik-hati.webp", "ik-pesawat.webp", "ik-makan.webp", "ik-buku.webp", "ik-laptop.webp", "ik-cincin.webp", "ik-minyak.webp", "ik-sukan.webp", "ik-baju.webp", "ik-telefon.webp"];
const muat = u => new Request(u, { cache: 'reload' });
self.addEventListener('install', e => e.waitUntil((async () => {
  const kunci = await caches.keys(), bahasa = new Set();
  for (const k of kunci) if (k.startsWith('mystashes-v')) for (const r of await (await caches.open(k)).keys()) { const m = r.url.match(/bahasa-\w+\.json/); if (m) bahasa.add(m[0]); }
  await (await caches.open(V)).addAll([...F, ...(bahasa.size > 3 ? [] : bahasa)].map(muat));
  await self.skipWaiting();
})()));
const isiAset = async () => { const c = await caches.open(ASET), ada = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').pop())); await Promise.allSettled(A.filter(f => !ada.has(f)).map(f => c.add(muat(f)))); };
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('mystashes-') && k !== V && k !== ASET) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'aset') e.waitUntil(isiAset()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/sw.js')) return;
  const nav = e.request.mode === 'navigate', nama = u.pathname.split('/').pop(), k = A.includes(nama) ? ASET : V;
  e.respondWith((async () => {
    const c = await caches.open(k), ada = await c.match(nav ? './' : e.request, { ignoreSearch: true });
    if (ada) return ada;
    const r = await fetch(e.request);
    if (r.ok && !nav) e.waitUntil(c.put(u.origin + u.pathname, r.clone()));
    return r;
  })());
});
