// Nautic Online moved to /Ultranautic-hub/online/. This helper only clears the old saved copy of the game.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('funz-online-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
