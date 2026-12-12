// Service worker for the Friendsmas host app (host.html). Keeps it opening fast and working on patchy Wi-Fi.
var V = 'fmh-20261212181952';
var CORE = ['host.html', 'host-manifest.json', 'host-icon-180.png', 'host-icon-192.png', 'host-icon-512.png', 'title-secret-santa.png', 'title-the-games.png', 'title-secret-santa-es.png', 'title-the-games-es.png'];
self.addEventListener('install', function (e) {
  // each file on its own, so one missing file doesn't stop the rest being saved
  e.waitUntil(caches.open(V).then(function (c) { return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('fmh-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var url = new URL(r.url);
  // songs stream straight from the site (Safari needs partial responses for audio)
  if (r.destination === 'audio' || /\.mp3$/i.test(url.pathname) || r.headers.has('range')) return;
  // the page itself: newest version when online, saved copy when not
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) {
      var copy = res.clone(); caches.open(V).then(function (c) { c.put('host.html', copy); }); return res;
    }).catch(function () { return caches.match('host.html'); }));
    return;
  }
  var mine = url.origin === self.location.origin, fonts = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !fonts) return;
  e.respondWith(caches.match(r).then(function (hit) {
    var net = fetch(r).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) { var copy = res.clone(); caches.open(V).then(function (c) { c.put(r, copy); }); }
      return res;
    });
    return hit || net;
  }));
});
