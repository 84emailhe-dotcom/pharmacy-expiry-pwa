/* 반품·유효기한 알리미 — 오프라인 껍데기(셸) 캐시
 *
 * 화면(index.html)·설정(config.js)·아이콘만 미리 받아 두고, 자료는 앱이 열릴 때마다
 * Supabase 에서 새로 받습니다(자료는 이 서비스 워커가 가로채지 않습니다).
 *  - 화면 요청: 네트워크 우선 → 실패하면 저장해 둔 화면(약국 지하처럼 신호가 약할 때)
 *  - 그 밖의 같은 사이트 파일: 캐시 우선
 *  - 다른 곳(Supabase) 요청: 그대로 지나가게 둠
 */
const VERSION = "px-pwa-v1";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./config.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg"
];

function putLater(request, response) {
  if (!response || !response.ok) return;
  caches.open(VERSION).then(function (cache) { cache.put(request, response); }).catch(function () {});
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
      .catch(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) { return key !== VERSION; })
          .map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (!request || request.method !== "GET") return;
  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;   /* Supabase 등 바깥 요청은 손대지 않는다 */

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) { putLater(request, response.clone()); return response; })
        .catch(function () {
          return caches.match("./index.html").then(function (hit) {
            return hit || caches.match("./") || Response.error();
          });
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        putLater(request, response.clone());
        return response;
      });
    })
  );
});
