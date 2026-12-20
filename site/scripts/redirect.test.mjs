import { test } from "node:test"
import assert from "node:assert/strict"
import worker from "../redirect/worker.js"

test("the old address redirects for good and keeps the path", () => {
  const r = worker.fetch(new Request("http://shield.whosane.dev/scams/phishing.fa?x=1"))
  assert.equal(r.status, 301)
  assert.equal(r.headers.get("location"), "https://separ.app/scams/phishing.fa?x=1")
})
