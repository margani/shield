---
title: Network surveillance
description: What your internet provider, Wi-Fi operator and mobile carrier can see, and the limits of HTTPS, encrypted DNS, VPNs and Tor.
lastChecked: 2026-12-19
---

## In short

Whenever you go online, your internet provider (ISP), Wi-Fi operator or mobile carrier can normally see which sites and servers you connect to, even when **HTTPS** (the encryption behind the padlock) hides what is on the page. A **VPN** hides that list from your local network but shows it to the VPN company instead. **Tor Browser** splits the knowledge between three servers, so no single one knows both who you are and where you go. None of these protects an infected phone, or hides who you are once you sign in to your own account.

## Why it matters

VPN advertisements often promise far more than a VPN can do. Others assume that public Wi-Fi steals everything. The truth is narrower:

- With **HTTPS**, a café Wi-Fi owner cannot read your password or the exact page you opened. They and your ISP can still see which domain (the site's name) you visited, when, and how much data moved.
- A **VPN** does not make you anonymous to websites. It does not remove cookies or [trackers](trackers-and-location.md). It only puts an encrypted tunnel between your device and the VPN company.

## What to do

### 1. Insist on HTTPS

1. Turn on your browser's HTTPS-only setting, so it warns you before loading an unencrypted page. In Chrome: Settings > Privacy and security > Security > **Always use secure connections**.
2. Do not install a "security certificate" that a hotel, airport, employer, school or government network asks you to install. Whoever owns that certificate, and controls the network, can decrypt almost all of your internet traffic. Kazakhstan's government has tried to make people do this.

### 2. Know when a VPN helps, and choose carefully

A VPN is useful to hide the sites you visit from your ISP or the Wi-Fi owner, and to get around [censorship](censorship-and-circumvention.md). Because most sites now use HTTPS, it matters less on public Wi-Fi than it used to.

The VPN company can see everything your ISP saw before, and can change unencrypted traffic. So:

- Be careful with "free" VPNs. Some pay their costs by selling your data. An app passed around as a file (APK) may not be the real app at all (see [malicious apps and files](malicious-apps-and-files.md)). Being in an app store does not by itself make a VPN safe.
- Look for **independent security audits, open-source apps and modern protocols such as WireGuard or OpenVPN**. An audit is a good sign, not a guarantee.
- Privacy Guides currently recommends Proton VPN, IVPN and Mullvad. Limit: a recommendation does not mean the service connects from your country, and EFF says it cannot vouch for any VPN.
- Do not rely on a "no logs" promise. You have no way to check it.

> [!warning] Using a VPN or Tor can itself be a risk
> Your network can often tell that you are using them. In some countries this is restricted: in Iran, Freedom House reported that unlicensed VPNs were prohibited in February 2024. Check the risk where you are.

### 3. Know what encrypted DNS does

DNS is how your device looks up a site's address. **Encrypted DNS** hides those lookups from the local network, but the DNS provider you use can still see them.

Chrome has this turned on by default (Settings > Privacy and security > Security > **Use secure DNS**). In the default mode, if the encrypted lookup fails, Chrome falls back to an unencrypted one. If you choose a custom provider there, it does not fall back. Encrypted DNS adds little if a VPN already carries your lookups, and it does not hide the sites from your ISP.

### 4. Use Tor Browser when you need more than a VPN

1. Get Tor Browser from the official Tor Project site. If that is blocked, follow [censorship and circumvention](censorship-and-circumvention.md).
2. Tor sends your traffic through three relays. The first sees your IP address but not the site. The last sees the site but not your IP address.
3. Do not sign in to your everyday accounts in the same session where you want to be anonymous, and do not add browser extensions.
4. Check that sites use HTTPS. The last relay (the "exit node") can be run by anyone, and can read or change traffic that is not encrypted.

Your ISP can see that you connect to Tor, which may make you stand out. Hidden entry points called **bridges** help where Tor is blocked, but may not hide it from a determined observer.

### 5. Remember the mobile network

- Your carrier can work out where any powered-on phone on its network is, from the cell towers it connects to. A VPN does not change this. If that matters, the only sure answer is not to carry the phone.
- Police in some places use fake cell towers (**cell-site simulators**, or IMSI catchers) to locate or identify phones. Turning off 2G protects against some of them. iPhone **Lockdown Mode** and **Android Advanced Protection** include this (see [spyware](spyware.md) for how to turn them on and what else they change).
- Use [end-to-end encrypted](end-to-end-encryption.md) apps instead of SMS and ordinary phone calls.

## What this does not protect against

- **Your own logins:** a VPN or Tor does not hide you from Google, Instagram or your bank once you sign in.
- **Fingerprinting and trackers:** sites can still recognise you by cookies, by the details of your browser, and by your accounts.
- **Traffic timing:** someone who can watch large parts of the internet, including both ends of your connection, may match the patterns and identify you, even over Tor.
- **A compromised device:** network encryption hides nothing from [spyware](spyware.md) on your own phone or computer.
- **Internet shutdowns:** none of these creates a connection where there is none (see [internet shutdowns](internet-shutdowns.md)).

## If it already happened

If you used a suspicious Wi-Fi network or a doubtful VPN for something sensitive:

1. Disconnect from that network, uninstall the VPN app you do not trust, and remove any VPN profile or certificate in your device settings that you do not recognise. If a certificate was installed by your employer or school, or by someone who checks your phone, removing it may be noticed.
2. From a network you trust, sign out other sessions on your email and key accounts.
3. Change any [password](passwords.md) you typed on a page without HTTPS, or while an unknown certificate was installed. Turn on [two-step sign-in](two-step-sign-in.md).
4. Think about what the network saw (which sites, when, from where) and update your [threat model](threat-modelling.md).

## Sources

- [Privacy Guides — How Do VPNs Protect Your Privacy? Our VPN Overview](https://www.privacyguides.org/en/basics/vpn-overview/) (checked 2026-12-19)
- [Privacy Guides — Private VPN Service Recommendations and Comparison](https://www.privacyguides.org/en/vpn/) (checked 2026-12-19)
- [Privacy Guides — Tor Overview](https://www.privacyguides.org/en/advanced/tor-overview/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — What Should I Know About Encryption?](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Use Tor](https://ssd.eff.org/module/how-to-use-tor) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Mobile Phones: Location Tracking](https://ssd.eff.org/module/mobile-phones-location-tracking) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [EFF — Victory: Android 11 Rolls out Improved Certificate Warnings](https://www.eff.org/deeplinks/2020/03/victory-android-11-rolls-out-improved-certificate-warnings) (checked 2026-12-19)
- [Google Chrome Help — Manage Chrome safety and security](https://support.google.com/chrome/answer/10468685) (checked 2026-12-19)
- [Freedom House — Iran: Freedom on the Net 2024](https://freedomhouse.org/country/iran/freedom-net/2024) (checked 2026-12-19)
