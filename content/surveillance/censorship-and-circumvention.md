---
title: Censorship and circumvention
description: How internet filtering works, how to get Tor bridges and trusted proxies safely, and what getting around a block does not hide.
lastChecked: 2026-12-19
---

## In short

Governments and networks block sites and apps by tampering with DNS (the internet's address book), blocking IP addresses, filtering on the site name that HTTPS leaves visible, blocking whole kinds of traffic, slowing it down, or switching networks off. **Tor Browser with bridges**, **Psiphon**, or an **Outline server run by you or someone you trust** can often get around a block. No tool works everywhere, and getting around a block does not make you anonymous.

## Why it matters

People need a working tunnel urgently, and that is easy to exploit. Whoever runs a VPN or proxy can see where your traffic goes. Fake sites and channels pose as real tools: Outline warns that getoutline.me and the Telegram channel @OutlineVpnOfficial are not affiliated with it.

> [!warning] Circumvention can put you at risk
> Whoever controls your connection may notice that you use a circumvention tool and act against you. In Iran, Freedom House reported that selling and distributing VPNs was criminalised in 2023 and that unlicensed VPNs were prohibited in February 2024. Check the situation where you are before you start.

## What to do

### 1. Get tools before you need them

1. Download only from official stores, the project's own website or its official channels. Do not install app files forwarded in chat groups unless you can verify their signature.
2. **Tor Browser when its site is blocked:** use the Tor Project's Telegram bot @gettor_bot, or email gettor@torproject.org with the subject `windows`, `macos`, `linux` or `android`. Verifying the signature is recommended.
3. **Psiphon** (open source): get it from Google Play, the App Store or psiphon.ca, or, on Android and Windows, by sending an empty email to get@psiphon3.com (some email providers block the attachment). Limit: Psiphon says a VPN cannot make you anonymous.
4. **Outline** (open source, independently audited): run your own server, or use a key from someone you truly trust. Limit: whoever runs the server can see where your traffic goes.
5. Keep more than one method ready before restrictions get worse: a method that works today may be blocked tomorrow.

### 2. Use Tor bridges

A **bridge** is an unlisted way into the Tor network.

1. Try **Connection Assist** first: pick your country and let it choose.
2. To choose yourself: Settings > Connection > **Select a Built-In Bridge** (on Android: Config Bridge > Use a Bridge). **Snowflake** routes you through volunteers' connections. Built-in **obfs4** bridges are widely known and often blocked.
3. **WebTunnel** makes traffic look like ordinary HTTPS browsing. It is not built in: message @GetBridgesBot on Telegram with `/webtunnel` (or `/obfs4`) and paste the result in.
4. You can also choose **Request bridges** inside Tor Browser, or email bridges@torproject.org from a Gmail or Riseup address. The website bridges.torproject.org is blocked in Iran.

**In Iran**, the Tor Project suggests this order: direct connection, Connection Assist, WebTunnel, obfs4, Snowflake, then **dnstt** through the Orbot app (it is not in Tor Browser). Its support team speaks Farsi: email frontdesk@torproject.org with "private bridge ir" in the subject to get bridges. Telegram, WhatsApp and Signal (@torsupport.89) also work if you can reach them.

Limit: your network may still work out that you use Tor, and no bridge works when the network is cut.

### 3. Messaging proxies

If Signal or WhatsApp is blocked, a proxy can reconnect it. EFF says messages stay end-to-end encrypted, so the proxy operator cannot read them, but can see your IP address. Use one from someone you trust. Signal suggests sharing proxy links only in private messages, so censors do not find them.

### 4. Avoid the traps

- Be wary of "free unlimited VPN" apps. EFF warns that some free VPNs sell your data, and a forwarded file may not be the real app at all, but [malware](malicious-apps-and-files.md).
- With someone else's VPN or proxy configuration, its owner can log the sites you visit. HTTPS still hides the content, but not the site name.
- Keep HTTPS-only mode on, so a proxy or Tor exit cannot read or change pages (see [network surveillance](network-surveillance.md)).
- A VPN makes you appear to be where its server is. A service may then ask for an extra sign-in check, for example Google may want a code sent to your phone or your recovery email. Set up [account recovery](account-recovery.md) beforehand.

## What this does not protect against

- **Anonymity:** a VPN hides your traffic from your ISP, not from the VPN company. Cookies and browser details can still identify you. EFF says Tor is a better choice than a VPN for anonymity.
- **Shutdowns and whitelists:** if the network is cut, or only approved services are allowed, ordinary VPNs and bridges stop working. Iran has had long shutdowns: Freedom House reports one of 88 days starting in late February 2026. See [internet shutdowns](internet-shutdowns.md). **Briar** says it can sync messages by Bluetooth, Wi-Fi or memory card when the internet is down. That only links devices you can reach this way; it is not a way out to the wider internet.
- **Cost and tiers:** Freedom House reports that in Iran, VPNs, satellite internet and the less restricted "Internet Pro" packages have been too expensive for most people.
- **Your device:** no tunnel protects you from [spyware](spyware.md) or from someone holding your unlocked phone.

> [!warning] Testing tools are visible
> **OONI Probe** records censorship, but your ISP, government or employer can see you running it. It may visit sensitive sites, and results are published by default (you can opt out in settings). In some countries this could lead to prosecution. OONI suggests talking to a local lawyer. Check your [threat model](threat-modelling.md) first.

## If it already happened

**You installed a doubtful VPN or unknown app:**

1. Disconnect and uninstall it. Remove VPN profiles or certificates you do not recognise.
2. Run a malware check, or reset the device if you are at high risk.
3. Change [passwords](passwords.md) for accounts you used while it was connected, preferably from another device.

**Your usual method stopped working:**

1. Do not rush to install files from search results or unknown channels.
2. Try switching between mobile data and Wi-Fi: the Tor Project notes that what works can depend on the provider and the network.
3. Try another method from the list above, or ask a trusted contact abroad for a private server key over an encrypted chat.
4. From a working connection, you can check [OONI's open data](https://ooni.org/data/) to see whether others see the same block.

## Sources

- [EFF Surveillance Self-Defense — How to: Understand and Circumvent Network Censorship](https://ssd.eff.org/module/understanding-and-circumventing-network-censorship) (checked 2026-12-19)
- [Tor Project Support — Connecting to Tor from censored regions](https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/) (checked 2026-12-19)
- [Tor Project Support — Unblocking Tor](https://support.torproject.org/tor-browser/circumvention/unblocking-tor/) (checked 2026-12-19)
- [Tor Project Support — Getting bridges](https://support.torproject.org/tor-browser/circumvention/getting-bridges/) (checked 2026-12-19)
- [Psiphon — Frequently asked questions](https://psiphon.ca/en/faq.html) (checked 2026-12-19)
- [Outline](https://getoutline.org/) (checked 2026-12-19)
- [Signal Blog — Help people in Iran reconnect to Signal](https://signal.org/blog/run-a-proxy/) (checked 2026-12-19)
- [OONI — Risks: Things you should know before running OONI Probe](https://ooni.org/about/risks/) (checked 2026-12-19)
- [OONI — Data](https://ooni.org/data/) (checked 2026-12-19)
- [Briar — How it works](https://briarproject.org/how-it-works/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-19)
- [Google Account Help — Unusual sign-in location detected](https://support.google.com/accounts/answer/2506340?hl=en) (checked 2026-12-19)
- [Freedom House — Iran: Freedom on the Net 2024](https://freedomhouse.org/country/iran/freedom-net/2024) (checked 2026-12-19)
- [Freedom House — Iran: Freedom on the Net 2026](https://freedomhouse.org/country/iran/freedom-net/2026) (checked 2026-12-19)
