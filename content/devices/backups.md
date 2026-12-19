---
title: Backups
description: How to back up important files using the 3-2-1 rule and encryption so ransomware, theft, or hardware failure cannot wipe out your records.
lastChecked: 2026-12-19
---

## In short

A drive can die tomorrow, a phone can be snatched, or ransomware can encrypt every connected folder. Follow the **3-2-1 rule**: keep **3 copies** of important data on **2 different types of storage**, with **1 copy kept offline or offsite**—and make sure your backups are **encrypted** and **periodically tested** so you know they actually restore.

## Why it matters

Many people think syncing photos or documents to a cloud drive is a backup. The UK NCSC advises not to rely on cloud syncing alone: syncing keeps files the same across devices, so a file you delete or change by mistake may be deleted or changed everywhere, while a backup is a separate copy you can restore. CISA also warns that ransomware tries to delete or encrypt backups it can reach.

At the same time, unencrypted backups are a major privacy leak. A stolen USB drive or compromised cloud account holding years of unencrypted phone backups, tax PDFs, and chat exports can undo all the security on your primary device.

## What to do

### 1. Follow the 3-2-1 rule with an offline copy

- **3 copies**: Your original files plus two backups.
- **2 different media**: For example, your laptop/phone plus an external SSD/hard drive and an encrypted cloud backup.
- **1 offline / offsite copy**: Keep at least one backup drive unplugged in a safe physical location, away from your device, so ransomware or a house fire cannot destroy every copy at once. CISA mentions immutable cloud storage as another option but advises caution with it.

- **Decide what matters**: photos, contacts, documents and the recovery codes for your accounts. The NCSC advises backing up anything you could not easily replace, and turning on automatic backups where they are available.
- **Know what your phone backs up**: on Android, check Settings → Google services (or Google) → All services → Backup. Not every app backs up everything.

### 2. Encrypt your backups

- **External drives**: Encrypt external backup drives, for example with **VeraCrypt**, which Privacy Guides recommends for encrypting files and drives, and store the passphrase in your [password manager](passwords.md). EFF notes that encryption is only as good as your password.
- **Cloud backups**: Use end-to-end encrypted cloud storage (Privacy Guides recommends **Proton Drive**, **Tresorit** and **Peergos**), or encrypt files on your own device with **Cryptomator** before uploading to a standard cloud drive. Limit: Privacy Guides notes Cryptomator cannot hide metadata such as timestamps and the number and size of your files.
- **Phone backups**:
  - **iPhone**: Under standard protection Apple holds the keys to iCloud Backup. **Advanced Data Protection** makes iCloud Backup end-to-end encrypted, but you must set up a recovery contact or recovery key, and Apple cannot help you recover the data. For backups to your computer, turn on **Encrypt local backup** in Finder, the Apple Devices app or iTunes; it is not on by default.
  - **Android**: Google encrypts backups in transit and says some of your backed-up data is end-to-end encrypted with your screen lock PIN, pattern or password, so set one. Google Photos and carrier MMS media are not covered by that encryption.
- **Messaging backups**: If you enable cloud backups for chat apps, check whether the app says those backups are end-to-end encrypted with a key you control (see [end-to-end encryption](end-to-end-encryption.md)).

### 3. Test restoring—and decide what NOT to back up

- Regularly try restoring a couple of files from your backup to prove it works and that your recovery key actually unlocks it; both CISA and the NCSC say to test that backups restore.
- If you face targeted surveillance or border searches, think carefully before storing sensitive archives in a cloud backup that is not end-to-end encrypted (the provider holds the keys), or carrying a full backup drive in your luggage (see [device searches and borders](device-searches-and-borders.md)).
- If someone close to you knows your cloud password or shares your account, they may be able to read your backups. Read [someone close to you](someone-close-to-you.md) before changing anything.
- Before you sell, give away or repair a device, back it up and then follow [selling or repairing a device](selling-or-repairing-a-device.md).

## What this does not protect against

- **A permanently plugged-in backup drive**: If your external backup drive stays connected to your laptop all day, ransomware can reach the backup as well as the laptop.
- **A cloud account that is taken over**: protect it with a strong password and [two-step sign-in](two-step-sign-in.md), and keep your [recovery](account-recovery.md) options current. A backup service can also be blocked, filtered or unavailable where you live, so keep a local copy too.
- **Forgotten encryption passwords**: Encrypted backups cannot be recovered if you lose both the passphrase and the recovery key. Apple, for example, says a forgotten local backup password means you cannot use your earlier encrypted backups.
- **Breached privacy from old deleted files**: Keeping snapshots forever means files you thought you deleted for safety still sit inside old backups—prune sensitive drafts when you truly need them gone.

## If it already happened

If your files were hit by ransomware, accidental deletion, or drive failure:

1. **Do not plug your offline backup drive into an infected machine**: The NCSC advises wiping and reinstalling the computer first, and restoring only from a backup you are confident is clean.
2. **Disconnect the affected device from the network** if ransomware is active. The NCSC notes that paying a ransom gives no guarantee you will get your data or computer back, your computer will still be infected, you will be paying criminals and you are more likely to be targeted again.
3. **Check cloud version history**: If your cloud service keeps earlier versions of files, you may be able to roll back encrypted or deleted files from a clean device.
4. **Restore your verified offline backup** onto clean storage and rotate passwords/keys that may have been exposed on the compromised machine.

## Sources

- [Cybersecurity and Infrastructure Security Agency (CISA) — Back Up Business Data](https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data) (checked 2026-12-19)
- [Cybersecurity and Infrastructure Security Agency (CISA) — #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide) (checked 2026-12-19)
- [UK National Cyber Security Centre — Protect your data](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-data) (checked 2026-12-19)
- [UK National Cyber Security Centre — Ransomware attack](https://www.ncsc.gov.uk/section/respond-recover/sole-ransomware-attack) (checked 2026-12-19)
- [Apple Support — iCloud data security overview](https://support.apple.com/en-us/102651) (checked 2026-12-19)
- [Apple Support — About encrypted backups on your iPhone, iPad, or iPod touch](https://support.apple.com/en-us/108353) (checked 2026-12-19)
- [Android Help — Back up or restore data on your Android device](https://support.google.com/android/answer/2819582) (checked 2026-12-19)
- [Privacy Guides — The Best Private and Secure Cloud Storage Providers](https://www.privacyguides.org/en/cloud/) (checked 2026-12-19)
- [Privacy Guides — Recommended Encryption Software: VeraCrypt, Cryptomator, and OpenPGP](https://www.privacyguides.org/en/encryption/) (checked 2026-12-19)
- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-19)
