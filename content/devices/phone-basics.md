---
title: Phone basics
description: Practical defaults that protect a smartphone from unwanted apps, snooping, and theft without slowing down daily use.
lastChecked: 2026-12-19
---

## In short

Your smartphone carries your accounts, location, photos, and two-step codes everywhere you go. Securing it starts with four basics: a strong [screen lock](screen-lock-and-encryption.md), automatic [updates](software-updates.md), installing apps only from official stores after checking permissions, and turning on built-in anti-theft and privacy settings.

## Why it matters

Unlike a desktop computer left at home, a phone is constantly connected to mobile towers, public Wi-Fi, and Bluetooth devices, and it can be snatched from your hand or searched while you travel. Because banking, email, and [two-step sign-in](two-step-sign-in.md) live on the same device, losing control of a phone often means losing control of your entire digital life.

## What to do

### 1. Lock down apps and permissions

First, keep the phone [updated](software-updates.md): a phone that misses security fixes stays open to flaws that are already known.

- **Install apps only from official stores** (Apple App Store or Google Play Store). Privacy Guides recommends F-Droid on Android only for apps you cannot get another way, because its apps can lag behind on updates and are signed with F-Droid's own keys. Avoid random APK files or sideloaded profiles sent in chat groups (see [malicious apps and files](malicious-apps-and-files.md)).
- **Audit app permissions**: A flashlight, calculator, or wallpaper app does not need access to your contacts, microphone, or precise location. Give location only **while using the app** (Android also lets you share an approximate rather than precise location since Android 12).
- **Keep Google Play Protect on** on Android (it is on by default and also checks apps from other sources). Android's **Advanced Protection** turns on a group of stronger protections, such as blocking installs from unknown sources, with one switch. If you could be targeted by advanced spyware, consider iPhone **Lockdown Mode**, which Apple describes as an extreme protection for very few people that makes some apps and features work differently (see [spyware](spyware.md)).

### 2. Reduce lock-screen exposure

Even when locked, phones often display sensitive information on the lock screen:

- **Hide notification previews on the lock screen** so nobody glancing at your phone can read [two-step sign-in](two-step-sign-in.md) codes or private messages. On iPhone: Settings → Notifications → Show Previews → **When Unlocked** or **Never**. On Android: Settings → Notifications → **Notifications on lock screen**, then turn off **Show sensitive content**. Names differ between phone makers.
- **Turn off lock-screen access to features you do not need** on iPhone (Settings → Face ID & Passcode → **Allow Access When Locked**, which covers things like Control Center and widgets). Apple notes the trade-off: it stops someone holding your iPhone from seeing personal information, but you also lose quick access yourself.

### 3. Enable theft protections and find-device features

- **iPhone**: Turn on **Find My** and **Stolen Device Protection**. Away from familiar places such as home or work, it requires Face ID or Touch ID with no passcode fallback for some actions (such as using saved passwords), and adds a one-hour security delay before some changes, such as your Apple Account password.
- **Android**: Turn on **Find Hub** (formerly Find My Device) and **Theft Detection Lock**, which locks the screen if the phone detects someone grabbing it and running. Some theft protections need Android 10 or later, some Android 15 or later. They are not available on Android Go phones, tablets or watches. [Lost or stolen device](lost-or-stolen-device.md) lists the others and how to use them.
- **SIM PIN**: Set a SIM card PIN so a thief cannot use your SIM in another phone for calls, data or your number. Apple says not to guess your carrier's default SIM PIN: look it up on your carrier's support page or in your plan's documents, or ask your carrier.

> [!warning] If someone close to you controls your phone
> Find My, Find Hub and shared family groups also show where a phone is to whoever can sign in to the account or is in the group. Before you change settings, stop sharing or remove a device, read [someone close to you](someone-close-to-you.md): a sudden change can be noticed.

### 4. Tidy up wireless and tracking defaults

