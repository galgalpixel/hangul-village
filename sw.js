// 한 번 열어 두면 인터넷 없이도 열린다. 저장본을 먼저 보여 주고, 뒤에서 새 버전을 받아 다음에 열 때 쓴다.
const NAME = 'hangul-village-v4';
const FONT = 'https://fonts.googleapis.com/css2?family=Jua&display=swap';
const FILES = ['./', 'village.js', 'art.js', 'voice.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await fetch(FONT, { mode: 'no-cors' }).then(r => c.put(FONT, r)).catch(() => {});
  await self.skipWaiting();
})()));

// 같은 주소(github.io)에 있는 다른 앱의 저장본은 건드리지 않는다
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('hangul-village-') && k !== NAME) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  const ours = u.origin === location.origin, font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (q.method !== 'GET' || !(ours || font)) return;
  const live = (async () => {
    const r = await (ours ? fetch(q.url, { cache: 'no-cache' }) : fetch(q));
    if (r.ok || r.type === 'opaque') await (await caches.open(NAME)).put(q, r.clone());
    return r;
  })();
  e.waitUntil(live.catch(() => {}));
  e.respondWith((async () => (await (await caches.open(NAME)).match(q, { ignoreSearch: ours })) || live)());
});
