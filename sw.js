// Bump CACHE whenever you redeploy so devices pick up the new version.
const CACHE = 'cielab-vr-v29';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './aframe-assets/controllers/oculus/oculus-touch-controller-left.gltf',
  './aframe-assets/controllers/oculus/oculus-touch-controller-right.gltf',
  './aframe-assets/controllers/oculus/oculus-mr.png',
  './aframe-assets/controllers/oculus/oculus-color.png',
  './aframe-assets/controllers/oculus/oculus-touch-controller-gen2-left.gltf',
  './aframe-assets/controllers/oculus/oculus-touch-controller-gen2-right.gltf',
  './aframe-assets/controllers/oculus/oculus-touch-controller-v3-left.glb',
  './aframe-assets/controllers/oculus/oculus-touch-controller-v3-right.glb',
  './aframe-assets/controllers/meta/quest-touch-plus-left.glb',
  './aframe-assets/controllers/meta/quest-touch-plus-right.glb',
  './aframe-assets/controllers/meta/quest-touch-pro-left.glb',
  './aframe-assets/controllers/meta/quest-touch-pro-right.glb'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))
  );
});
