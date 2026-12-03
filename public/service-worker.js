/* eslint-disable no-restricted-globals */

// 자기 해제용 서비스 워커.
// 예전 빌드가 방문자 브라우저에 설치한 서비스 워커(같은 주소 /service-worker.js)를
// 대체한 뒤 곧바로 자신을 해제하고 캐시를 지운다. fetch 핸들러가 없으므로
// 어떤 요청도 가로채지 않는다.
// 예전 방문자의 브라우저가 정리될 때까지 이 파일은 지우지 말고 그대로 둔다.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      // 예전 워커가 띄워 둔 탭만 다시 불러온다(새로 등록된 경우에는 대상이 없다).
      const tabs = await self.clients.matchAll({ type: "window" });
      await Promise.all(tabs.map((tab) => tab.navigate(tab.url).catch(() => null)));
    })()
  );
});
