---
title: Censorship and circumvention
description: How internet filtering works, how to choose safe circumvention tools like Tor bridges and vetted proxies, and what circumvention cannot hide.
lastChecked: 2026-12-08
---

## In short

Governments and local networks block websites and apps by tampering with DNS lookups, blocking IP addresses, filtering on the site name that HTTPS leaves visible, blocking whole protocols, slowing traffic down, or shutting networks off. Safe circumvention relies on **open-source, verified tools** designed to disguise traffic—such as **Tor Browser with bridges (Snowflake, obfs4, WebTunnel)**, **Psiphon**, or **your own or a trusted person's Outline server**—while avoiding random "free VPN" APKs that may carry [malware](malicious-apps-and-files.md) or sell your data.

## Why it matters

When websites, news outlets, or messengers like Signal are blocked, people urgently search for any working tunnel. That urgency is easy to exploit: a VPN or proxy operator can see where your traffic goes, and lookalike sites and channels pass themselves off as real tools (Outline, for example, warns that the website getoutline.me and the Telegram channel "@OutlineVpnOfficial" are not affiliated with it). Knowing which tools are open-source and verifiable—and the difference between **bypassing a block** and **being anonymous**—protects both your access and your safety.

## What to do

### 1. Get circumvention tools safely before you need them

Because official app stores and circumvention websites are often blocked too, prepare backups early:

- **Download only from official stores, the project's own website, or its official channels**: Never install random `.apk` or `.exe` files forwarded in Telegram groups unless you can verify the signature.
- **Getting Tor Browser when its website is blocked**: The Tor Project's GetTor Telegram bot (@gettor_bot) sends Tor Browser; or email gettor@torproject.org with the subject `windows`, `macos`, `linux`, or `android`. Verifying the signature is recommended.
- **Tor bridges**: When direct Tor connections are blocked, let **Connection Assist** pick a bridge for your country, or choose one yourself under Settings > Connection > **Select a Built-In Bridge**. The built-in options include **Snowflake** (which routes your connection through volunteer proxies and makes it look like a video call) and **obfs4**—but the built-in obfs4 bridges are widely known and often blocked. **WebTunnel** (which makes traffic look like ordinary HTTPS browsing) is not in the built-in menu: you have to request WebTunnel bridges and paste them in. To get fresh obfs4 or WebTunnel bridges, message **@GetBridgesBot** on Telegram (`/obfs4` or `/webtunnel`), use bridges.torproject.org (blocked in Iran), or email the Tor Project (from Iran, frontdesk@torproject.org with "private bridge ir" in the subject).
- **Psiphon**: an open-source circumvention VPN. Get it only from Google Play, the App Store, psiphon.ca, or by sending a blank email to get@psiphon3.com (Android and Windows). Psiphon itself says it is not a full anonymity tool.
- **Outline**: open-source software for running your own VPN server and sharing access keys; it has been independently audited. Use only a key from your own server or from someone you genuinely trust—whoever runs the server can see where your traffic goes.
- **Messaging-app proxies**: If Signal or WhatsApp is blocked, a proxy can reconnect it. EFF says your messages stay end-to-end encrypted, so nobody, including whoever runs the proxy, can read them, but the proxy provider can see your IP address: use one from someone you trust. Signal suggests sharing proxy links only by direct or other non-public messages, so censors do not find them.

### 2. Avoid the biggest circumvention traps

- **Say no to sketchy "free unlimited VPN" apps**: a VPN provider sees all the traffic it carries and can log it, and some free VPNs pay for themselves by selling your data. An app forwarded in a channel may not be the real app at all.
- **Check what a shared VPN config can see**: If you use someone else's custom proxy/VPN configuration link, EFF warns that the provider sees the traffic you send through it and can keep logs of the websites you access; HTTPS still encrypts everything except the name of the site. Only use servers run by organisations or people you genuinely trust.

### 3. Pair circumvention with basic hygiene

- Keep your browser's HTTPS-only setting on (see [network surveillance](network-surveillance.md)) so an untrusted proxy, VPN, or Tor exit relay cannot read or alter the contents of the pages you visit.
- A VPN makes you appear to be wherever its server is, and signing in from a location different from usual can make a service ask for an extra check: Google, for example, may ask you to confirm your phone number, enter a code sent by text or voice call, or verify your recovery email. Keep [account recovery](account-recovery.md) details current beforehand.

