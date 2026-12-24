// Guarda o aplicativo no aparelho para abrir sem internet.
const V = 'recanto-__VERSAO__', ARQ = ['/', '/manifest.webmanifest', '/icone-180.png', '/icone-512.png'];
const pega = async () => {
  const c = await caches.open(V);
  await Promise.all(ARQ.map(async u => {
    const r = await fetch(u, { cache: 'reload' });
    if (!r.ok || r.redirected) throw Error(u);      // nunca guarda tela de login ou de erro
    await c.put(u, r);
  }));
};
self.addEventListener('install', e => e.waitUntil(pega().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? '/' : u.pathname;
  if (ARQ.includes(k)) e.respondWith(caches.open(V).then(c => c.match(k)).then(r => r || fetch(e.request)));
});
