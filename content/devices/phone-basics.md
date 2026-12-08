---
title: Phone basics
description: Practical defaults that protect a smartphone from unwanted apps, snooping, and theft without slowing down daily use.
lastChecked: 2026-12-08
---

## In short

Your smartphone carries your accounts, location, photos, and two-step codes everywhere you go. Securing it starts with four basics: a strong [screen lock](screen-lock-and-encryption.md), automatic [updates](software-updates.md), installing apps only from official stores after checking permissions, and turning on built-in anti-theft and privacy settings.

## Why it matters

Unlike a desktop computer left at home, a phone is constantly connected to mobile towers, public Wi-Fi, and Bluetooth devices, and it can be snatched from your hand or searched while you travel. Because banking, email, and [two-step sign-in](two-step-sign-in.md) live on the same device, losing control of a phone often means losing control of your entire digital life.

## What to do

### 1. Lock down apps and permissions

- **Install apps only from official stores** (Apple App Store or Google Play Store—or trusted open-source stores like F-Droid on Android if you know how to verify developers). Avoid random APK files or sideloaded profiles sent in chat groups (see [malicious apps and files](malicious-apps-and-files.md)).
- **Audit app permissions**: A flashlight, calculator, or wallpaper app does not need access to your contacts, microphone, or precise location. Set location permission to **While Using the App** (and turn off **Precise Location** when a weather or transit app only needs your city).
- **Turn on Google Play Protect** on Android, and consider Android's **Advanced Protection** or iOS **Lockdown Mode** if you face targeted threats (see [spyware](spyware.md)).

### 2. Reduce lock-screen exposure

Even when locked, phones often display sensitive information on the lock screen:

- **Hide notification previews on the lock screen** (show only when unlocked) so nobody glancing at your phone can read [two-step sign-in](two-step-sign-in.md) codes or private messages.
- **Disable lock-screen access to Control Center / Quick Settings** on iOS (and sensitive toggles on Android) so a thief cannot turn on Airplane Mode immediately to block tracking.

### 3. Enable theft protections and find-device features

- **iPhone**: Turn on **Find My iPhone** and **Stolen Device Protection** (which requires Face ID/Touch ID without passcode fallback and adds a security delay before changing key Apple Account settings away from familiar places).
- **Android**: Turn on **Find My Device** and **Theft Detection Lock** (which locks the screen automatically if sensors detect someone snatching the phone and running away).
- **SIM PIN**: Set a SIM card PIN so a thief cannot move your SIM into another phone to intercept SMS codes or make calls on your line.

### 4. Tidy up wireless and tracking defaults

- Turn off **Bluetooth** and **Wi-Fi auto-join** for unknown networks when not needed, and keep "personalised ads" / advertising IDs disabled or reset.
- Use a privacy-respecting browser and consider a hardened mobile setup if your [threat model](threat-modelling.md) calls for it (for instance, GrapheneOS on Pixel phones).

## What this does not protect against

- **A phone unlocked in front of someone**: Shoulder-surfing your PIN before snatching the phone defeats the lock screen unless features like Stolen Device Protection limit sensitive changes.
- **Zero-click [spyware](spyware.md) or old unpatched phones**: If your phone manufacturer stopped delivering security updates years ago, settings alone cannot patch kernel or browser vulnerabilities.
- **Carrier-level tracking**: Turning off GPS or Wi-Fi does not hide which cell towers your SIM card connects to (see [trackers and location](trackers-and-location.md)).

## If it already happened

If you suspect your phone is misbehaving, over-sharing data, or physically missing:

1. If it is missing or stolen, act immediately using [Lost or stolen device](lost-or-stolen-device.md).
2. If you see unfamiliar apps, sudden battery drain, or unexpected permission prompts, uninstall unknown apps, check **Device Admin / Accessibility / VPN / Configuration Profile** settings for anything you did not add, and review active account sessions.
3. If you still suspect tampering or a malicious app, back up critical personal files (not system apps), wipe the device to factory settings, and install fresh software from official stores.

## Sources

- [Apple Support — Stolen Device Protection for iPhone](https://support.apple.com/) (checked 2026-12-08)
- [Google Support — Theft protection and Android security](https://support.google.com/) (checked 2026-12-08)
- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [Privacy Guides — Recommended tools and guides](https://www.privacyguides.org/en/) (checked 2026-12-08)
