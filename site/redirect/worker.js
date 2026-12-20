// The old address. A separate Worker, so the site itself stays static files with no code.
export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url)
    return Response.redirect(`https://separ.app${pathname}${search}`, 301)
  },
}
