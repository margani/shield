// Browser audit of a running copy of the build (issue #2). Opens every built page and fails on a
// request to another origin, a cookie, anything stored without being asked, a service worker, a
// script error, sideways scrolling on a phone, a wrong lang/dir or a dead internal link. Then it
// uses the page as a reader would, and checks that the offline copy is stored only on request and is removed again.
//   node scripts/audit-site.mjs http://127.0.0.1:8798
// Exit 0 passed, 1 failed, 2 could not run.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative, dirname, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const base = process.argv[2]?.replace(/\/$/, "")
if (!base) {
  console.error("usage: audit-site.mjs <url>")
  process.exit(2)
}
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public")
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
const pages = walk(publicDir)
  .filter((p) => p.endsWith(".html"))
  .map((p) => "/" + relative(publicDir, p).split(sep).join("/").replace(/\.html$/, ""))
  .map((u) => (u === "/index" ? "/" : u))
  .filter((u) => u !== "/404")
if (!pages.length) {
  console.error("audit-site: no pages in public/")
  process.exit(2)
}

const origin = new URL(base).origin
const fails = []
let checked = 0
const links = new Set()
const browser = await chromium.launch()

function watch(context, where) {
  context.on("request", (r) => {
    const u = r.url()
    if (!u.startsWith("data:") && new URL(u).origin !== origin) fails.push(`${where()}: off-origin request ${u}`)
  })
}
for (const [name, viewport] of [
  ["desktop", { width: 1280, height: 800 }],
  ["phone", { width: 390, height: 844 }],
]) {
  const context = await browser.newContext({ viewport })
  const page = await context.newPage()
  let at = ""
  watch(context, () => `${name} ${at}`)
  page.on("pageerror", (e) => fails.push(`${name} ${at}: script error ${e.message}`))
  page.on("console", (m) => m.type() === "error" && fails.push(`${name} ${at}: console ${m.text()}`))
  for (at of pages) {
    const res = await page.goto(base + at, { waitUntil: "load" })
    await page.waitForTimeout(150)
    if (!res || res.status() !== 200) fails.push(`${name} ${at}: status ${res?.status()}`)
    const s = await page.evaluate(async () => ({
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      wide: document.documentElement.scrollWidth - innerWidth,
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
      workers: (await navigator.serviceWorker.getRegistrations()).length,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.href),
      title: document.querySelector("h1")?.textContent ?? "",
      seo: [...document.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')].map(
        (l) => `${l.getAttribute("hreflang") ?? "canonical"} ${decodeURIComponent(new URL(l.getAttribute("href")).pathname)}`,
      ),
    }))
    const fa = at.endsWith(".fa")
    // Both twins must name each other, at the address each is served from.
    const clean = (p) => p.replace(/\/index$/, "") || "/"
    const en = at === "/" ? "/index" : at.replace(/\.fa$/, "")
    const want = [`canonical ${clean(at)}`, `en ${clean(en)}`, `fa ${clean(en + ".fa")}`, `x-default ${clean(en)}`]
    if (s.seo.join("|") !== want.join("|")) fails.push(`${name} ${at}: canonical/hreflang ${s.seo.join(", ") || "missing"}`)
    if (s.lang !== (fa ? "fa" : "en") || s.dir !== (fa ? "rtl" : "ltr")) fails.push(`${name} ${at}: lang=${s.lang} dir=${s.dir}`)
    // In right-to-left text an unisolated command shows reordered: "/obfs4" read as "obfs4/".
    const rtlCode = await page.$$eval("article code", (all) =>
      all.filter((c) => getComputedStyle(c).direction !== "ltr").map((c) => c.textContent),
    )
    if (rtlCode.length) fails.push(`${name} ${at}: code not left-to-right: ${rtlCode[0]}`)
    if (!s.title) fails.push(`${name} ${at}: no h1`)
    if (s.wide > 0) fails.push(`${name} ${at}: scrolls sideways by ${s.wide}px`)
    if (s.local.length || s.session.length) fails.push(`${name} ${at}: stored ${[...s.local, ...s.session]}`)
    if (s.workers) fails.push(`${name} ${at}: service worker without being asked`)
    for (const l of s.links) if (new URL(l).origin === origin) links.add(l.split("#")[0])
    checked++
  }
  if ((await context.cookies()).length) fails.push(`${name}: cookies set`)
  await context.close()
}

