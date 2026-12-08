// A Persian page is name.fa.md next to name.md, so the language is known at build time.
export const isFa = (slug?: string) => /\.fa$/.test(slug ?? "")

export const UI = {
  en: {
    lastChecked: "Last checked",
    brand: "Separ",
    nav: "Site",
    paths: "Paths",
    topics: "All topics",
    privacy: "Privacy",
    happened: "If it already happened",
    happenedId: "if-it-already-happened",
    draft:
      "Early draft, not yet reviewed by anyone but its authors. Check the sources before relying on it for anything serious.",
  },
  fa: {
    lastChecked: "آخرین بررسی",
    brand: "سپر",
    nav: "سایت",
    paths: "مسیرها",
    topics: "همه‌ی موضوع‌ها",
    privacy: "حریم خصوصی",
    happened: "اگر پیش آمده است",
    happenedId: "اگر-پیش-آمده-است",
    draft:
      "پیش‌نویس اولیه است و جز نویسندگانش کسی آن را بازبینی نکرده است. پیش از تکیه بر آن در کار جدی، منابع را بررسی کنید.",
  },
}
export const ui = (fa: boolean) => (fa ? UI.fa : UI.en)
