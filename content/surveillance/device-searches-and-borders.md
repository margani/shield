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

### 3. Keep what you need in the cloud, not on the device

EFF and the Freedom of the Press Foundation advise uploading the information you want to keep to a cloud service before you travel, logging out of accounts you do not want border officials to reach, and, if you factory-reset a device for the trip, adding back only the information you need. The Center for Democracy & Technology notes that keeping needed data in the cloud lets you reach it after crossing without risking its seizure.

### 4. Know your local legal reality before you fly

Laws vary sharply by country:

- At the US border, according to EFF, you do not have to give an agent your passphrase, but refusing can have consequences: non-citizens may be refused entry, and citizens may have the device seized or be detained for several hours. (EFF notes that its US border guide dates from 2018 and parts may be out of date.)
- In the UK, Schedule 7 of the Terrorism Act 2000 requires anyone questioned under it at a port or border to give the examining officer any information in their possession that the officer requests, and wilfully failing to comply is a criminal offence (up to three months in prison, a fine, or both).
- Check current legal guidance for the specific country before you travel.

## What this does not protect against

- **Compelled or coerced unlocking**: Technical encryption cannot prevent authorities from demanding your passcode under threat of arrest, detention, or entry denial—the only defence against forced disclosure of a file is **not carrying that file across the border in the first place**.
- **What happens out of your sight**: EFF and the Freedom of the Press Foundation warn that officers are likely to take your device out of your line of sight, and that if they connect your unlocked device to other equipment they may have made a forensic copy of it.
- **Accounts you sign back into**: EFF says agents can get live or cached cloud content from the apps and browsers on your device, so logging out only helps while you stay logged out: an account you sign back into on the device becomes reachable again.

## If it already happened

If a border officer or checkpoint agent searched, unlocked, imaged, or temporarily took your phone or laptop:

1. **Assume everything stored on that device—and any account still logged in—was copied.**
2. **Work from a different device you trust**: EFF advises logging into a computer you believe is safe to change your passwords, not the device that may be compromised.
3. **Change the [passwords](passwords.md) of every account that device could reach**, as the Digital First Aid Kit advises, and turn on [two-step sign-in](two-step-sign-in.md). This matters wherever the search happened; at the US border in particular, the Center for Democracy & Technology warns that officers may record and keep any passwords they obtain, and CPJ says that if you handed login details to a border guard you should change them.
4. **Remove the device from your accounts**: the Digital First Aid Kit advises removing that device's authorization from all accounts. In Signal, unlink the searched device if it is a linked one, and, as EFF advises, any linked device you do not recognise; in WhatsApp, open Linked devices on your main phone (in Settings on an iPhone), tap the searched device and choose Log out, as WhatsApp's help explains; in Telegram, open Settings > Devices (or Privacy & Security > Active Sessions) and terminate the searched device's session and any you do not recognise, as Telegram's FAQ explains.
5. **Replace your backup codes**: Google, for example, says that creating a new set of backup codes makes the old set inactive, and that you can create a new set if you think your codes were stolen.
6. **Tell the people you work with**: the Digital First Aid Kit advises privately informing the key and high-risk contacts you work with.
7. **Stop trusting the device until it is checked**: the Digital First Aid Kit says you may want to treat the device as untrusted or compromised; for a computer it suggests reinstalling the operating system, and for a phone moving to a new device if it was compromised. If the device was taken out of your sight and you suspect tampering, write down what happened and have the device reviewed by someone qualified before you wipe it, as CPJ advises (for example your organisation's tech team, or **[Access Now's Digital Security Helpline](https://www.accessnow.org/help/)** if you work in civil society). EFF also suggests taking a computer you think is infected to a security expert.

## Sources

- [EFF Surveillance Self-Defense — Things to Consider When Crossing the U.S. Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 5](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/5) (checked 2026-12-08)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 18](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/18) (checked 2026-12-08)
- [Apple Support — How to recover deleted photos on your iPhone, iPad, Mac, or Apple Vision Pro](https://support.apple.com/en-us/124460) (checked 2026-12-08)
- [Google Photos Help — Delete photos & videos](https://support.google.com/photos/answer/6128858?hl=en) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
- [EFF and Freedom of the Press Foundation — A Journalist Security Checklist: Preparing Devices for Travel Through a US Border](https://www.eff.org/deeplinks/2025/06/journalist-security-checklist-preparing-devices-travel-through-us-border) (checked 2026-12-08)
- [Center for Democracy & Technology — Protecting Electronic Devices When Crossing U.S. Borders](https://cdt.org/insights/protecting-electronic-devices-when-crossing-u-s-borders/) (checked 2026-12-08)
- [Committee to Protect Journalists — Nothing to Declare: CPJ's advice for journalists crossing a U.S. border](https://cpj.org/reports/2018/10/nothing-to-declare-us-border-safety-journalist/) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-08)
- [CIRCL — Devices Lost? Stolen? Seized? (Digital First Aid Kit)](https://circl.lu/pub/dfak/DevicesSeized/) (checked 2026-12-08)
- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware? (Surveillance Self-Defense)](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-08)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-08)
- [WhatsApp Help Center — How to unlink a device](https://whatsapp.com/faq/en/web/28080003) (checked 2026-12-13)
- [Google Account Help — Sign in with backup codes](https://support.google.com/accounts/answer/1187538) (checked 2026-12-08)
