---
title: Web browsing and online tracking
description: How websites and advertisers follow you across the web, the few browser settings that cut most of it down, and what private browsing does not hide.
lastChecked: 2026-12-26
---

## In short

Websites and the companies they let in can follow what you do, using **cookies** and **fingerprinting** (recognising your browser by how it is set up). Use a browser that blocks tracking, **block third-party cookies**, keep **browser extensions few**, and do not mistake a **private window** for being invisible. If you need to browse anonymously, that takes **Tor Browser**, not a setting.

## Why it matters

The US Federal Trade Commission (FTC) explains that a site can use a cookie or a pixel to recognise you even after you leave it. When a site lets another company track you, that is **third-party tracking**. Companies also use **device fingerprinting**, which EFF explains relies on more permanent things than a cookie, such as your hardware and browser settings. The Electronic Frontier Foundation (EFF) warns that what is collected can reveal a detailed profile of you, from your political leanings to your income bracket.

## What to do

### 1. Choose a browser that limits tracking

[Privacy Guides](https://www.privacyguides.org/en/desktop-browsers/) recommends:

- **On a computer:** **Firefox**, with Enhanced Tracking Protection set to **Strict** and **HTTPS-Only Mode** on; **Brave**, if you need something that behaves like Chrome; or **Mullvad Browser** for stronger protection against fingerprinting (strongest when used with a trusted VPN; do not change its settings beyond its security level, or you stand out).
- **On a phone:** **Brave**, or **Safari** on iPhone.

Limits: Privacy Guides says Firefox's protection does not block every kind of tracking, and that any browser other than Tor Browser can be traced by somebody in some way.

### 2. Block third-party cookies

- **Chrome on a computer:** More > **Settings** > **Privacy and security** > **Third-party cookies** > **Block third-party cookies**.
- **Safari on iPhone:** **Settings** > **Apps** > **Safari** > check that **Prevent Cross-Site Tracking** is on.
- **Safari on a Mac:** **Safari** > **Settings** > **Privacy** > **Prevent cross-site tracking**.

Some sites stop working properly. In Chrome you can allow an exception for that one site instead of turning the protection off.

### 3. Keep extensions few, and block trackers

- Every extension has privileged access inside your browser, asks you to trust its developer and can make you easier to recognise. Remove the ones you do not use.
- If you add one, a content blocker is the one worth it: **uBlock Origin** on Firefox, **uBlock Origin Lite** on Chrome. **Brave** already blocks and does not need one. EFF's **Privacy Badger** blocks hidden trackers, but EFF says it is mainly a privacy tool, not an ad blocker.
- The FTC notes that ad blockers do not necessarily block all ads or tracking, and do not detect viruses.

### 4. Know what a private window does

Private or Incognito browsing **limits what is kept on your own device**. Google says that it does not change how websites and the services they use, including Google, collect data, and that it does not make you invisible. Your employer, school or internet provider may still see your activity. It is useful on a shared computer: close **all** private windows when you finish. Downloaded files and saved bookmarks stay on the computer.

### 5. Say no where it counts

- On cookie notices, choose to reject what is not needed, where the notice lets you.
- **Global Privacy Control** is a signal that tells sites not to sell or share your data. Brave and DuckDuckGo send it by default, and Firefox has a setting for it. It is meant as a legal request under California's and similar US state privacy laws, and as a general request to limit sharing under Europe's GDPR. It only asks: it does not block tracking, and whether a site must obey depends on where you live.

### 6. Change what you search with

Privacy Guides lists **DuckDuckGo**, **Brave Search** and **Startpage** as search engines whose privacy policies say they do not collect information that identifies you (DuckDuckGo does log searches, without your IP address). It also warns that there is no guarantee such policies are honoured.

### 7. Check the result

EFF's [Cover Your Tracks](https://coveryourtracks.eff.org/) tests how well your browser holds up against tracking and fingerprinting. EFF advises against changing single details of your browser to hide, because an unusual setup can make you easier to pick out.

## What this does not protect against

- **Sites you sign in to** know it is you, whatever your browser blocks.
- **Your network** can still see which services you connect to (see [network surveillance](network-surveillance.md)).
- **Fingerprinting** is reduced, not removed. For the strongest protection use Tor Browser, and read [censorship and circumvention](censorship-and-circumvention.md) first: using Tor can itself stand out.
- **Apps on your phone** track separately from your browser (see [phone basics](phone-basics.md)).
- **Spyware or a person with access to your device** sees what you do, private window or not (see [someone close to you](someone-close-to-you.md)).

## If it already happened

If adverts seem to know too much, or your browser behaves oddly:

> [!warning] If someone close to you may have installed something
> Do not remove anything yet. Read [someone close to you](someone-close-to-you.md) first, on a device they have never touched.

1. **Remove extensions you do not recognise or need.**
2. **Delete cookies and site data.** In Chrome on a computer: More > **Delete browsing data**, choose **All time**, tick **Cookies and other site data**. You will be signed out of sites.
3. **Apply the settings above**, since tracking starts again with your next visit.
4. **If an unknown extension was installed**, treat what you typed as possibly seen: change important [passwords](passwords.md) from a device you trust and see [computer basics](computer-basics.md).

Data that companies have already collected is not removed by any of this.

## Sources

- [US Federal Trade Commission — How websites and apps collect and use your information](https://consumer.ftc.gov/articles/how-websites-and-apps-collect-and-use-your-information) (checked 2026-12-26)
- [Electronic Frontier Foundation — Cover Your Tracks: learn](https://coveryourtracks.eff.org/learn) (checked 2026-12-26)
- [Privacy Badger (EFF)](https://privacybadger.org/) (checked 2026-12-26)
- [Privacy Guides — Desktop browsers](https://www.privacyguides.org/en/desktop-browsers/) (checked 2026-12-26)
- [Privacy Guides — Mobile browsers](https://www.privacyguides.org/en/mobile-browsers/) (checked 2026-12-26)
- [Privacy Guides — Browser extensions](https://www.privacyguides.org/en/browser-extensions/) (checked 2026-12-26)
- [Privacy Guides — Search engines](https://www.privacyguides.org/en/search-engines/) (checked 2026-12-26)
- [Google Chrome Help — Delete, allow and manage cookies](https://support.google.com/chrome/answer/95647) (checked 2026-12-26)
- [Google Chrome Help — Browse in Incognito mode](https://support.google.com/chrome/answer/95464) (checked 2026-12-26)
- [Apple Support — Browse the web privately in Safari on iPhone](https://support.apple.com/guide/iphone/browse-the-web-privately-iphb01fc3c85/ios) (checked 2026-12-26)
- [Apple Support — Prevent cross-site tracking in Safari on Mac](https://support.apple.com/guide/safari/prevent-cross-site-tracking-sfri40732/mac) (checked 2026-12-26)
- [Global Privacy Control](https://globalprivacycontrol.org/) (checked 2026-12-26)
