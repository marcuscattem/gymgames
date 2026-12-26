/* Modo offline do GymGames.
   Páginas e código: rede primeiro, cache como reserva (publicar uma versão nova nunca exige limpar cache).
   Figuras do Código: cache primeiro (não mudam). Tailwind e fontes: cache imediato, atualizado em segundo plano. */
const APP = "gymgames-app-v1", IMG = "gymgames-img-v1", CDN = "gymgames-cdn-v1";
const SHELL = [
  "./", "index.html", "fantasy_gymnastics_royale.html", "codigo-data.js", "quiz-video-catalog.js", "catalogo-movimentos.js",
  "extras/extras.js", "extras/extras.css", "vendor/ts-fsrs.umd.js", "vendor/minisearch.umd.js", "vendor/confetti.browser.js", "vendor/zzfx.js",
  "manifest.webmanifest", "icons/icon-192.png"
];
const CDN_HOSTS = ["cdn.tailwindcss.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    await (await caches.open(APP)).addAll(SHELL);
    // Sem o Tailwind o layout offline quebra; guarda já na primeira visita, sem impedir a instalação se falhar.
    try { const url = "https://cdn.tailwindcss.com/"; await (await caches.open(CDN)).put(url, await fetch(url, { mode: "no-cors" })); } catch (_) {}
    self.skipWaiting();
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keep = [APP, IMG, CDN];
    await Promise.all((await caches.keys()).filter((k) => k.startsWith("gymgames-") && !keep.includes(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirst(req) {
  const cache = await caches.open(APP), key = req.url.split(/[?#]/)[0]; // ?v= não cria cópias
  try {
    const res = await fetch(req);
    if (res.ok && !res.redirected) await cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key);
    if (hit) return hit;
    throw err;
  }
}
async function cacheFirst(req) {
  const cache = await caches.open(IMG), hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) await cache.put(req, res.clone());
  return res;
}
async function staleWhileRevalidate(e) {
  const cache = await caches.open(CDN), hit = await cache.match(e.request);
  const fresh = fetch(e.request).then(async (res) => { if (res.ok || res.type === "opaque") await cache.put(e.request, res.clone()); return res; });
  if (!hit) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return hit;
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (CDN_HOSTS.includes(url.hostname)) e.respondWith(staleWhileRevalidate(e));
  else if (url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  else if (url.pathname.includes("/codigo-img/")) e.respondWith(cacheFirst(e.request));
  else e.respondWith(networkFirst(e.request));
});
