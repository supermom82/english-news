/* 아주 가벼운 서비스 워커입니다.
   캐시를 전혀 두지 않고 모든 요청을 네트워크로 그대로 보냅니다.
   (index.html 의 ?v= 주소 바꾸기 업데이트가 예전 HTML 캐시에 막히지 않게 하려는 것입니다.) */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
