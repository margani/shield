---
title: Software updates
description: Why installing security updates quickly closes known attack paths, and what to do when a device stops receiving patches.
lastChecked: 2026-12-19
---

## In short

Automatic software updates are one of the highest-return security habits you can have. Attackers keep going after known flaws for months or even years after a fix is available, so the people who wait are the ones they reach. Turn on automatic security updates for your operating system, browsers, and apps—and stop using devices that no longer receive security patches.

## Why it matters

Every piece of software contains bugs, and some bugs are security flaws. Patches are updates that fix them, which is why CISA advises installing updates as soon as possible and turning on automatic updates. It also warns that attackers may target vulnerabilities for months or even years after updates are available, so a device that misses updates stays exposed to flaws that are already known. Apple calls keeping software up to date one of the most important things you can do for your device's security.

For people facing higher risks, some updates also close flaws used by sophisticated [spyware](spyware.md); Apple describes such attacks as extremely rare and aimed at very few people.

## What to do

### 1. Turn on automatic updates everywhere

- **Phones (iOS & Android)**: On iPhone, go to Settings → General → Software Update → Automatic Updates and turn on **Automatically Install** (including **System Files**). On Android, check under Settings → System → Software updates; your Android version screen also shows the Android security update and Google Play system update you have.
- **Computers (Windows, macOS, Linux)**: Enable automatic security updates. When your computer asks to **restart** to finish an update, do not put it off for weeks.
- **Browsers and apps**: Let your apps update automatically. On iPhone, App Store apps update automatically by default (Settings → Apps → App Store → App Updates); on Android, turn on Play Store → your profile icon → Settings → Network preferences → Auto-update apps. Chrome normally updates in the background when you close and reopen it, so when it shows **Relaunch**, click it.
- **Desktop apps installed outside an app store update on their own terms**, so watch for their prompts. Tor Browser, for example, prompts you when a new version is ready; open its main menu (≡) and choose **Update available - restart now**. The Tor Project warns that an outdated Tor Browser puts you at risk of serious vulnerabilities and deanonymization. In Firefox on a computer, open the menu (≡), then the question mark (**Help**) and **About Firefox**: it checks for updates and installs them; click **Restart to Update**.

### 2. Update routers and IoT devices too

Home Wi-Fi routers, cameras and other connected gadgets need updates too. CISA advises checking your router manufacturer's website to make sure you run the latest firmware, notes that some routers can turn on automatic updates, and warns that most network devices come with a default administrator password you should change. Steps are in [Wi-Fi and routers](wifi-and-routers.md).

### 3. Check end-of-life (EOL) dates

Every phone and operating system stops getting security fixes eventually. Look yours up; as of December 2026:

- **iPhone**: the newest releases are iOS 27.3 (14 December 2026), for iPhone 11 and later. The newest update listed for iPhone XS, XS Max and XR was iOS 18.7.12 (9 November 2026). Apple's security releases page shows what each model got.
- **Android**: Google's December 2026 security bulletin lists fixes for Android 14, 15, 16 and 17; a security patch level of 2026-12-05 or later covers all of them. Your maker decides when your phone gets it, so check the date on your own phone.
- **Google Pixel**: Pixel 8 and later get 7 years of updates from their first sale in the US Google Store; Pixel 6a, 7, 7 Pro, 7a and Fold get 5 years. Pixel 6, 6 Pro, 5a and older no longer get updates.
- **Windows 10**: support ended on 14 October 2025. Microsoft's Extended Security Updates for home users (version 22H2) run until 12 October 2027. You enrol in Windows Update with a Microsoft account that is an administrator; it is free if you sync your PC settings, or costs 1,000 Rewards points or US$30 (or the local equivalent). It is a bridge: plan to move to a supported system.
- **Mac**: Apple released macOS Golden Gate 27.3 and updates for Tahoe (26) and Sequoia (15) on 14 December 2026.

- **Do not keep using an unsupported OS for banking, messaging, or sensitive work.** The UK NCSC says that once updates stop, new security problems may no longer be fixed, and advises avoiding devices that are no longer supported; CISA recommends retiring end-of-life products.
- **Installing a different system does not fully fix an abandoned phone**: Privacy Guides notes that firmware updates come from the manufacturer, and once a phone's chip reaches end of life its security issues remain unfixed. Plan to retire the device or reduce what you trust it with, and wipe it properly first (see [selling or repairing a device](selling-or-repairing-a-device.md)).

