---
title: Device searches and borders
description: Practical preparation before crossing borders or checkpoints—backups, powered-off devices, minimal travel data, and understanding legal vs. technical limits.
lastChecked: 2026-12-08
---

## In short

International borders, airports, and police checkpoints often grant authorities broad power to search or seize phones and laptops. Prepare **before** you travel: evaluate your [threat model](threat-modelling.md), keep encrypted [backups](backups.md) safely at home, travel with only the data and accounts you actually need, use strong [screen locks and full-disk encryption](screen-lock-and-encryption.md), and **power devices completely off** before reaching inspection.

## Why it matters

Even if you have broken no law, border officers in some countries—the United States among them—can search travellers' devices without a warrant, and once a device is in other hands its data can be copied quickly. Locking a phone with a PIN or biometrics may not protect it if the device itself is seized. Leaving years of chats, client files, photos, and logged-in cloud drives on your everyday phone turns a routine bag check into an irreversible privacy breach—both for you and for everyone in your contact list.

## What to do

### 1. Decide what data actually needs to cross the border

- **Back up and remove sensitive files before leaving**: Keep full encrypted [backups](backups.md) at home or online—do not carry your backup drive alongside your laptop. Dragging files to the trash does not delete them completely; delete them securely.
- **Travel light**: Consider a "clean" laptop, or leaving your everyday phone at home and travelling with a temporary phone. Be aware that unusual precautions may themselves make border agents suspicious, so weigh this against your own risk (your immigration status, travel history, and how sensitive your data is).
- **Sign out of sensitive accounts and messaging apps** before travelling: agents can reach live or cached cloud content through the apps and browsers on your device. Log out, remove saved logins, or uninstall sensitive apps, and turn on shorter disappearing-message timers beforehand. Empty the Photos **Recently Deleted** album (iPhone) or the Google Photos **Trash** too: deleted photos stay there for 30 days before they are permanently deleted.

### 2. Power off devices and disable biometrics before inspection

- **Power your phone and laptop completely off** (do not just lock the screen or close the laptop lid) before entering customs or checkpoints. EFF recommends this to block high-tech attacks: after a restart, the encrypted data stays locked until the passcode is entered (see [screen lock and encryption](screen-lock-and-encryption.md)). On iPhone, Lockdown Mode also stops the phone connecting to accessories or computers while it is locked.
- Turn off face or fingerprint unlock and use a strong **passcode** when travelling, because EFF says biometric locks are weaker than passwords—and in the US there is currently less legal protection against compelled face or fingerprint unlocking than against compelled password disclosure. On iPhone: Settings > Face (or Touch) ID & Passcode, then turn **iPhone Unlock** off.

### 3. Avoid crossing borders with cloud data synced live

If you travel with a clean travel device, wait until you reach a safe destination and trusted network before restoring sensitive files from an encrypted cloud vault—never sync them down right before the border.

### 4. Know your local legal reality before you fly

Laws vary sharply by country:

- At the US border, according to EFF, you do not have to give an agent your passphrase, but refusing can have consequences: non-citizens may be refused entry, and citizens may have the device seized or be detained for several hours. (EFF notes that its US border guide dates from 2018 and parts may be out of date.)
- In the UK, Schedule 7 of the Terrorism Act 2000 requires anyone questioned under it at a port or border to give the examining officer any information in their possession that the officer requests, and wilfully failing to comply is a criminal offence (up to three months in prison, a fine, or both).
- Check current legal guidance for the specific country before you travel.

## What this does not protect against

- **Compelled or coerced unlocking**: Technical encryption cannot prevent authorities from demanding your passcode under threat of arrest, detention, or entry denial—the only defence against forced disclosure of a file is **not carrying that file across the border in the first place**.
- **After-the-fact tampering**: Once border officers take a device out of your sight (even briefly), treat that hardware as potentially copied or modified—especially for high-risk targets.
- **Cloud accounts opened in front of agents**: Logging out locally stops casual scrolling on the phone, but if you are pressured to sign back into iCloud, Google, or Telegram at the desk, cloud-stored archives become visible again.

## If it already happened

If a border officer or checkpoint agent searched, unlocked, imaged, or temporarily took your phone or laptop:

1. **Assume everything stored on that device—and any account still logged in—was copied.**
2. **Do not keep using the same passwords or sessions**: From a separate, clean device after you leave, rotate [passwords](passwords.md), revoke active sessions, check Linked Devices in all messengers, and rotate recovery keys.
3. **Warn contacts and [group chats](group-chats.md)** whose messages, photos, or names were on the inspected device so they can protect themselves too.
4. **If the device was taken out of your sight** and your [threat model](threat-modelling.md) is high (activist, journalist, researcher), stop trusting that hardware for sensitive work, consult **[Access Now's Digital Security Helpline](https://www.accessnow.org/help/)** before wiping if forensic review is needed, or retire/replace the device.

## Sources

- [EFF Surveillance Self-Defense — Things to Consider When Crossing the U.S. Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 5](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/5) (checked 2026-12-08)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 18](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/18) (checked 2026-12-08)
- [Apple Support — How to recover deleted photos on your iPhone, iPad, Mac, or Apple Vision Pro](https://support.apple.com/en-us/124460) (checked 2026-12-08)
- [Google Photos Help — Delete photos & videos](https://support.google.com/photos/answer/6128858?hl=en) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
