const CACHE_NAME = 'coreforge-kaoyan-v3'
const APP_SHELL = ['/manifest.json', '/icon-192.png', '/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => {})
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return

  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // sw.js 与 HTML 入口永远直连网络，杜绝平板/移动端滞留旧版发版壳
  if (url.pathname === '/sw.js' || url.pathname === '/index.html') {
    return
  }

  // API GET 请求：网络优先，断网时回落缓存
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {})
          }
          return res
        })
        .catch(() => caches.match(req))
    )
    return
  }

  // 仅对带内容哈希的 /assets/ 构建产物与静态图标使用缓存优先
  if (url.pathname.startsWith('/assets/') || /\.(png|svg|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res.ok) {
              const clone = res.clone()
              caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {})
            }
            return res
          })
      )
    )
    return
  }

  // 页面导航：强制网络优先（绕过过时缓存），仅离线时回退首页
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('/'))
    )
  }
})