### 4. Only install updates from official channels

Never install "critical Flash/browser/VPN update" pop-ups that appear inside a webpage or chat message. CISA advises downloading updates only from trusted vendor websites and not trusting links or attachments in emails that claim to carry an update. CISA also advises not updating over networks you do not trust, such as airport, hotel or café Wi-Fi; wait for home or work, or, if you must, connect through a VPN to a network you trust. Always update through your operating system's **Settings** app, the official App Store / Play Store, or the browser's own **About / Update** menu.

## What this does not protect against

- **Brand-new zero-day attacks**: Updates fix known flaws; they cannot patch a vulnerability the vendor has not discovered or fixed yet. (That is why people at risk of highly targeted spyware can pair fast updates with Apple's Lockdown Mode, which limits some features to reduce what such spyware can exploit.)
- **Reckless clicks or stolen passwords**: An up-to-date phone will not stop you from typing your credentials into a [phishing](phishing.md) page or giving a scammer your money.
- **Privacy choices**: Updates fix security flaws; they are not a privacy review. After a big yearly OS upgrade, look over your privacy settings and any new features.

## If it already happened

If you fell far behind on updates or see a news alert about an actively exploited vulnerability in your phone or browser:

1. **Back up important personal files first** ([backups](backups.md)) if the update is a major OS upgrade.
2. **Apply all pending OS, browser, and app updates immediately** and restart the device completely.
3. **If you clicked a fake "update installer" file** from a webpage or chat message, treat it as [malicious software](malicious-apps-and-files.md): as EFF advises, turn off your Wi-Fi and stop using the computer, change your passwords from a device you believe is safe, and consider reinstalling the operating system, because removing malware does not guarantee the computer is safe.

## Sources

- [Cybersecurity and Infrastructure Security Agency (CISA) — Understanding Patches and Software Updates](https://www.cisa.gov/news-events/news/understanding-patches-and-software-updates) (checked 2026-12-19)
- [Cybersecurity and Infrastructure Security Agency (CISA) — Home Network Security](https://www.cisa.gov/news-events/news/home-network-security) (checked 2026-12-19)
- [UK National Cyber Security Centre — Protect your devices](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-devices) (checked 2026-12-19)
- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware?](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-19)
- [Apple Support — Apple security releases](https://support.apple.com/en-us/100100) (checked 2026-12-19)
- [Android Open Source Project — Android Security Bulletin, December 2026](https://source.android.com/docs/security/bulletin/2026/2026-12-01) (checked 2026-12-19)
- [Pixel Phone Help — Learn when you'll get software updates on Google Pixel phones](https://support.google.com/pixelphone/answer/4457705) (checked 2026-12-19)
- [Microsoft — Windows 10 Extended Security Updates](https://www.microsoft.com/en-us/windows/extended-security-updates) (checked 2026-12-19)
- [Microsoft Support — Windows 10 support has ended on October 14, 2025](https://support.microsoft.com/en-us/windows/windows-10-support-has-ended-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281) (checked 2026-12-19)
- [Apple Support — Update your iPhone or iPad](https://support.apple.com/en-us/118575) (checked 2026-12-19)
- [Apple Support — About Lockdown Mode](https://support.apple.com/en-us/105120) (checked 2026-12-19)
- [Android Help — Check & update your Android version](https://support.google.com/android/answer/7680439) (checked 2026-12-19)
- [Privacy Guides — Android Overview](https://www.privacyguides.org/en/os/android-overview/) (checked 2026-12-19)
- [Apple Support — How to manually update apps from the App Store](https://support.apple.com/en-us/102629) (checked 2026-12-19)
- [Google Play Help — How to update apps on Android](https://support.google.com/googleplay/answer/113412) (checked 2026-12-19)
- [Google Chrome Help — Update Google Chrome](https://support.google.com/chrome/answer/95414) (checked 2026-12-19)
- [Tor Project Support — How to keep Tor Browser up to date](https://support.torproject.org/updating/) (checked 2026-12-19)
- [University of Wisconsin–Madison — Web Browsers: Updating Your Browser to the Latest Version](https://kb.wisc.edu/helpdesk/44398) (checked 2026-12-20)