## What this does not protect against

- **Legal risk of using the tool itself**: EFF warns that whoever controls your connection may notice that you are using a particular circumvention tool and take action against you or others. In some countries the tools themselves are restricted: Freedom House reports that in Iran the sale and distribution of VPNs was criminalized in 2023 and that in February 2024 the Supreme Council of Cyberspace prohibited the use of unlicensed VPNs. Check the current rules where you are.
- **Circumvention is NOT anonymity**: EFF says a VPN hides your outgoing traffic from your ISP and the local network, **not** from the VPN provider, which can keep logs of the websites you access; a VPN is not a tool for anonymity, and sites can still track you through cookies or fingerprinting. For anonymity, EFF says **Tor** is a better choice than a VPN.
- **Complete internet shutdowns (blackouts)**: If authorities physically cut networks or allow only a short list of approved services ("whitelist" mode), no ordinary VPN or Tor bridge can reach the outside internet. (Briar can still pass messages between nearby devices over Bluetooth or Wi-Fi, or via memory cards, but it cannot reach the outside internet either.)
- **Endpoint surveillance**: No VPN or Tor tunnel protects your messages if [spyware](spyware.md) is already running on your device or if your phone is seized unlocked.
- **Public censorship testing tools**: **OONI Probe** helps document blocking, but anyone watching your connection (ISP, government, employer) can see that you run it, its tests visit sites that may be provocative, and its results are published by default (you can opt out in the app's settings). In some countries running it could lead to prosecution; OONI suggests consulting a local lawyer. Check your [threat model](threat-modelling.md) first.

## If it already happened

If your usual circumvention tool stops working, or you realised you installed an untrusted VPN app:

1. **If you installed a sketchy VPN or unknown APK**: Disconnect, uninstall the app, delete any unknown **VPN profiles or root certificates** in device settings, run a malware check (or reset the device if high-risk), and change [passwords](passwords.md) for any accounts used while connected.
2. **If your current bridge or VPN is blocked**: Do not panic-download random files from search results or channels. A method that works on one ISP may fail on another, and mobile data and home internet can behave differently—try switching between them. For users in Iran, the Tor Project suggests trying, in order: direct connection → Connection Assist → WebTunnel → obfs4 → Snowflake, and then dnstt through the Orbot app. Or ask a trusted contact abroad to share a private Outline/VPN server key over an encrypted channel. Keep more than one method ready before restrictions get worse.
3. **Check OONI's open data** (OONI Explorer, via [ooni.org/data](https://ooni.org/data/)) from a working connection to see whether others are seeing the same block.

## Sources

- [EFF Surveillance Self-Defense — How to: Understand and Circumvent Network Censorship](https://ssd.eff.org/module/understanding-and-circumventing-network-censorship) (checked 2026-12-08)
- [Tor Project Support — Connecting to Tor from censored regions](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/) (checked 2026-12-08)
- [Tor Project Support — Unblocking Tor](https://support.torproject.org/tor-browser/circumvention/unblocking-tor/) (checked 2026-12-08)
- [Tor Project Support — Getting bridges](https://support.torproject.org/tor-browser/circumvention/getting-bridges/) (checked 2026-12-08)
- [Psiphon — Frequently asked questions](https://psiphon.ca/en/faq.html) (checked 2026-12-08)
- [Outline](https://getoutline.org/) (checked 2026-12-08)
- [Signal Blog — Help people in Iran reconnect to Signal – a request to our community](https://signal.org/blog/run-a-proxy/) (checked 2026-12-08)
- [OONI — Risks: Things you should know before running OONI Probe](https://ooni.org/about/risks/) (checked 2026-12-08)
- [OONI — Data](https://ooni.org/data/) (checked 2026-12-08)
- [Briar — How it works](https://briarproject.org/how-it-works/) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-08)
- [Google Account Help — Unusual sign-in location detected](https://support.google.com/accounts/answer/2506340?hl=en) (checked 2026-12-08)
- [Freedom House — Iran: Freedom on the Net 2024](https://freedomhouse.org/country/iran/freedom-net/2024) (checked 2026-12-08)
