---
title: Network surveillance
description: What your ISP, Wi-Fi operator, and mobile carrier can see—and the exact limits of HTTPS, encrypted DNS, VPNs, and Tor.
lastChecked: 2026-12-08
---

## In short

Whenever you connect to the internet, your ISP, Wi-Fi router, or mobile carrier can normally see which domains and IP addresses you contact, even when **HTTPS** encrypts the page contents. **HTTPS** protects against content tampering on public Wi-Fi, **a trustworthy VPN** shifts trust from your local ISP to the VPN provider, and **Tor Browser** hides both your traffic and your identity across multiple relays—though none of them protect an infected device or logged-in social accounts.

## Why it matters

People often hear exaggerated promises from VPN advertisements ("become completely invisible online!") or assume public Wi-Fi steals everything automatically. Reality is sharper:

- With **HTTPS** enabled everywhere, coffee-shop Wi-Fi operators cannot read your bank password or which article you read on a news site—but they and your ISP can still see **which websites/domains you visit**, at what time, and how much data moves.
- A **VPN** does **not** make you anonymous to the websites you log into, nor does it erase cookies, browser fingerprints, or [trackers and location](trackers-and-location.md). It simply puts an encrypted tunnel between your device and the VPN company's server.

## What to do

### 1. Rely on HTTPS everywhere

- Make sure **HTTPS-Only Mode** is turned on in your browser (Firefox, Brave, Chrome) so your browser warns or refuses to load unencrypted HTTP pages.
- Avoid connecting to unknown devices or installing custom "Wi-Fi security certificates" demanded by hotel, airport, or workplace networks (an untrusted root certificate lets that network intercept encrypted HTTPS traffic).

### 2. Know when a VPN helps—and pick an honest one

A VPN is helpful on untrusted public Wi-Fi, to hide your browsing domains from your local ISP, or for basic [censorship circumvention](censorship-and-circumvention.md). Because a VPN provider sees everything your ISP used to see, choose carefully:

- Avoid "free" VPNs sold via ads or forwarded as random APKs (many log and sell user traffic or carry [malware](malicious-apps-and-files.md)).
- Look for providers with **independent security audits, open-source apps, no-logs policies verified in practice, and modern protocols like WireGuard** (for example, Mullvad, Proton VPN, or IVPN—keeping in mind which ones are reachable under local censorship).
- Turn on encrypted DNS (**DNS over HTTPS / DoT**) in your OS or browser if you are not routing DNS through a VPN or Tor.

### 3. Use Tor Browser when anonymity from both network and destination matters

- Unlike a VPN (which sees both your real IP address and every site you visit), **Tor Browser** routes your connection through three independent relays and separates browser tabs so neither your ISP nor the website can easily link your identity to your destination.
- Do not log into your personal everyday accounts inside the same Tor session where you want anonymity, and do not install extra browser extensions inside Tor Browser.

### 4. Remember cellular networks

Your mobile carrier sees which cell towers your SIM connects to whenever your phone has cellular signal, and fake cell towers (IMSI catchers) can force downgrade attacks in sensitive areas—keep calls and messages inside [end-to-end encrypted](end-to-end-encryption.md) apps rather than SMS or voice calls.

## What this does not protect against

- **Logging into your accounts**: Using a VPN or Tor does not hide who you are from Google, Instagram, or your bank once you sign into your personal account.
- **Browser fingerprinting and trackers**: Websites track you across sessions via cookies, screen/font fingerprints, and logged-in accounts even behind a VPN.
- **Traffic timing analysis**: At nation-state scale, powerful adversaries watching both ends of a connection (your ISP and a destination server) may still correlate timing patterns even over Tor or VPNs.
- **Device compromise**: Network encryption cannot hide anything from [spyware](spyware.md) already running on your phone or laptop.

## If it already happened

If you used an unencrypted network, untrusted public Wi-Fi, or a sketchy "free VPN" with sensitive accounts:

1. **Disconnect from the suspicious Wi-Fi or uninstall the untrusted VPN app** and remove any unknown VPN or root certificate profiles from your device settings.
2. **Switch to a trusted network or vetted VPN/Tor connection**, sign out of active sessions on your email and key accounts, and rotate any [passwords](passwords.md) you typed over plain HTTP.
3. **Check whether an adversary saw metadata** you need to plan around (for instance, if your ISP saw connections to sensitive sites without a VPN/Tor) and adjust your [threat model](threat-modelling.md) accordingly.

## Sources

- [Privacy Guides — VPNs and Threat Modelling](https://www.privacyguides.org/en/vpn) (checked 2026-12-08)
- [Electronic Frontier Foundation — Surveillance Self-Defense](https://ssd.eff.org/) (checked 2026-12-08)
- [The Tor Project — Tor Browser Manual](https://tb-manual.torproject.org/) (checked 2026-12-08)
- [Privacy Guides — Tor Overview](https://www.privacyguides.org/en/) (checked 2026-12-08)
