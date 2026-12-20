import { test } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const script = join(dirname(fileURLToPath(import.meta.url)), "audit-content.mjs")
const HEADS = {
  en: ["In short", "Why it matters", "What to do", "What this does not protect against", "If it already happened", "Sources"],
  fa: ["خلاصه", "چرا مهم است", "چه کار کنید", "این کارها جلوی چه چیزی را نمی‌گیرند", "اگر پیش آمده است", "منابع"],
}
const sources = "- [A](https://example.org/a) (2026-12-03)\n- [B](https://example.org/b) (2026-12-03)"
const topic = (lang) =>
  `---\ntitle: T\ndescription: A description long enough to pass.\nlastChecked: 2026-12-01\n---\n` +
  HEADS[lang].map((h, i) => `## ${h}\n${i === 5 ? sources : "Enough words here to count as a written section of a page."}\n`).join("\n")

// Every section has an index page in each language, listing its topics.
const { sections } = JSON.parse(readFileSync(join(dirname(script), "topics.json"), "utf8"))
const indexes = Object.fromEntries(
  sections.flatMap(({ id }) =>
    ["", ".fa"].map((suffix) => [
      `${id}/index${suffix}.md`,
      `---\ntitle: S\ndescription: A description long enough to pass.\n---\n${id === "accounts" ? `- [P](passwords${suffix}.md)\n` : ""}`,
    ]),
  ),
)

function run(change = (f) => f, args = []) {
  const dir = mkdtempSync(join(tmpdir(), "separ-audit-"))
  const files = change({ ...indexes, "accounts/passwords.md": topic("en"), "accounts/passwords.fa.md": topic("fa") })
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(dir, dirname(name)), { recursive: true })
    writeFileSync(join(dir, name), text)
  }
  const r = spawnSync("node", [script, dir, ...args], { encoding: "utf8" })
  rmSync(dir, { recursive: true })
  return r
}
const edit = (name, from, to) => (f) => ({ ...f, [name]: f[name].replace(from, to) })
const EN = "accounts/passwords.md"

test("a correct pair passes", () => assert.equal(run().status, 0, run().stderr))
const bad = {
  "invalid front matter": [edit(EN, "title: T", "title: T: colon"), /front matter is not valid YAML/],
  "missing twin": [(f) => ({ [EN]: f[EN] }), /no Persian twin/],
  "missing heading": [edit(EN, "## Why it matters", "## Why"), /differ from the template/],
  "no lastChecked": [edit(EN, "lastChecked: 2026-12-01\n", ""), /lastChecked/],
  "future lastChecked": [edit(EN, "2026-12-01", "2999-01-01"), /lastChecked/],
  "source without date": [edit(EN, "/a) (2026-12-03)", "/a)"), /without access date/],
  "different sources": [edit(EN, "example.org/a", "example.org/z"), /sources differ/],
  "broken link": [edit(EN, "Enough words", "[x](nothing.md) Enough words"), /broken link/],
  "wrong language link": [edit(EN, "Enough words", "[x](passwords.fa.md) Enough words"), /leaves the page's language/],
  "remote image": [edit(EN, "Enough words", "![x](https://example.org/x.png) Enough words"), /embeds/],
}
for (const [name, [change, message]] of Object.entries(bad))
  test(`fails on ${name}`, () => {
    const r = run(change)
    assert.equal(r.status, 1)
    assert.match(r.stderr, message)
  })
test("fails on a topic without both levels or with one out of range", () => {
  const list = JSON.parse(readFileSync(join(dirname(script), "topics.json"), "utf8"))
  for (const level of [undefined, [1], [1, 4]]) {
    const dir = mkdtempSync(join(tmpdir(), "separ-topics-"))
    const file = join(dir, "topics.json")
    writeFileSync(file, JSON.stringify({ ...list, levels: { ...list.levels, passwords: level } }))
    const r = run((f) => f, [`--topics=${file}`])
    rmSync(dir, { recursive: true })
    assert.equal(r.status, 1, JSON.stringify(level))
    assert.match(r.stderr, /passwords: needs levels/)
  }
})
test("--complete fails while topics are missing", () => assert.equal(run((f) => f, ["--complete"]).status, 1))
test("exits 2 with nothing to audit", () => assert.equal(run(() => ({})).status, 2))

test("All topics must list every written topic", () => {
  const list = (suffix, links) =>
    `---\ntitle: All topics\ndescription: A description long enough to pass.\n---\n${links ? `- [P](passwords${suffix}.md)\n` : ""}`
  const pages = (links) => (f) => ({ ...f, "topics.md": list("", links), "topics.fa.md": list(".fa", links) })
  assert.equal(run(pages(true)).status, 0, run(pages(true)).stderr)
  const missing = run(pages(false))
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /does not list passwords\.md/)
})

test("a section index must list every written topic of its section", () => {
  const r = run(edit("accounts/index.md", "(passwords.md)", "(index.md)"))
  assert.equal(r.status, 1)
  assert.match(r.stderr, /accounts\/index\.md: does not list passwords\.md/)
})
