// App dibuka terus daripada simpanan peranti; versi baharu dimuat turun di belakang.
// Rekod kewangan tidak disimpan di sini. Tukar V bagi setiap keluaran, dan ASET hanya jika gambar atau fon berubah.
const V = 'mystashes-v17', ASET = 'mystashes-aset-1';
const F = ['./', 'manifest.json', 'logo.svg', 'negara.js', 'qr.js'];
const A = ["onest.woff2", "onest-ext.woff2", "bendera.webp", "ikon-192.png", "ikon-180.png", "ik-ac.webp", "ik-rumah.webp", "ik-wifi.webp", "ik-api.webp", "ik-topi.webp", "ik-air.webp", "ik-jalan.webp", "ik-kereta.webp", "ik-servis.webp", "ik-beg.webp", "ik-video.webp", "ik-pin.webp", "ik-tadika.webp", "ik-cop.webp", "ik-web.webp", "ik-rtk.webp", "ik-rtm.webp", "ik-motor.webp", "ik-kecemasan.webp", "ik-umrah.webp", "ik-balang.webp", "ik-gaji.webp", "ik-koin.webp", "ik-carta.webp", "ik-kerja.webp", "ik-hadiah.webp", "ik-hati.webp", "ik-pesawat.webp", "ik-makan.webp", "ik-buku.webp", "ik-laptop.webp", "ik-cincin.webp", "ik-minyak.webp", "ik-sukan.webp", "ik-baju.webp", "ik-telefon.webp", "ik-zakat.webp", "ik-niaga.webp", "ik-korban.webp", "ik-aqiqah.webp", "ik-sedekah.webp", "ik-fitrah.webp", "ik-masjid.webp", "ik-quran.webp", "ik-raya.webp", "ik-ramadan.webp", "ik-emas.webp"];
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
/* notifikasi peringatan: teks dibina di sini mengikut bahasa peranti */
self.addEventListener('push', e => e.waitUntil((async () => {
  let d = {}; try { d = e.data.json(); } catch {}
  let K = {};
  if (/^[a-z]{2}$/.test(d.l || '') && d.l !== 'ms') try { K = await ((await caches.match('bahasa-' + d.l + '.json')) || (await fetch('bahasa-' + d.l + '.json'))).json(); } catch {}
  const t = (k, a) => (K[k] || k).replace('{0}', a), lok = ({ ms: 'ms-MY', en: 'en-GB', zh: 'zh-CN', hi: 'hi-IN', es: 'es-ES', ar: 'ar', fr: 'fr-FR', bn: 'bn-BD', pt: 'pt-BR', ur: 'ur-PK' }[d.l] || 'ms-MY') + '-u-nu-latn';
  let isi = t('Notifikasi MyStashes berfungsi.');
  if (d.d) {
    const D = new Date(d.d), tr = D.toLocaleDateString(lok, { day: 'numeric', month: 'long', year: 'numeric' }), kini = new Date();
    isi = D.toDateString() === kini.toDateString() ? t('Perlu dibayar hari ini, {0}', D.toLocaleTimeString(lok, { hour: 'numeric', minute: '2-digit' })) : D < kini ? t('Belum ditanda dibayar. Tarikh asal {0}', tr) : t('Perlu dibayar pada {0}', tr);
    if (D - kini < 6e5) try { await self.navigator.setAppBadge?.(1); } catch {}
  }
  await self.registration.showNotification(d.n || 'MyStashes', { body: isi, icon: 'ikon-192.png', badge: 'ikon-192.png', tag: d.i ? 'ingat-' + d.i : 'uji', renotify: true, requireInteraction: !!d.i, dir: d.l === 'ar' || d.l === 'ur' ? 'rtl' : 'ltr', data: { i: d.i || '' } });
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const i = String(e.notification.data?.i || '');
  e.waitUntil((async () => {
    const w = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0];
    if (w) { await w.focus(); if (i) w.postMessage({ ingat: i }); } else await self.clients.openWindow('./' + (i ? '#ingat=' + i : ''));
  })());
});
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
