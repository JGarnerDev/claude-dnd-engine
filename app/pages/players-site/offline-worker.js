// The player site's service worker. offline-plugin.ts puts VERSION and FILES (every file
// of the build) above this text. All files are saved on the first visit. The page itself
// comes from the network when it answers in time, so a new guide shows on the next visit;
// everything else has a content hash in its name and comes from the saved copy.
/* global VERSION, FILES */

const PREFIX = "player-site-";
const CACHE = PREFIX + VERSION;
const FONTS = "player-fonts";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const PAGE_WAIT_MS = 2500;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(dropOldCaches().then(() => self.clients.claim()));
});

/** Keep this build and the one before it: a page still open may load that one's files. */
async function dropOldCaches() {
  const builds = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
  await Promise.all(builds.slice(0, -1).map((k) => caches.delete(k)));
}

async function page(request) {
  try {
    const answer = await fetch(request, { signal: AbortSignal.timeout(PAGE_WAIT_MS) });
    if (answer.ok) return answer;
  } catch {
    /* no signal, or too slow */
  }
  const saved = await caches.open(CACHE).then((c) => c.match("./index.html"));
  return saved ?? fetch(request);
}

async function file(request) {
  return (await caches.match(request)) ?? fetch(request);
}

async function font(request) {
  const cache = await caches.open(FONTS);
  const saved = await cache.match(request);
  if (saved) return saved;
  const answer = await fetch(request);
  if (answer.ok || answer.type === "opaque") await cache.put(request, answer.clone());
  return answer;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const { origin, hostname } = new URL(request.url);
  if (request.mode === "navigate") event.respondWith(page(request));
  else if (origin === self.location.origin) event.respondWith(file(request));
  else if (FONT_HOSTS.includes(hostname)) event.respondWith(font(request));
});
