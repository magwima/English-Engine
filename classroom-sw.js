/* Psotek Classroom service worker: shows phone notifications, opens the right page when one is tapped,
   and shows a small "You're offline" page when the Classroom is opened without internet.
   Nothing else is cached: the Classroom always loads fresh, and no student data is ever stored here. */
const OFFLINE = "/classroom-offline.html", CACHE = "classroom-offline-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll([OFFLINE, "/classroom-icon-192.png"])).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("classroom-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {   // only page loads; everything else goes straight to the network
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(OFFLINE)) || Response.error()));
});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Psotek Classroom", {
    body: d.body || "", icon: "/classroom-icon-192.png", badge: "/classroom-icon-192.png", data: { url: d.url || "/classroom" }, tag: d.url || "classroom" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/classroom", self.location.origin);
  if (url.origin !== self.location.origin) return;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (new URL(w.url).pathname === "/classroom" && "focus" in w) return w.focus().then(f => (f || w).navigate(url.href));
    return self.clients.openWindow(url.href);
  }));
});
