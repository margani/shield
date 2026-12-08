---
title: Network surveillance
description: What your ISP, Wi-Fi operator, and mobile carrier can see—and the exact limits of HTTPS, encrypted DNS, VPNs, and Tor.
lastChecked: 2026-12-08
---

## In short

Whenever you connect to the internet, your ISP, Wi-Fi router, or mobile carrier can normally see which domains and IP addresses you contact, even when **HTTPS** encrypts the page contents. **HTTPS** protects against content tampering on public Wi-Fi, **a trustworthy VPN** shifts trust from your local ISP to the VPN provider, and **Tor Browser** sends your traffic through three relays so your network cannot see which sites you visit and the sites cannot see your IP address—though none of them protect an infected device or logged-in social accounts.

## Why it matters

People often hear exaggerated promises from VPN advertisements ("become completely invisible online!") or assume public Wi-Fi steals everything automatically. Reality is sharper:

- With **HTTPS** enabled everywhere, coffee-shop Wi-Fi operators cannot read your bank password or which article you read on a news site—but they and your ISP can still see **which websites/domains you visit**, at what time, and how much data moves.
- A **VPN** does **not** make you anonymous to the websites you log into, nor does it erase cookies, browser fingerprints, or [trackers and location](trackers-and-location.md). It simply puts an encrypted tunnel between your device and the VPN company's server.

## What to do

### 1. Rely on HTTPS everywhere

- Turn on your browser's HTTPS-only setting so it warns you before loading a page that is not encrypted. In Chrome it is called **Always use secure connections** (Settings > Privacy and security > Security).
- Do not install custom "security certificates" demanded by a hotel, airport, workplace, or government network. Forcing people to install a root certificate lets whoever owns it decrypt almost all of their internet traffic; Kazakhstan's government has tried exactly this.

### 2. Know when a VPN helps—and pick an honest one

A VPN is helpful to hide your browsing domains from your local ISP or Wi-Fi owner, or for basic [censorship circumvention](censorship-and-circumvention.md). Now that most sites use HTTPS, a VPN matters less on public Wi-Fi than it once did. Because a VPN provider sees everything your ISP used to see, choose carefully:

- Be wary of "free" VPNs: some pay for themselves by selling your data. An app forwarded as a random APK may not be the real app at all (see [malicious apps and files](malicious-apps-and-files.md)).
- Look for providers with **independent security audits, open-source apps, and modern protocols like WireGuard** (Privacy Guides currently recommends Proton VPN, IVPN, and Mullvad—keeping in mind which ones are reachable under local censorship). Do not rely on a "no logs" promise: you have no way to verify it.
- If you are not routing DNS through a VPN or Tor, you can turn on encrypted DNS (**DNS over HTTPS / DoT**) in your OS or browser; in Chrome it is **Use secure DNS**. It hides your lookups from the local network, but the DNS provider you choose can now see them.

### 3. Use Tor Browser when anonymity from both network and destination matters

- Unlike a VPN (which sees both your real IP address and every site you visit), **Tor Browser** routes your connection through three relays: the first sees your IP address but not the site, the last sees the site but not your IP address, and the website never sees your IP address. Your ISP can still see that you are using Tor, which may make you stand out.
- Do not log into your personal everyday accounts inside the same Tor session where you want anonymity, and do not install extra browser extensions inside Tor Browser.

### 4. Remember cellular networks

Your mobile carrier sees which cell towers your SIM connects to whenever your phone has cellular signal, so your location can be worked out from the towers. Police in some places use fake cell towers (cell-site simulators, or IMSI catchers) to locate or identify phones. Turning off 2G (iPhone Lockdown Mode and Android Advanced Protection both do this) can protect against some of them. Keep calls and messages inside [end-to-end encrypted](end-to-end-encryption.md) apps rather than SMS or ordinary voice calls.

## What this does not protect against

- **Logging into your accounts**: Using a VPN or Tor does not hide who you are from Google, Instagram, or your bank once you sign into your personal account.
- **Browser fingerprinting and trackers**: Websites track you across sessions via cookies, screen/font fingerprints, and logged-in accounts even behind a VPN.
- **Traffic timing analysis**: An adversary able to watch large parts of the internet, including both ends of a connection, may still match up traffic patterns and deanonymize you, even over Tor.
- **Device compromise**: Network encryption cannot hide anything from [spyware](spyware.md) already running on your phone or laptop.

## If it already happened

If you used an unencrypted network, untrusted public Wi-Fi, or a sketchy "free VPN" with sensitive accounts:

1. **Disconnect from the suspicious Wi-Fi or uninstall the untrusted VPN app** and remove any unknown VPN or root certificate profiles from your device settings.
2. **Switch to a trusted network or vetted VPN/Tor connection**, sign out of active sessions on your email and key accounts, and rotate any [passwords](passwords.md) you typed over plain HTTP.
3. **Check whether an adversary saw metadata** you need to plan around (for instance, if your ISP saw connections to sensitive sites without a VPN/Tor) and adjust your [threat model](threat-modelling.md) accordingly.

## Sources

- [Privacy Guides — How Do VPNs Protect Your Privacy? Our VPN Overview](https://www.privacyguides.org/en/basics/vpn-overview/) (checked 2026-12-08)
- [Privacy Guides — Private VPN Service Recommendations and Comparison](https://www.privacyguides.org/en/vpn/) (checked 2026-12-08)
- [Privacy Guides — Tor Overview](https://www.privacyguides.org/en/advanced/tor-overview/) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — What Should I Know About Encryption?](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [EFF — Victory: Android 11 Rolls out Improved Certificate Warnings](https://www.eff.org/deeplinks/2020/03/victory-android-11-rolls-out-improved-certificate-warnings) (checked 2026-12-08)
- [Google Chrome Help — Manage Chrome safety and security](https://support.google.com/chrome/answer/10468685) (checked 2026-12-08)
