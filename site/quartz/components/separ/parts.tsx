import { QuartzComponentProps } from "../types"
import { isFa, ui } from "./lang"

type P = QuartzComponentProps

export function Draft({ fileData }: P) {
  // Set SEPAR_RELEASE=1 only for a release the owner asked for.
  if (process.env.SEPAR_RELEASE === "1") return null
  return <p class="draft">{ui(isFa(fileData?.slug)).draft}</p>
}

export function Checked({ fileData }: P) {
  const raw = fileData?.frontmatter?.lastChecked as unknown
  if (!raw) return null
  const iso = raw instanceof Date ? raw.toISOString().slice(0, 10) : String(raw).slice(0, 10)
  const fa = isFa(fileData.slug)
  const shown = new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    fa ? "fa-IR-u-ca-gregory" : "en-GB",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" },
  )
  return (
    <p class="checked">
      {ui(fa).lastChecked}: <time dateTime={iso}>{shown}</time>
    </p>
  )
}

// Plain links, so the way to every page works without JavaScript. data-slug lets lang.js move them
// to the language the reader chose.
export function TopNav({ fileData }: P) {
  const fa = isFa(fileData.slug)
  const t = ui(fa)
  const to = (slug: string) => (fa ? `${slug}.fa` : slug)
  const link = (slug: string, text: string, cls?: string) => (
    <a class={`internal${cls ? ` ${cls}` : ""}`} href={`/${slug === "index" ? "" : slug}`} data-slug={slug}>
      {text}
    </a>
  )
  return (
    <>
      {link(to("index"), t.brand, "sep-brand")}
      <nav class="sep-nav" aria-label={t.nav}>
        {link(to("paths/index"), t.paths)}
        {link(to("topics"), t.topics)}
        {link(to("privacy"), t.privacy)}
      </nav>
    </>
  )
}

// Someone in trouble should not have to read the background first.
export function Happened({ fileData }: P) {
  // Only topic pages carry lastChecked, and the content audit gives each of them this section.
  if (!fileData.frontmatter?.lastChecked) return null
  const t = ui(isFa(fileData.slug))
  return (
    <p class="sep-happened">
      <a href={`#${t.happenedId}`}>{t.happened} ↓</a>
    </p>
  )
}
