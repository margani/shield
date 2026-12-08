---
title: Censorship and circumvention
description: How internet filtering works, how to choose safe circumvention tools like Tor bridges and vetted proxies, and what circumvention cannot hide.
lastChecked: 2026-12-08
---

## In short

Governments and local networks block websites and apps by poisoning DNS lookups, blocking IP addresses, or inspecting TLS handshakes with Deep Packet Inspection (DPI). Safe circumvention relies on **open-source, verified tools** designed to disguise traffic—such as **Tor Browser with Bridges (Snowflake, obfs4, WebTunnel)**, **Psiphon**, or **trusted self-hosted proxies (like Outline)**—while avoiding random "free VPN" APKs that trade access for [malware](malicious-apps-and-files.md) or logging.

## Why it matters

When websites, news outlets, or messengers like Signal are blocked, people urgently search for any working tunnel. Scammers and surveillance actors exploit that urgency by distributing trojanised "anti-filter" VPN apps in chat channels, or running rogue proxy servers that inject ads, spy on unencrypted metadata, and harvest account sessions. Knowing which tools are open-source and verifiable—and the difference between **bypassing a block** and **being anonymous**—protects both your access and your safety.

## What to do

### 1. Get circumvention tools safely before you need them

Because official app stores and circumvention websites are often blocked too, prepare backups early:

- **Download only from official stores, official GitHub releases, or verified mirrors**: Never install random `.apk` or `.exe` files forwarded in Telegram groups unless you verify the cryptographic signature or official hash.
- **Tor Browser + Pluggable Transports**: When direct Tor connections are blocked, open Tor Browser's Connection settings and try built-in **Snowflake** (which disguises traffic as WebRTC video/audio calls through volunteer proxies), **obfs4**, or **WebTunnel** bridges. If built-in bridges are blocked, request fresh bridges through Tor's official Telegram bot or email autoresponder (`bridges.torproject.org`).
- **Open-source anti-censorship tools**: **Psiphon** (from official verified channels) and **Outline** (when connected to an access key shared by a trusted organisation or your own VPS) are widely used against heavy DPI filtering.
- **Signal TLS Proxies**: If only Signal is blocked while HTTPS works elsewhere, trusted community-run or self-hosted Signal TLS proxies can keep encrypted messages flowing without sending your whole phone's traffic through a stranger's VPN.

### 2. Avoid the biggest circumvention traps

- **Say no to sketchy "free unlimited VPN" apps**: Many free commercial VPNs—especially unverified mobile apps pushed during protests or blocks—log everything, sell browsing histories, bundle adware/spyware, or expose you to malicious DNS hijacking.
- **Check what a shared VPN config can see**: If you use someone else's custom proxy/VPN configuration link, that server operator can see which domains you visit (unless you route Tor on top or rely strictly on HTTPS). Only use servers run by organisations or people you genuinely trust.

### 3. Pair circumvention with basic hygiene

- Keep **HTTPS-Only Mode** enabled in your browser so even an untrusted exit node or proxy server cannot read or alter webpage contents.
- Avoid switching rapidly between multiple countries/IPs while logged into sensitive bank or email accounts, which can trigger automated lockouts—keep [account recovery](account-recovery.md) details current beforehand.

## What this does not protect against

- **Circumvention is NOT anonymity**: Bypassing a block with a VPN or proxy hides destination websites from your local ISP, **not** from the VPN/proxy operator or from the accounts you log into. For anonymity from both your ISP and the destination, use **Tor Browser**.
- **Complete internet shutdowns (blackouts)**: If authorities physically cut international links or restrict traffic exclusively to a domestic intranet ("allow-list" filtering), no ordinary VPN or Tor bridge can reach the outside internet. (Local mesh apps like Briar only connect nearby devices over Wi-Fi/Bluetooth.)
- **Endpoint surveillance**: No VPN or Tor tunnel protects your messages if [spyware](spyware.md) is already running on your device or if your phone is seized unlocked.
- **Public censorship testing tools**: Tools like **OONI Probe** help document blocks globally, but running tests sends probe traffic from your real connection—check your [threat model](threat-modelling.md) before running measurement tools in strict jurisdictions.

## If it already happened

If your usual circumvention tool stops working, or you realised you installed an untrusted VPN app:

1. **If you installed a sketchy VPN or unknown APK**: Disconnect, uninstall the app, delete any unknown **VPN profiles or root certificates** in device settings, run a malware check (or reset the device if high-risk), and change [passwords](passwords.md) for any accounts used while connected.
2. **If your current bridge or VPN is blocked**: Do not panic-download random files from search results or channels. Switch to **Tor Browser with Snowflake / fresh WebTunnel bridges**, or ask a trusted contact abroad to share a verified official mirror or a private Outline/VPN server key over an encrypted channel.
3. **Check OONI Explorer** (`ooni.org`) from a working connection to see whether a service outage is a nationwide block or a local issue.

## Sources

- [The Tor Project — Circumvention and Bridges Manual](https://tb-manual.torproject.org/) (checked 2026-12-08)
- [OONI — Open Observatory of Network Interference](https://ooni.org/) (checked 2026-12-08)
- [Privacy Guides — VPNs and Circumvention Basics](https://www.privacyguides.org/en/vpn) (checked 2026-12-08)
- [Electronic Frontier Foundation — Surveillance Self-Defense](https://ssd.eff.org/) (checked 2026-12-08)
