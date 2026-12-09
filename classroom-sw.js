/* Psotek Classroom service worker: shows phone notifications and opens the right page when one is tapped.
   It doesn't cache anything (the Classroom always loads fresh). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Psotek Classroom", {
    body: d.body || "", icon: "/icon-192.png", badge: "/icon-192.png", data: { url: d.url || "/classroom" }, tag: d.url || "classroom" }));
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