const robotsTxt = await (await fetch(base + "/robots.txt")).text()
if (!robotsTxt.includes("/sitemap.xml")) fails.push("robots.txt does not name the sitemap")
// A sitemap address that redirects sends a search engine round the houses.
const listed = [...(await (await fetch(base + "/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
if (!listed.length) fails.push("sitemap.xml lists nothing")
for (const [, loc] of listed) {
  const r = await fetch(base + new URL(loc).pathname, { redirect: "manual" })
  if (r.status !== 200) fails.push(`sitemap: ${loc} answers ${r.status}`)
}
for (const l of links) {
  const r = await fetch(l)
  if (!r.ok) fails.push(`dead link ${l} (${r.status})`)
}

// A reader using the layout: moving around, search, theme, reader mode and the
// language button. Only what the privacy page names may be stored.
const ALLOWED = ["theme", "separ.lang", "separ.reader.v1", "search-term"]
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  watch(context, () => "journey")
  page.on("pageerror", (e) => fails.push(`journey: script error ${e.message}`))
  page.on("console", (m) => m.type() === "error" && fails.push(`journey: console ${m.text()}`))
  const stored = async (step, expected) => {
    await page.waitForTimeout(700)
    const keys = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)])
    const extra = keys.filter((k) => !ALLOWED.includes(k))
    if (extra.length) fails.push(`journey ${step}: stored ${extra}`)
    if (expected && !keys.includes(expected)) fails.push(`journey ${step}: ${expected} was not saved`)
  }
  try {
    await page.goto(base + "/", { waitUntil: "load" })
    await page.locator(".sep-nav a").last().click()
    await page.waitForURL(base + "/privacy")
    await stored("in-site link")
    await page.locator(".search-button").click()
    await page.keyboard.type("privacy")
    await page.locator(".result-card").first().waitFor()
    await page.keyboard.press("Escape")
    await stored("search")
    await page.locator("button.darkmode").click()
    await stored("theme button", "theme")
    await page.locator(".ps-reader-btn").click()
    await page.locator("html.ps-reader").waitFor()
    await stored("reader mode")
    await page.keyboard.press("Escape")
    await page.locator(".ps-sitelang").click()
    await page.waitForURL(base + "/privacy.fa")
    await stored("language button", "separ.lang")
    if ((await page.locator("html").getAttribute("dir")) !== "rtl") fails.push("journey: Persian page is not rtl")
  } catch (e) {
    fails.push(`journey: ${e.message.split("\n")[0]}`)
  }
  if ((await context.cookies()).length) fails.push("journey: cookies set")
  checked++
  await context.close()
}

