---
title: Backups
description: How to back up important files using the 3-2-1 rule and encryption so ransomware, theft, or hardware failure cannot wipe out your records.
lastChecked: 2026-12-08
---

## In short

A drive can die tomorrow, a phone can be snatched, or ransomware can encrypt every connected folder. Follow the **3-2-1 rule**: keep **3 copies** of important data on **2 different types of storage**, with **1 copy kept offline or offsite**—and make sure your backups are **encrypted** and **periodically tested** so you know they actually restore.

## Why it matters

Many people think syncing photos or documents to a cloud drive is a backup. Sync is not a backup: if you delete a file by mistake—or if ransomware encrypts your laptop—the cloud folder faithfully syncs the deletion or encryption everywhere within seconds.

At the same time, unencrypted backups are a major privacy leak. A stolen USB drive or compromised cloud account holding years of unencrypted phone backups, tax PDFs, and chat exports can undo all the security on your primary device.

## What to do

### 1. Follow the 3-2-1 rule with an offline copy

- **3 copies**: Your original files plus two backups.
- **2 different media**: For example, your laptop/phone plus an external SSD/hard drive and an encrypted cloud backup.
- **1 offline / offsite copy**: Keep at least one backup drive unplugged in a safe physical location (or use immutable/versioned encrypted cloud storage) so ransomware or a house fire cannot destroy every copy at once.

### 2. Encrypt your backups

- **External drives**: Encrypt external backup drives using built-in OS tools (**FileVault / APFS Encrypted** on macOS, **BitLocker** on Windows, **LUKS** on Linux) or **VeraCrypt**, and store the passphrase in your [password manager](passwords.md).
- **Cloud backups**: Use end-to-end encrypted cloud storage (such as **Proton Drive** or **Tresorit**), or encrypt files on your own device with **Cryptomator** before uploading to standard cloud drives.
- **Phone backups**:
  - **iPhone**: Enable **Advanced Data Protection** in iCloud settings if you want end-to-end encryption for iCloud backups, or make **Encrypted local backups** to your computer.
  - **Android**: Use a screen lock PIN/password so Android's system backup uses device-locked encryption, and consider encrypted local copies of key photos and documents.
- **Messaging backups**: If you enable cloud backups for chat apps, use zero-knowledge encrypted backups protected by a key you control (see [end-to-end encryption](end-to-end-encryption.md)).

### 3. Test restoring—and decide what NOT to back up

- Twice a year, try restoring a couple of files from your backup to prove it works and that your recovery key actually unlocks it.
- If you face targeted surveillance or border searches, think carefully before storing sensitive archives in cloud accounts that could be subpoenaed, or carrying a full backup drive in your luggage (see [device searches and borders](device-searches-and-borders.md)).

## What this does not protect against

- **A permanently plugged-in backup drive**: If your external backup drive stays connected to your laptop all day, ransomware or a power surge can destroy both the laptop and the backup together.
- **Forgotten encryption passwords**: Encrypted backups cannot be recovered if you lose both the passphrase and the recovery key.
- **Breached privacy from old deleted files**: Keeping snapshots forever means files you thought you deleted for safety still sit inside old backups—prune sensitive drafts when you truly need them gone.

## If it already happened

If your files were hit by ransomware, accidental deletion, or drive failure:

1. **Do not plug your offline backup drive into an infected machine**: Clean or reinstall the computer first, or inspect from a separate clean system.
2. **Disconnect the affected device from the network** if ransomware is active, and do not pay ransom demands (paying gives no guarantee of working decryption keys and funds criminal gangs).
3. **Check cloud version history**: Many cloud drives keep previous versions for 30 days—you may be able to roll back encrypted or deleted files from a clean device.
4. **Restore your verified offline backup** onto clean storage and rotate passwords/keys that may have been exposed on the compromised machine.

## Sources

- [Cybersecurity and Infrastructure Security Agency (CISA) — Ransomware Guidance and Backups](https://www.cisa.gov/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Back up your data](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/back-up-your-important-data) (checked 2026-12-08)
- [Privacy Guides — Encryption and Cloud Storage](https://www.privacyguides.org/en/) (checked 2026-12-08)
- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
