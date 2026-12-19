---
title: Screen lock and encryption
description: How passcodes, biometrics, and full-disk encryption protect your data when a device is lost, stolen, or inspected—and the crucial difference between powered-off and already-unlocked states.
lastChecked: 2026-12-19
---

## In short

A strong screen lock combined with **full-disk encryption** scrambles everything on your phone or laptop so nobody can read the storage chip directly. For a phone or laptop to stay truly locked against physical extraction tools or coerced unlocking, use a long alphanumeric passcode or strong PIN, enable disk encryption, and know when powering the device completely off matters.

## Why it matters

Without disk encryption, anyone who removes a laptop's drive—or boots it from a USB stick—can copy all your files in minutes without knowing your login password. Even with encryption enabled, a weak 4-digit PIN (`1234`, birth year) or leaving your laptop sleeping with keys still in memory makes bypassing the lock far easier.

Understanding **After First Unlock (AFU)** versus **Before First Unlock (BFU)** is also essential. On iPhone, much app data is "Protected Until First User Authentication": once you have unlocked after a restart, its key stays in memory even while the phone is locked. On Android, the main encrypted storage is only available after you have unlocked the device. So a phone that has just been **restarted or turned on**, and not yet unlocked, keeps more of your data locked than one you have unlocked since.

## What to do

### 1. Set a strong screen lock

- **Phones**: Replace a 4-digit PIN with at least a **6-digit random PIN** (the US FTC recommends at least six digits), or better yet a **custom alphanumeric passcode**, which Privacy Guides calls the most important step for a phone's physical security. Never use dates of birth or repeated digits.
- **Computers**: Use a strong passphrase for your login account and disable automatic login on boot.
- **Short auto-lock timers**: Set phones and computers to lock after a short time of inactivity, and require the password as soon as the screen sleeps.
- **Choose something you can remember under stress.** With full-disk encryption, a forgotten passcode or password can mean lost files, so keep a [backup](backups.md).

### 2. Verify full-disk encryption is active

- **iPhone / iPad**: Apple says setting a passcode automatically turns on encryption (Data Protection).
- **Android**: All devices that launched with Android 10 or later are required to use file-based encryption; set a screen lock so your data is tied to it. EFF warns that encrypting the phone will likely not encrypt a memory (SD) card, and that photos from ordinary digital cameras are usually not encrypted.
- **macOS**: Turn on **FileVault** in System Settings → Privacy & Security → FileVault. You choose between unlocking with your iCloud account or a recovery key; Privacy Guides advises a recovery key stored on a separate device rather than iCloud. If you lose both your password and the recovery key, Apple says your files are lost for good. Macs with Apple silicon or the T2 chip already encrypt data automatically; FileVault adds the requirement of your password to get at it.
- **Windows**: Turn on **BitLocker** (Windows Pro, Enterprise or Education) or **Device Encryption** (Settings → Privacy & security → Device encryption). When you sign in with a Microsoft account, the recovery key is attached to that account, so protect that account well. With a local account, Device Encryption is not turned on automatically, so check. Store any copy you keep in a safe place, not an unencrypted USB taped to the laptop.
- **Linux**: Use **LUKS**, the default full-disk encryption on Linux, and back up its header as Privacy Guides advises.

### 3. Understand biometrics vs. passcodes

Fingerprint and face unlock (Face ID / Touch ID / Windows Hello) are convenient in public because nobody can shoulder-surf your passcode over your shoulder. However:

- EFF warns that an officer could physically force you to unlock your device with your fingerprint or face, and that in the United States there is currently less legal protection against compelled face and fingerprint unlocking than against being forced to reveal a memorised passcode; that is US law, and the rules elsewhere differ (see [device searches and borders](device-searches-and-borders.md)).
- Learn the quick button shortcut on your phone to **temporarily disable biometrics and require the passcode** (on iPhone: hold the side button and either volume button until the power-off slider appears, then let go at once and tap Cancel—holding longer can start an Emergency SOS call; on Pixel: press Power and Volume up together and tap **Lockdown**, which lasts until you next unlock).
- On iPhone, you can also turn off biometric unlock in Settings → Face ID (or Touch ID) & Passcode; on a Pixel with Android 14 or later, Settings → Security & Privacy → Device Unlock → Face & Fingerprint Unlock. Do this before a protest or a border crossing if that fits your risk.
- **Restarting or turning off** the device means the passcode is needed again. Privacy Guides advises restarting frequently if your threat model includes forensic tools, and notes that iPhones restart by themselves if not unlocked for a while. A device switched off cannot be located, so think about which matters more to you.

