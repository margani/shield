---
title: Screen lock and encryption
description: How passcodes, biometrics, and full-disk encryption protect your data when a device is lost, stolen, or inspected—and the crucial difference between powered-off and already-unlocked states.
lastChecked: 2026-12-08
---

## In short

A strong screen lock combined with **full-disk encryption** scrambles everything on your phone or laptop so nobody can read the storage chip directly. For a phone or laptop to stay truly locked against physical extraction tools or coerced unlocking, use a long alphanumeric passcode or strong PIN, enable disk encryption, and know when powering the device completely off matters.

## Why it matters

Without disk encryption, anyone who removes a laptop's drive—or boots it from a USB stick—can copy all your files in minutes without knowing your login password. Even with encryption enabled, a weak 4-digit PIN (`1234`, birth year) or leaving your laptop sleeping with keys still in memory makes bypassing the lock far easier.

Understanding **After First Unlock (AFU)** versus **Before First Unlock (BFU)** is also essential: after you enter your passcode once following a power-on, some encryption keys remain in memory to keep apps and notifications working. When a device is **powered completely off** (BFU), all user data keys are evicted from memory until you enter your passcode again.

## What to do

### 1. Set a strong screen lock

- **Phones**: Replace a 4-digit PIN with at least a **6-to-8+ digit random PIN**, or better yet an **alphanumeric passcode** (6–12+ characters). Never use dates of birth, repeated digits, or swipe patterns that leave smudges on the glass.
- **Computers**: Use a strong passphrase for your login account and disable automatic login on boot.
- **Short auto-lock timers**: Set phones to lock after **30 seconds to 1 minute**, and computers after **2 to 5 minutes** of inactivity. Require the password immediately upon sleep or screen saver.

### 2. Verify full-disk encryption is active

- **iPhone / iPad**: Encryption (Data Protection) turns on automatically as soon as you set a passcode.
- **Android**: Modern Android versions enable File-Based Encryption by default when a screen lock is set. Confirm under **Settings → Security** that encryption is active.
- **macOS**: Turn on **FileVault** in System Settings → Privacy & Security, and store the recovery key safely offline (or manage carefully if tied to iCloud).
- **Windows**: Turn on **BitLocker** (or Device Encryption in Settings → Privacy & security → Device encryption) and store the BitLocker recovery key in a safe place—not an unencrypted USB taped to the laptop.
- **Linux**: Enable **LUKS** full-disk encryption during installation.

### 3. Understand biometrics vs. passcodes

Fingerprint and face unlock (Face ID / Touch ID / Windows Hello) are convenient in public because nobody can shoulder-surf your passcode over your shoulder. However:

- Anyone can hold a sleeping or restrained person's finger or face to the phone, and in several jurisdictions courts treat biometrics differently from memorised passcodes during police or border stops (see [device searches and borders](device-searches-and-borders.md)).
- Learn the quick button shortcut on your phone to **temporarily disable biometrics and require the passcode** (on iPhone: hold power + volume until the power-off screen appears or press power 5 times depending on Emergency SOS settings; on Android: **Lockdown** option in the power menu).
- Turning the device **completely off** forces BFU state, which offers the strongest protection against physical forensic extraction tools.

## What this does not protect against

- **A device snatched while unlocked**: Full-disk encryption does nothing if a thief grabs the phone out of your hand while the screen is open (pair with [phone basics](phone-basics.md) anti-theft features).
- **Shoulder-surfing**: If someone watches you type your PIN in a café or train before stealing the phone, encryption will not stop them from unlocking it.
- **Remote access or [malware](malicious-apps-and-files.md) while running**: Encryption protects data **at rest** (when locked or powered off), not while you are actively signed in and running an infected program.
- **Unencrypted cloud backups**: If you turn on encryption on your phone, but send unencrypted backups or store your BitLocker/FileVault recovery key in a weak cloud account, attackers can go after the cloud copy instead (see [backups](backups.md)).

## If it already happened

If a locked or encrypted device was lost, stolen, or briefly out of your control:

1. Follow [Lost or stolen device](lost-or-stolen-device.md) immediately—locate, lock, or wipe remotely, and revoke account sessions.
2. If you suspect someone watched you enter your PIN or copied a BitLocker/FileVault recovery key, change your device passcode and rotate recovery keys immediately (or re-encrypt if the drive key itself was exposed).
3. If an unencrypted laptop was stolen or accessed, assume every file, saved password, and browser cookie on the drive was copied—change every [password](passwords.md) and revoke all active sessions immediately.

## Sources

- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [Apple Support — Apple Platform Security and FileVault](https://support.apple.com/) (checked 2026-12-08)
- [Privacy Guides — Encryption and device security](https://www.privacyguides.org/en/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Securing your devices](https://www.ncsc.gov.uk/) (checked 2026-12-08)
