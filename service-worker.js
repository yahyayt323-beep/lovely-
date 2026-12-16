
const CACHE_NAME = "lovely-shell-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // لا نخزّن طلبات Supabase أو البيانات الشخصية.
  if (url.origin !== self.location.origin) return;

  // نترك الطلبات تمر للشبكة، مع صفحة بسيطة عند انقطاع الإنترنت.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        new Response(
          "<h2>LOVELY 💗</h2><p>Vérifiez votre connexion Internet.</p>",
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        )
      )
    );
  }
});