- Turn off **Wi-Fi and Bluetooth** when you do not need them: EFF notes this prevents tracking by devices that watch for your phone's wireless identifiers nearby. On Android, delete the advertising ID where the option exists (otherwise opt out of personalised ads and reset it).
- At home, secure your router too (see [Wi-Fi and routers](wifi-and-routers.md)). Before you sell, give away or repair a phone, follow [selling or repairing a device](selling-or-repairing-a-device.md); Apple says to turn Stolen Device Protection off first.
- If your [threat model](threat-modelling.md) calls for it, consider a hardened system: Privacy Guides recommends GrapheneOS if you have a Google Pixel, the only phones that currently meet its hardware requirements.

## What this does not protect against

- **A phone unlocked in front of someone**: Shoulder-surfing your PIN before snatching the phone defeats the lock screen unless features like Stolen Device Protection limit sensitive changes.
- **[Spyware](spyware.md) that exploits security flaws, or old unpatched phones**: If your phone's maker has stopped providing security updates, settings alone cannot fix the flaws that remain.
- **Carrier-level tracking**: While the phone is on and connected, the mobile network can work out its location; EFF says there is no way to hide from this as long as the phone is on and sending signals to the operator's network, and that a government can force the operator to hand over this location data (see [trackers and location](trackers-and-location.md)).

## If it already happened

If you suspect your phone is misbehaving, over-sharing data, or physically missing:

1. If it is missing or stolen, act immediately using [Lost or stolen device](lost-or-stolen-device.md).
2. Before removing anything, if you suspect a partner, family member or the authorities installed monitoring software, read [someone close to you](someone-close-to-you.md) or [spyware](spyware.md) first: removing it can alert them and destroy evidence.
3. If you see unfamiliar apps or unexpected permission prompts, uninstall apps you do not recognise, review which apps hold which permissions, and review active account sessions.
4. If you still suspect tampering or a malicious app, back up critical personal files (not system apps), wipe the device to factory settings, and install fresh software from official stores.

## Sources

- [Apple Support — About Stolen Device Protection for iPhone](https://support.apple.com/en-us/120340) (checked 2026-12-19)
- [Apple Support — About Lockdown Mode](https://support.apple.com/en-us/105120) (checked 2026-12-19)
- [Apple Support — Use a SIM PIN for your iPhone or iPad](https://support.apple.com/en-us/118228) (checked 2026-12-19)
- [Apple Support — Change notification settings on iPhone](https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios) (checked 2026-12-19)
- [Apple Support — Turn on Lock Screen features on iPhone](https://support.apple.com/guide/iphone/turn-on-lock-screen-features-iph9a2a69136/ios) (checked 2026-12-19)
- [Android Help — Protect your personal data against theft](https://support.google.com/android/answer/15146908) (checked 2026-12-19)
- [Android Help — Control notifications on Android](https://support.google.com/android/answer/9079661) (checked 2026-12-19)
- [Android Help — Change app permissions on your Android phone](https://support.google.com/android/answer/6270602) (checked 2026-12-19)
- [Android Help — Improve device security with Advanced Protection for Android](https://support.google.com/android/answer/16339980) (checked 2026-12-19)
- [Google Play Help — Use Google Play Protect to help keep your apps safe & your data private](https://support.google.com/googleplay/answer/2812853) (checked 2026-12-19)
- [Privacy Guides — Android Overview](https://www.privacyguides.org/en/os/android-overview/) (checked 2026-12-19)
- [Privacy Guides — Obtaining Applications](https://www.privacyguides.org/en/android/obtaining-apps/) (checked 2026-12-19)
- [Privacy Guides — The Best Android Operating Systems](https://www.privacyguides.org/en/android/distributions/) (checked 2026-12-19)
- [Electronic Frontier Foundation — The Problem with Mobile Phones](https://ssd.eff.org/module/problem-mobile-phones) (checked 2026-12-19)
