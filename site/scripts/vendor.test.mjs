import { test } from "node:test"
import assert from "node:assert/strict"
import { rewrite, themeOnlyOnChoice, footer } from "./vendor.mjs"

test("other scripts are left alone", () => {
  assert.equal(rewrite('localStorage.setItem("theme","dark")'), 'localStorage.setItem("theme","dark")')
})

const search =
  'var f,tt=()=>{},z=async _=>{if(tt(f),_.length===0){let A=document.createElement("a");A.className="result-card no-match";return[]}return _};globalThis.z=z'

test("search draws only the language being read", async () => {
  new Function(rewrite(search))()
  const both = [{ slug: "privacy" }, { slug: "privacy.fa" }]
  globalThis.document = { documentElement: { lang: "en" } }
  assert.deepEqual(await globalThis.z(both), [both[0]])
  globalThis.document.documentElement.lang = "fa"
  assert.deepEqual(await globalThis.z(both), [both[1]])
  delete globalThis.document
})

const darkmode =
  'var m=()=>{},a=()=>{};let d=()=>{let e=next;document.documentElement.setAttribute("saved-theme",e),localStorage.setItem("theme",e),m(e),a(e)},c=e=>{let n=e.matches?"dark":"light";document.documentElement.setAttribute("saved-theme",n),localStorage.setItem("theme",n),m(n),a(n)};return{press:d,device:c}'

test("the theme is kept only when the reader chooses one unlike the device", () => {
  const kept = new Map()
  const storage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v), removeItem: (k) => kept.delete(k) }
  const doc = { documentElement: { setAttribute: () => {} } }
  const run = (next) =>
    new Function("localStorage", "document", "matchMedia", "next", themeOnlyOnChoice(darkmode))(storage, doc, () => ({ matches: false }), next)
  run("light").device({ matches: true })
  assert.equal(kept.size, 0)
  run("dark").press()
  assert.equal(kept.get("theme"), "dark")
  run("light").device({ matches: false })
  assert.equal(kept.get("theme"), "dark")
  run("light").press()
  assert.equal(kept.size, 0)
})

test("the properties panel records nothing", () => {
  const out = rewrite('var o="note-properties-collapsed";localStorage.setItem(o,"true")')
  assert.ok(!out.includes("localStorage."))
})

test("the footer does not give this site's version as Quartz's", () => {
  assert.equal(footer('<a href="x">Quartz v0.1.0</a>'), '<a href="x">Quartz</a>')
})
