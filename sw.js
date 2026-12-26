// Keeps the game on the phone so it opens without a connection. The page itself is fetched fresh when there is one.
const C = 'bonkler-20261226161210'
self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())))
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; const net = () => fetch(r).then(a => { if (a.ok) { const c = a.clone(); caches.open(C).then(k => k.put(r, c)) } return a }); e.respondWith(r.mode === 'navigate' ? net().catch(() => caches.match(r)) : caches.match(r).then(a => a || net())) })
