---
title: Software updates
description: Why installing security updates quickly closes known attack paths, and what to do when a device stops receiving patches.
lastChecked: 2026-12-08
---

## In short

Automatic software updates are one of the highest-return security habits you can have. Once a vendor publishes a patch, attackers immediately reverse-engineer it to attack people who wait weeks to restart their phone or browser. Turn on automatic security updates for your operating system, browsers, and apps—and stop using devices that no longer receive security patches.

## Why it matters

Every piece of software contains bugs, and some bugs let attackers read data, run code remotely, or bypass lock screens. When Apple, Google, Microsoft, Mozilla, or Signal releases a security fix, the details of the flaw often become public within days. Criminals and [spyware](spyware.md) operators specifically scan for devices running older, unpatched versions because those attacks are cheap, reliable, and well-documented.

For people facing higher risks, emergency security updates also close **zero-day exploits** already being used in the wild against journalists, activists, and ordinary users via poisoned web pages, images, or message attachments.

## What to do

### 1. Turn on automatic updates everywhere

- **Phones (iOS & Android)**: Enable automatic OS updates and rapid security responses (iOS **Security Responses & System Files**, Android **Google Play system updates**).
- **Computers (Windows, macOS, Linux)**: Enable automatic security updates. On laptops, remember that many updates only finish after you **restart**, so do not dismiss restart prompts for weeks.
- **Browsers and messaging apps**: Keep Firefox, Chrome, Brave, Tor Browser, and Signal set to update automatically. Browsers interact with untrusted code on every website you visit, making timely browser updates especially urgent.

### 2. Update routers and IoT devices too

Home Wi-Fi routers, NAS drives, and smart home gadgets often run exposed to the internet with default firmware. Check your router's admin page periodically for firmware updates, or choose a router that updates itself automatically.

### 3. Check end-of-life (EOL) dates

Every phone and operating system stops getting security fixes eventually:

- **Do not keep using an unsupported OS for banking, messaging, or sensitive work** (for example, an old Android phone stuck on security patches from three years ago, or an unpatched Windows version past end-of-support).
- **If an older phone has an unlocked bootloader and official community support** (such as LineageOS or hardware still within vendor support for GrapheneOS), replacing abandoned vendor software may extend its safe life—otherwise, plan to retire or downgrade what you trust that device with.

### 4. Only install updates from official channels

Never install "critical Flash/browser/VPN update" pop-ups that appear inside a webpage or chat message. Always update through your operating system's **Settings** app, the official App Store / Play Store, or the browser's own **About / Update** menu.

## What this does not protect against

- **Brand-new zero-day attacks**: Updates fix known flaws; they cannot patch a vulnerability the vendor has not discovered or fixed yet. (That is why high-risk users pair fast updates with reduced attack surface, such as iOS Lockdown Mode.)
- **Reckless clicks or stolen passwords**: An up-to-date phone will not stop you from typing your credentials into a [phishing](phishing.md) page or giving a scammer your money.
- **Privacy settings reset or changed by vendors**: Major feature upgrades occasionally re-enable telemetry or AI features—review privacy settings briefly after big yearly OS upgrades.

## If it already happened

If you fell far behind on updates or see a news alert about an actively exploited vulnerability in your phone or browser:

1. **Back up important personal files first** ([backups](backups.md)) if the update is a major OS upgrade.
2. **Apply all pending OS, browser, and app updates immediately** and restart the device completely.
3. **If you clicked a fake "update installer" file** from a webpage or chat message, treat it as [malicious software](malicious-apps-and-files.md): disconnect from the network, remove it, change passwords from a clean device, and consider a full OS reinstall.

## Sources

- [Cybersecurity and Infrastructure Security Agency (CISA) — Update Your Software](https://www.cisa.gov/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Keeping devices and software up to date](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/install-the-latest-software-and-app-updates) (checked 2026-12-08)
- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware?](https://ssd.eff.org/) (checked 2026-12-08)
- [Apple Support — Apple security releases](https://support.apple.com/) (checked 2026-12-08)
