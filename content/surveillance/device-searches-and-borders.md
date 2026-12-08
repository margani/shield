---
title: Device searches and borders
description: Practical preparation before crossing borders or checkpoints—backups, powered-off devices, minimal travel data, and understanding legal vs. technical limits.
lastChecked: 2026-12-08
---

## In short

International borders, airports, and police checkpoints often grant authorities broad power to search or seize phones and laptops. Prepare **before** you travel: evaluate your [threat model](threat-modelling.md), keep encrypted [backups](backups.md) safely at home, travel with only the data and accounts you actually need, use strong [screen locks and full-disk encryption](screen-lock-and-encryption.md), and **power devices completely off** before reaching inspection.

## Why it matters

Even if you have broken no law, border officers in many countries can inspect devices without a judicial warrant, copy entire phone contents with forensic extraction kiosks, or question travellers about political views, journalistic sources, or contacts in messaging apps. Leaving years of chats, client files, photos, and logged-in cloud drives on your everyday phone turns a routine bag check into an irreversible privacy breach—both for you and for everyone in your contact list.

## What to do

### 1. Decide what data actually needs to cross the border

- **Back up and remove sensitive files before leaving**: Keep full encrypted [backups](backups.md) at home (never carry your backup drive alongside your laptop through inspection!).
- **Travel light—without looking suspiciously empty**: Carrying a pristine, completely blank phone can sometimes attract *extra* scrutiny from border agents. For higher-risk travel, security trainers often recommend a realistic secondary travel device containing ordinary everyday apps and contacts, rather than either your full life archive or a completely empty phone.
- **Sign out of sensitive accounts and messaging apps** before travelling, remove logged-in browser profiles, and turn on shorter disappearing-message timers beforehand. Remember to clear "Recently Deleted" / Trash folders too, because deleted photos stay recoverable for 30 days.

### 2. Power off devices and disable biometrics before inspection

- **Power your phone and laptop completely off** (do not just lock the screen or close the laptop lid) before entering customs or checkpoints. A powered-off encrypted device is in **Before First Unlock (BFU)** state, which blocks most forensic tools until the passcode is entered (see [screen lock and encryption](screen-lock-and-encryption.md)).
- Use a strong **passcode** rather than face or fingerprint unlock when travelling, because authorities can physically press a finger or hold a phone to your face more easily than compelling a memorised passphrase—and in some legal systems biometrics receive weaker legal protection than passwords.

### 3. Avoid crossing borders with cloud data synced live

If you travel with a clean travel device, wait until you reach a safe destination and trusted network before restoring sensitive files from an encrypted cloud vault—never sync them down right before the border.

### 4. Know your local legal reality before you fly

Laws vary sharply by country:

- In many countries, non-citizens / visitors who refuse to unlock a device can be denied entry, while citizens may face device seizure for weeks or months even if admitted.
- In some jurisdictions (such as the UK under Schedule 7, or parts of Australia and elsewhere), refusing to hand over a password at a port of entry can itself be a criminal offence. Check local legal rights guides (such as EFF's border guidance for US travel) before you travel.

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

- [Electronic Frontier Foundation — Keeping Your Data Safe (and Border Searches)](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [Electronic Frontier Foundation — Attending Protests (Device Seizure Readiness)](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