> [!warning] If someone can demand your passcode
> A lock does not protect you from someone who can force or pressure you to open it: an abuser, a thief with a weapon, or officers at a checkpoint or border. Your safety comes first. Plan ahead what is on the device (see [device searches and borders](device-searches-and-borders.md) and [someone close to you](someone-close-to-you.md)).

## What this does not protect against

- **A device snatched while unlocked**: Full-disk encryption does nothing if a thief grabs the phone out of your hand while the screen is open (pair with [phone basics](phone-basics.md) anti-theft features).
- **Shoulder-surfing**: If someone watches you type your PIN in a café or train before stealing the phone, encryption will not stop them from unlocking it.
- **Remote access or [malware](malicious-apps-and-files.md) while running**: Encryption protects data **at rest** (when locked or powered off), not while you are actively signed in and running an infected program.
- **Cloud backups and recovery keys**: If your phone is encrypted but its cloud backup is not end-to-end encrypted (for example, iCloud Backup without Advanced Data Protection, where Apple holds the keys), or your BitLocker/FileVault recovery key sits in a weakly protected cloud account, attackers can go after the cloud copy instead (see [backups](backups.md)).
- **A device you hand over**: before selling, giving away or repairing it, follow [selling or repairing a device](selling-or-repairing-a-device.md).

## If it already happened

If a locked or encrypted device was lost, stolen, or briefly out of your control:

1. Follow [Lost or stolen device](lost-or-stolen-device.md) immediately—locate, lock, or wipe remotely, and revoke account sessions.
2. If you suspect someone watched you enter your PIN or copied a BitLocker/FileVault recovery key, change your device passcode and rotate recovery keys immediately (or re-encrypt if the drive key itself was exposed).
3. If an unencrypted laptop was stolen or accessed, assume every file, saved password, and browser cookie on the drive was copied—change every [password](passwords.md) and revoke all active sessions immediately.

## Sources

- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-19)
- [Electronic Frontier Foundation — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [Apple Support — Passcodes and passwords (Apple Platform Security)](https://support.apple.com/guide/security/passcodes-and-passwords-sec20230a10d/web) (checked 2026-12-19)
- [Apple Support — Data Protection classes (Apple Platform Security)](https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web) (checked 2026-12-19)
- [Apple Support — Protect data on your Mac with FileVault](https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac) (checked 2026-12-19)
- [Apple Support — iCloud data security overview](https://support.apple.com/en-us/102651) (checked 2026-12-19)
- [Android Open Source Project — File-based encryption](https://source.android.com/docs/security/features/encryption/file-based) (checked 2026-12-19)
- [Pixel Phone Help — Choose when your Pixel phone can stay unlocked](https://support.google.com/pixelphone/answer/6093922) (checked 2026-12-19)
- [Microsoft Support — Device Encryption in Windows](https://support.microsoft.com/en-us/windows/device-encryption-in-windows-cf7e2b6f-3e70-4882-9532-18633605b7df) (checked 2026-12-19)
- [Privacy Guides — iOS Overview](https://www.privacyguides.org/en/os/ios-overview/) (checked 2026-12-19)
- [Privacy Guides — Recommended Encryption Software: VeraCrypt, Cryptomator, and OpenPGP](https://www.privacyguides.org/en/encryption/) (checked 2026-12-19)
- [Apple Support — Use Emergency SOS on your iPhone](https://support.apple.com/guide/iphone/use-emergency-sos-iph3c99374c/ios) (checked 2026-12-19)
- [Federal Trade Commission — How To Protect Your Phone From Hackers](https://consumer.ftc.gov/articles/how-protect-your-phone-hackers) (checked 2026-12-19)
