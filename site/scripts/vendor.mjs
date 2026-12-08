// The properties and dark mode scripts write to localStorage what the reader never asked to keep, and
// search lists both languages. None has an option for it, so the built files are rewritten. It throws
// when a plugin update changes what it expects.
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const NO_STORE = "var separNoStore={getItem:function(){return null},setItem:function(){},removeItem:function(){}};\n"

// Search indexes both languages. Hiding the other one with CSS still left it selected, previewed and
// opened by Enter, so it is dropped before the results are drawn.
const RESULTS = /=async (\w+)=>\{if\((?=\w+\(\w+\),\1\.length===0\)\{let (\w+)=document\.createElement\("a"\);\2\.className="result-card no-match")/
const SAME_LANG = 'var separSameLang=function(r){return /\\.fa$/.test(r.slug)===(document.documentElement.lang==="fa")};\n'

function oneLanguage(source) {
  if (!RESULTS.test(source)) throw new Error("vendor: search no longer draws its results the same way")
  return SAME_LANG + source.replace(RESULTS, (_, list) => `=async ${list}=>{if(${list}=${list}.filter(separSameLang),`)
}

// Quartz saves the theme when the device switches between light and dark, and when the button
// returns to what the device shows. The privacy page promises it is kept only as a chosen difference.
const PRESS = /localStorage\.setItem\("theme",(\w+)\),(?=\w+\(\1\),\w+\(\1\)\},)/
const FOLLOW = /(\w+)=(\w+)=>\{let (\w+)=\2\.matches\?"dark":"light";(document\.documentElement\.setAttribute\("saved-theme",\3\)),localStorage\.setItem\("theme",\3\),/

export function themeOnlyOnChoice(source) {
  if (!PRESS.test(source) || !FOLLOW.test(source)) throw new Error("vendor: dark mode no longer saves the theme the same way")
  return source
    .replace(PRESS, (_, t) => `${t}===(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")?localStorage.removeItem("theme"):localStorage.setItem("theme",${t}),`)
    .replace(FOLLOW, (_, fn, event, t, set) => `${fn}=${event}=>{if(localStorage.getItem("theme"))return;let ${t}=${event}.matches?"dark":"light";${set},`)
}

// The footer prints this package's own version as Quartz's.
export const footer = (html) => html.replace(/(>Quartz) v[\d.]+(?=<\/a>)/g, "$1")

// Returns the rewritten script, or the same text when it is not one of the plugins above.
export function rewrite(source) {
  if (source.includes('"result-card no-match"')) return oneLanguage(source)
  if (!source.includes('"note-properties-collapsed"')) return source
  if (!source.includes("localStorage.")) throw new Error("vendor: expected a localStorage use")
  return NO_STORE + source.replaceAll("localStorage.", "separNoStore.")
}

export function vendor(publicDir) {
  const dir = join(publicDir, "static", "scripts")
  let changed = 0
  for (const name of readdirSync(dir)) {
    const file = join(dir, name)
    const source = readFileSync(file, "utf8")
    const out = rewrite(source)
    if (out !== source) {
      writeFileSync(file, out)
      changed++
    }
  }
  if (changed !== 2) throw new Error(`vendor: rewrote ${changed} scripts, expected search and properties`)

  const pre = readdirSync(publicDir).filter((n) => /^prescript.*\.js$/.test(n))
  if (pre.length !== 1) throw new Error(`vendor: found ${pre.length} prescript files`)
  const file = join(publicDir, pre[0])
  writeFileSync(file, themeOnlyOnChoice(readFileSync(file, "utf8")))

  for (const name of readdirSync(publicDir, { recursive: true }).filter((n) => n.endsWith(".html"))) {
    const page = join(publicDir, name)
    writeFileSync(page, footer(readFileSync(page, "utf8")))
  }
}
