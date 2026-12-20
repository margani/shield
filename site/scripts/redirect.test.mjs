import { test } from "node:test"
import assert from "node:assert/strict"
import worker from "../redirect/worker.js"

test("the old service worker is replaced by one that removes itself", async () => {
  const r = worker.fetch(new Request("https://shield.whosane.dev/sw.js"))
  assert.equal(r.status, 200)
  assert.match(await r.text(), /registration\.unregister\(\)/)
})

test("the old address redirects for good and keeps the path", () => {
  const r = worker.fetch(new Request("http://shield.whosane.dev/scams/phishing.fa?x=1"))
  assert.equal(r.status, 301)
  assert.equal(r.headers.get("location"), "https://separ.app/scams/phishing.fa?x=1")
})
