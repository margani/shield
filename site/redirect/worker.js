// The old address. A separate Worker, so the site itself stays static files with no code.
const CLEAR = `self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const key of await caches.keys()) await caches.delete(key)
  await self.registration.unregister()
})()))
`

export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url)
    // A service worker cannot update from a redirect, so a saved offline copy would serve old
    // advice for good. This one deletes it.
    if (pathname === "/sw.js") return new Response(CLEAR, { headers: { "content-type": "text/javascript" } })
    return Response.redirect(`https://separ.app${pathname}${search}`, 301)
  },
}
