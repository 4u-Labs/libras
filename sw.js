/*
 * Copyright (C) 2026 Fabiano Braga // 4u-Labs (4u.ia.br)
 * Licensed under GNU AGPL-3.0
 */
const CACHE_NAME = 'librasfacil-4ulabs-v51';
const OFFLINE_ASSETS = [
  './',
  './index.php',
  './landing.php',
  './style.css',
  './experience.css',
  './experience.js',
  './user-library.js',
  './curriculum.js',
  './sign-renderer.js',
  './evaluator.js',
  './vision.js',
  './app.js',
  './assets/signs-2d/manifest.json',
  './manifest.json',
  './favicon.ico',
  './favicon-16x16.png',
  './favicon-32x32.png',
  './icon.webp',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_ASSETS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k.startsWith('librasfacil-4ulabs-') && k !== CACHE_NAME).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Session tokens and support reports must never enter the offline cache.
  if (url.pathname.endsWith('/report.php')) return;
  if (url.pathname.endsWith('.vrm')) return;

  const fetchInit = event.request.mode === 'navigate' || url.pathname.endsWith('/3d/index.html')
    ? { cache: 'no-cache' }
    : undefined;

  event.respondWith(
    fetch(event.request, fetchInit)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
