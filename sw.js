/* Tarmo service worker: keeps the app shell available offline.
   App files are network-first (so updates arrive), libraries and fonts cache-first.
   Supabase API calls are never cached. */
const VERSION = 'tarmo-v1';
const SHELL = ['/', '/index.html', '/app.js', '/config.js', '/manifest.webmanifest', '/icon-192.png?c=2', '/icon-512.png?c=2', '/icon-maskable-192.png?c=2', '/icon-maskable-512.png?c=2', '/apple-touch-icon.png?c=2',
  'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Hanken+Grotesk:wght@500&display=swap', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co') || url.hostname.endsWith('supabase.in')) return;
  const sameOrigin = url.origin === self.location.origin;
  if (sameOrigin) {
    /* only the app itself is the offline start page: other pages (e.g. /privacy.html) are passed straight through */
    if (req.mode === 'navigate' && !/^\/(index\.html)?$/.test(url.pathname)) { e.respondWith(fetch(req).catch(() => caches.match('/index.html'))); return; }
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? '/index.html' : req, copy)); } return res; })
      .catch(() => caches.match(req.mode === 'navigate' ? '/index.html' : req).then(r => r || caches.match('/index.html'))));
    return;
  }
  if (/jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
  }
});
self.addEventListener('push', e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (_) { m = { title: 'Tarmo', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(m.title || 'Tarmo', { body: m.body || '', icon: '/icon-192.png?c=2', badge: '/favicon-48.png?c=2', tag: m.id || 'tarmo', data: { url: m.url || '/' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(x => 'focus' in x); if (c) { c.navigate && c.navigate(url).catch(() => {}); return c.focus(); } return self.clients.openWindow(url); }));
});
