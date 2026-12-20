const BUILD = new URL(self.location.href).searchParams.get("v") || "dev";
const CACHE = "ikanin-" + BUILD;

async function killed() {
  try {
    const response = await fetch("/sw-off.json", { cache: "no-store" });
    if (!response.ok) return false;
    const data = await response.json();
    return data?.off === true;
  } catch {
    return false;
  }
}

async function dropCaches(keep) {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key !== keep).map((key) => caches.delete(key)));
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      if (await killed()) {
        await dropCaches("");
        await self.registration.unregister();
        return;
      }
      await dropCaches(CACHE);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_server") ||
    url.pathname === "/sw.js" ||
    url.pathname === "/sw-off.json"
  ) {
    return;
  }
  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/fish/")) {
    event.respondWith(cacheFirst(request));
  }
});

async function cacheFirst(request) {
  if (await killed()) {
    await dropCaches("");
    await self.registration.unregister();
    return fetch(request);
  }
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function networkFirst(request) {
  if (await killed()) {
    await dropCaches("");
    await self.registration.unregister();
    return fetch(request);
  }
  try {
    return await fetch(request, { cache: "no-store" });
  } catch {
    const cache = await caches.open(CACHE);
    const cached = (await cache.match(request)) || (await cache.match("/"));
    if (cached) return cached;
    throw new Error("offline");
  }
}