// The device switching between light and dark is not the reader choosing, and choosing what the
// device already shows is not a choice to remember (the privacy page says so).
{
  const context = await browser.newContext({ colorScheme: "light" })
  const page = await context.newPage()
  watch(context, () => "theme")
  const theme = () => page.evaluate(() => localStorage.getItem("theme"))
  try {
    await page.goto(base + "/privacy", { waitUntil: "load" })
    // Quartz attaches its listener on its own "nav" event, shortly after load.
    await page.waitForTimeout(500)
    await page.emulateMedia({ colorScheme: "dark" })
    await page.locator('html[saved-theme="dark"]').waitFor()
    if ((await theme()) !== null) fails.push("theme: stored when only the device changed")
    await page.locator("button.darkmode").click()
    if ((await theme()) !== "light") fails.push("theme: the reader's choice was not saved")
    await page.locator("button.darkmode").click()
    if ((await theme()) !== null) fails.push("theme: stored although it matches the device")
  } catch (e) {
    fails.push(`theme: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// Search lists only the language being read; a result hidden by CSS alone could still be opened.
{
  const context = await browser.newContext()
  const page = await context.newPage()
  watch(context, () => "search")
  try {
    for (const [from, fa] of [["/", false], ["/index.fa", true]]) {
      await page.goto(base + from, { waitUntil: "load" })
      // Over a real network a click straight after load lands before Quartz has wired the button.
      await page.locator(".search-button").click()
      await page.locator(".search-container.active").waitFor({ timeout: 2000 }).catch(() => page.locator(".search-button").click())
      await page.locator(".search-container.active").waitFor()
      await page.keyboard.type("cloudflare")
      await page.locator("a.result-card:not(.no-match)").first().waitFor()
      const ids = await page.locator("a.result-card:not(.no-match)").evaluateAll((l) => l.map((a) => a.id))
      const other = ids.filter((id) => id.endsWith(".fa") !== fa)
      if (other.length) fails.push(`search on ${from}: lists the other language: ${other}`)
    }
  } catch (e) {
    fails.push(`search: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// A link to a section must land on its heading, with nothing painted over it.
for (const viewport of [{ width: 900, height: 500 }, { width: 390, height: 844 }]) {
  const context = await browser.newContext({ viewport })
  const page = await context.newPage()
  watch(context, () => "anchor")
  try {
    for (const from of ["/privacy", "/privacy.fa"]) {
      await page.goto(base + from, { waitUntil: "load" })
      const id = await page.locator("article h2[id]").nth(1).getAttribute("id")
      // A new document each time, so this is a fresh load and not a jump within the page.
      await page.goto("about:blank")
      await page.goto(`${base}${from}#${encodeURIComponent(id)}`, { waitUntil: "load" })
      await page.waitForTimeout(2000)
      const top = await page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id)
      if (top < -1 || top > 48) fails.push(`anchor on ${from}: heading at ${top}px (${viewport.width}px wide)`)
    }
  } catch (e) {
    fails.push(`anchor: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// Reader mode has nothing stuck at the top: a section link lands at the top, also after an in-site
// move, and leaving the mode after a resize measures the row again.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 600 } })
  const page = await context.newPage()
  watch(context, () => "reader anchor")
  try {
    // "window": a headless browser cannot be resized while in real fullscreen.
    await context.addInitScript(() => localStorage.setItem("separ.reader.v1", JSON.stringify({ screen: "window" })))
    await page.goto(base + "/privacy", { waitUntil: "load" })
    await page.waitForTimeout(700)
    const id = await page.locator("article h2[id]").nth(1).getAttribute("id")
    const jump = async () => {
      await page.evaluate((id) => { history.replaceState(null, "", location.pathname); scrollTo(0, 0); location.hash = id }, id)
      await page.waitForTimeout(1500)
      return page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id)
    }
    await page.locator(".ps-reader-btn").click()
    await page.waitForTimeout(500)
    const inside = await jump()
    if (inside > 40) fails.push(`reader anchor: heading at ${inside}px with nothing above it`)
    await page.evaluate((id) => window.spaNavigate(new URL("/privacy#" + encodeURIComponent(id), location.href)), id)
    await page.waitForTimeout(1500)
    const moved = await page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id)
    if (moved > 40) fails.push(`reader anchor: in-site move left the heading at ${moved}px`)
    await page.setViewportSize({ width: 1200, height: 600 })
    await page.waitForTimeout(300)
    await page.keyboard.press("Escape")
    await page.waitForTimeout(500)
    const after = await jump()
    if (after < -1 || after > 48) fails.push(`reader anchor: after leaving, heading at ${after}px`)
  } catch (e) {
    fails.push(`reader anchor: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// A reader who scrolls before the page has finished loading stays where they are.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  watch(context, () => "early scroll")
  try {
    let release
    const held = new Promise((r) => (release = r))
    // An image in the page that does not arrive keeps "load" waiting.
    await context.route("**/hold.png", async (route) => { await held; await route.fulfill({ body: "" }) })
    await context.route("**/privacy", async (route) => {
      const response = await route.fetch()
      await route.fulfill({ response, body: (await response.text()).replace("</body>", '<img src="/hold.png" width="1" height="1" alt=""></body>') })
    })
    await page.goto(base + "/privacy.fa", { waitUntil: "domcontentloaded" })
    const id = "what-stays-on-your-device"
    await page.goto(`${base}/privacy#${id}`, { waitUntil: "domcontentloaded" })
    await page.waitForTimeout(1500)
    if ((await page.evaluate(() => document.readyState)) === "complete") throw new Error("could not hold the load event")
    await page.mouse.move(640, 400)
    await page.mouse.wheel(0, 40)
    await page.waitForTimeout(700)
    const before = await page.evaluate(() => scrollY)
    release()
    await page.waitForTimeout(1500)
    const now = await page.evaluate(() => scrollY)
    if (Math.abs(now - before) > 2) fails.push(`early scroll: pulled back from ${before} to ${now}`)
  } catch (e) {
    fails.push(`early scroll: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// Reloading keeps the place the browser restores, even just past a linked heading.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 500 } })
  const page = await context.newPage()
  watch(context, () => "reload")
  try {
    await page.goto(base + "/privacy#what-stays-on-your-device", { waitUntil: "load" })
    await page.waitForTimeout(1500)
    await page.mouse.move(640, 300)
    await page.mouse.wheel(0, 50)
    await page.waitForTimeout(700)
    const before = await page.evaluate(() => scrollY)
    await page.reload({ waitUntil: "load" })
    await page.waitForTimeout(1500)
    const now = await page.evaluate(() => scrollY)
    // The browser's own restore lands a few pixels off; the fault was a jump back to the heading (28px up).
    if (Math.abs(now - before) > 8) fails.push(`reload: moved from ${before} to ${now}`)
  } catch (e) {
    fails.push(`reload: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// The way in (issue #21): from the home page a reader in trouble is one tap from the sourced steps,
// and every topic is reachable from the top bar. No sidebar, file tree or graph.
const topics = JSON.parse(readFileSync(join(publicDir, "..", "scripts", "topics.json"), "utf8"))
const topicNames = topics.sections.flatMap((s) => s.topics.map((t) => `${s.id}/${t}`))
for (const [width, height] of [[1280, 800], [390, 844]]) {
  for (const suffix of ["", ".fa"]) {
    const context = await browser.newContext({ viewport: { width, height } })
    const page = await context.newPage()
    const where = `way in ${suffix || ".en"} ${width}px`
    watch(context, () => where)
    const home = base + (suffix ? "/index.fa" : "/")
    try {
      await page.goto(home, { waitUntil: "load" })
      if (await page.locator(".sidebar, .explorer, .graph").count()) fails.push(`${where}: a sidebar, file tree or graph is back`)
      const nav = page.locator(".sep-nav a")
      if ((await nav.count()) !== 3) fails.push(`${where}: ${await nav.count()} links in the top bar`)
      for (const link of await nav.all()) await link.click({ trial: true, timeout: 3000 })
      const cards = page.locator(".center > article > .markdown-rendered > ul").first().locator("a")
      const hrefs = await cards.evaluateAll((all) => all.map((a) => a.href))
      if (hrefs.length !== 12) fails.push(`${where}: ${hrefs.length} cards, expected 12`)
      // The preview of a hovered card covered the other choices.
      await page.mouse.move(0, 0)
      await cards.nth(1).hover()
      await page.waitForTimeout(1500)
      if (await page.locator(".popover:visible").count()) fails.push(`${where}: a preview covers the cards`)
      await page.mouse.move(0, 0)
      const after = await page.evaluate(() => {
        const note = document.querySelector(".center .draft")
        const last = document.querySelector(".center > article")
        return !note || !!(last.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING)
      })
      if (!after) fails.push(`${where}: the draft note stands between the question and the cards`)
      if (width < 800) {
        const search = await page.locator(".sep-tools .search-button").boundingBox()
        if (search.width < width / 2) fails.push(`${where}: search is ${Math.round(search.width)}px wide`)
      }
      const paths = await page.locator(".center > article > .markdown-rendered > h2 ~ ul a").evaluateAll((all) => all.map((a) => a.pathname))
      if (paths.length !== 4) fails.push(`${where}: ${paths.length} path cards, expected 4`)
      for (let i = 0; i < hrefs.length; i++) {
        await page.goto(home, { waitUntil: "load" })
        await page.waitForTimeout(300)
        // A tap on the card's corner, not on its words.
        const card = page.locator(".center > article > .markdown-rendered > ul").first().locator("li").nth(i)
        await card.scrollIntoViewIfNeeded()
        const box = await card.boundingBox()
        await page.mouse.click(box.x + box.width - 8, box.y + box.height - 8)
        await page.waitForURL((u) => u.hash !== "", { timeout: 5000 })
        await page.waitForTimeout(1500)
        const at = await page.evaluate(() => {
          const t = document.getElementById(decodeURIComponent(location.hash.slice(1)))
          return { tag: t?.tagName, top: t?.getBoundingClientRect().top, fa: location.pathname.endsWith(".fa") }
        })
        if (at.tag !== "H2" || at.top < -1 || at.top > height / 2 || at.fa !== !!suffix)
          fails.push(`${where}: card ${i + 1} does not land on its section ${JSON.stringify(at)}`)
      }
      await page.goto(home, { waitUntil: "load" })
      await page.locator(".sep-nav a").nth(1).click()
      await page.waitForURL(base + "/topics" + suffix)
      await page.locator("article h2").first().waitFor()
      const listed = await page.locator("article li a").evaluateAll((all) => all.map((a) => a.pathname))
      const missing = topicNames.filter((t) => !listed.includes(`/${t}${suffix}`))
      if (!topicNames.length || missing.length) fails.push(`${where}: all topics misses ${missing}`)
      await page.goto(`${base}/scams/phishing${suffix}`, { waitUntil: "load" })
      await page.locator(".sep-happened a").click()
      await page.waitForTimeout(1500)
      const top = await page.evaluate(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.getBoundingClientRect().top)
      if (!(top >= -1 && top < height / 2)) fails.push(`${where}: the jump button lands at ${top}`)
      await page.locator(".page-footer .learning-paths .lp-card").first().waitFor({ timeout: 5000 })
      // Persian pages counted in Latin digits.
      const pos = await page.locator(".lp-pos").first().textContent()
      const marker = await page.locator("article ol").first().evaluate((e) => getComputedStyle(e).listStyleType)
      if (suffix && (/[0-9]/.test(pos) || marker !== "persian")) fails.push(`${where}: Latin digits (${pos}, ${marker})`)
      // The warning title was orange on cream, too faint to read (about 2.5:1).
      await page.goto(home, { waitUntil: "load" })
      const ratio = await page.locator(".callout[data-callout=warning]").evaluate((box) => {
        const light = (c) => {
          const [r, g, b] = c.match(/[\d.]+/g).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const words = [...box.querySelectorAll(".callout-title-inner, .callout-title-inner *")].filter((e) => !e.children.length)
        const a = light(getComputedStyle(words[0]).color)
        const b = light(getComputedStyle(box).backgroundColor)
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
      })
      if (!(ratio >= 4.5)) fails.push(`${where}: warning title contrast ${ratio.toFixed(2)}`)
      const align = await page.locator("#quartz-body > footer > p").evaluate((e) => getComputedStyle(e).textAlign)
      if (suffix && align !== "right") fails.push(`${where}: Persian footer line is aligned ${align}`)
    } catch (e) {
      fails.push(`${where}: ${e.message.split("\n")[0]}`)
    }
    checked++
    await context.close()
  }
}

// Topic levels (#35): every listed topic is labelled and the filter shows exactly what it says.
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  watch(context, () => "levels")
  page.on("pageerror", (e) => fails.push(`levels: script error ${e.message}`))
  try {
    const data = JSON.parse(readFileSync(join(publicDir, "..", "scripts", "topics.json"), "utf8"))
    const total = data.sections.flatMap((s) => s.topics).length
    const critical = data.sections.flatMap((s) => s.topics).filter((t) => data.levels[t][1] === 3).length
    for (const [suffix, i] of [["", 1], [".fa", 1]]) {
      await page.goto(`${base}/topics${suffix}`, { waitUntil: "load" })
      const items = page.locator("article li:visible")
      await page.locator(".lvl-filter").waitFor()
      const why = await page.locator(".lvl-why").getAttribute("href")
      const [path, anchor] = decodeURIComponent(why).split("#")
      const target = await context.newPage()
      await target.goto(base + path, { waitUntil: "load" })
      if (!(await target.evaluate((id) => !!document.getElementById(id), anchor))) fails.push(`levels topics${suffix}: ${why} leads nowhere`)
      await target.close()
      const labelled = await page.locator("article li .lvl").count()
      if (labelled !== total) fails.push(`levels topics${suffix}: ${labelled} labelled of ${total}`)
      await page.locator(".lvl-group").nth(i).locator("button").nth(3).click()
      const shown = await items.count()
      const wrong = await page.locator("article li:visible .lvl-i:not(.lvl-3)").count()
      if (shown !== critical || wrong) fails.push(`levels topics${suffix}: critical shows ${shown} of ${critical}, ${wrong} wrong`)
      await page.locator(".lvl-group").nth(i).locator("button").first().click()
      if ((await items.count()) !== total) fails.push(`levels topics${suffix}: All does not bring everything back`)
    }
    // Reached by an in-site move, and on the topic itself.
    // Section indexes are built by another page type: the first version labelled nothing there.
    for (const s of data.sections) {
      for (const suffix of ["", ".fa"]) {
        await page.goto(`${base}/${s.id}/index${suffix}`, { waitUntil: "load" })
        await page.waitForTimeout(200)
        const n = await page.locator("article li .lvl").count()
        if (n !== s.topics.length) fails.push(`levels ${s.id}/index${suffix}: ${n} labelled of ${s.topics.length}`)
      }
    }
    await page.goto(`${base}/scams/index`, { waitUntil: "load" })
    await page.locator("article li a.internal").first().click()
    await page.locator(".lvl-head").waitFor()
    if ((await page.locator(".lvl-filter").count()) !== 0) fails.push("levels: a filter on a topic page")
    const keys = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)])
    const extra = keys.filter((k) => !ALLOWED.includes(k))
    if (extra.length) fails.push(`levels: stored ${extra}`)
  } catch (e) {
    fails.push(`levels: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}

// Offline copy: stored on request, readable offline, gone after removal.
{
  const context = await browser.newContext()
  const page = await context.newPage()
  watch(context, () => "offline")
  await page.goto(base + "/privacy", { waitUntil: "load" })
  // A step that times out must be reported with the rest, not hide it behind a stack trace.
  try {
    const button = page.locator("[data-offline] button")
    await button.filter({ hasText: "Keep" }).click()
    await button.filter({ hasText: "Remove" }).waitFor({ timeout: 30000 })
    await context.setOffline(true)
    await page.goto(base + "/privacy.fa", { waitUntil: "load" })
    if ((await page.locator("html").getAttribute("lang")) !== "fa") fails.push("offline: stored page not served")
    await context.setOffline(false)
    await page.goto(base + "/privacy", { waitUntil: "load" })
    await button.filter({ hasText: "Remove" }).click()
    await button.filter({ hasText: "Keep" }).waitFor()
    const left = await page.evaluate(async () => ({
      caches: (await caches.keys()).length,
      workers: (await navigator.serviceWorker.getRegistrations()).length,
    }))
    if (left.caches || left.workers) fails.push(`offline: left behind ${JSON.stringify(left)}`)
  } catch (e) {
    fails.push(`offline: ${e.message.split("\n")[0]}`)
  }
  checked++
  await context.close()
}
await browser.close()

console.log(`audit-site: ${pages.length} pages, ${checked} checks run, ${links.size} internal links`)
if (checked !== pages.length * 2 + 14) fails.push("audit did not finish")
if (fails.length) {
  console.error([...new Set(fails)].map((f) => "FAIL " + f).join("\n"))
  process.exit(1)
}
console.log("audit-site: all passed")
