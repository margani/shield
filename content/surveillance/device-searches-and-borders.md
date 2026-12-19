---
title: Device searches and borders
description: How to prepare before borders or checkpoints, what to do if your device is searched or seized, and the legal and technical limits.
lastChecked: 2026-12-19
---

## In short

Officials at borders, airports and checkpoints often have broad power to search or keep phones and laptops. Prepare **before** you travel: think about your [threat model](threat-modelling.md), leave encrypted [backups](backups.md) at home, carry only the data and accounts you need, use a strong [screen lock and full-disk encryption](screen-lock-and-encryption.md), and **power devices completely off** before inspection.

## Why it matters

In some countries, the United States among them, border officers can search travellers' devices without a warrant. US Customs and Border Protection (CBP) says this applies to everyone arriving or departing, citizens included. A device may be kept or copied. Years of chats, work files, photos and signed-in accounts can expose you and everyone in your contacts.

## What to do

### 1. Decide what needs to cross the border

1. Back up, then remove sensitive files. Keep an encrypted [backup](backups.md) at home or online, not in the same bag. Moving files to the trash does not delete them; delete them securely.
2. Travel light. Consider a clean laptop or a temporary phone. If you factory-reset a device for the trip, add back only what you need. But EFF warns that unusual precautions may make agents suspicious, and CPJ says the same of nearly empty or freshly wiped devices. Weigh this against your risk (immigration status, travel history, how sensitive your data is).
3. Sign out of sensitive accounts, remove saved logins or uninstall sensitive apps. Leave sensitive group chats and turn on disappearing messages beforehand.
4. Empty **Recently Deleted** in iPhone Photos and the **Trash** in Google Photos: deleted photos stay there for 30 days.

### 2. Keep data in the cloud, not on the device

Upload what you need to a cloud service, then sign out. CBP says officers may not access data stored only remotely and must disconnect the device from networks (for example airplane mode) before searching it. Anything saved or cached on the device is still visible, and other countries may have no such rule.

### 3. Lock it down before inspection

1. Set a long passcode (not 4 or 6 digits, if you can).
2. Turn off face and fingerprint unlock. iPhone: Settings > Face (or Touch) ID & Passcode > turn **iPhone Unlock** off. Pixel with Android 14 or later: Settings > Security & Privacy > Device Unlock > Face & Fingerprint Unlock > turn **Unlock your phone** off. Other phones differ. EFF says biometrics are weaker than a passcode, with less legal protection in the US.
3. **Power the phone and laptop fully off** before the checkpoint (do not just lock the screen or close the lid). After a restart, encrypted data stays locked until the passcode is entered. iPhone Lockdown Mode also requires the phone to be unlocked before it connects to accessories or computers.

None of this stops an official from asking you to unlock the device.

### 4. Know the law where you are going

Laws differ sharply. Check current advice for that country.

- **US:** CBP says travellers must present devices in a condition that allows examination, and a locked device may be excluded or detained. A US citizen will not be refused entry for this; for other visitors, refusing may count against them when CBP decides whether to admit them. A manual ("basic") search has no suspicion requirement on CBP's page; copying or analysing with equipment ("advanced") needs reasonable suspicion or a national security concern, plus a senior manager's approval. CBP says devices of about 0.017% of arriving international travellers were searched in fiscal 2026.
- According to EFF, you do not have to give an agent your passphrase at the US border, but refusing has consequences: noncitizens may be refused entry, and citizens may have the device seized or be detained for several hours. EFF's border guide dates from 2018 and parts may be out of date.
- **UK:** under Schedule 7 of the Terrorism Act 2000, a person questioned at a port or border must give the officer any information they have that the officer requests. Wilfully failing to comply is an offence (up to three months in prison, a fine, or both).

### 5. At the inspection

- Be polite. Do not lie and do not physically interfere.
- If you decide to unlock, type the passcode yourself rather than saying it aloud, and ask to stay present.
- If the device is kept, ask for a written receipt (in the US, Form 6051D).
- Tell a trusted person your plans beforehand, and carry key contacts and a lawyer's number on paper.
- Journalists: decide in advance how you will protect sources.

## What this does not protect against

- **Forced or pressured unlocking:** encryption cannot stop threats of arrest, detention or refused entry. The surest protection for a file is **not carrying it**.
- **What happens out of sight:** your device may be taken away. If an unlocked device was connected to equipment, assume it may have been copied.
- **Accounts you sign back into:** they become reachable from the device again.
- **Cloud providers and your contacts:** the steps above only limit what is on your device.

## If it already happened

> [!warning] If officials still have your device
> Speak to a lawyer before you remotely wipe it, or change passwords or remove sessions to cut off their access. EFF warns that in the US this may expose you to charges of obstructing justice or destroying evidence. A lawyer can also ask for the device back. If police detain and question you in the US, you have a right to a lawyer and to stay silent, but EFF says you should say so out loud.

Write down what happened: time, place, officers, what they asked, what they took. Then, once it is safe and lawful to act:

1. **Assume everything on the device, and every signed-in account, may have been copied.**
2. **Use a different device you trust** to change [passwords](passwords.md) of every account the device could reach, including any you reused. Turn on [two-step sign-in](two-step-sign-in.md). CBP says it deletes passcodes once they are no longer needed for the search, but CDT warned in 2025 that CBP may record and keep passwords it obtains: change them anyway.
3. **Remove the device from your accounts.** Signal: open **Linked Devices** (your profile picture > Linked Devices on Android, or > Settings > Linked Devices on iPhone) and unlink the searched device and any you do not recognise. WhatsApp: on your main phone open **Linked devices**, tap the device and choose **Log out**. Telegram: Settings > Devices (or Privacy & Security > Active Sessions) and end that session and unknown ones.
4. **Replace backup codes** if they may have been seen. Google says a new set makes the old one stop working.
5. **Privately tell the people you work with**, high-risk contacts first.
6. **Do not trust a returned device until it is checked**, especially if it was out of sight. For a computer, reinstalling the operating system removes most malware, though EFF says some sophisticated malware may survive. For a phone, consider not using it again. If you suspect tampering, have it examined before wiping: your organisation's tech team, or, for civil society, the [Access Now Digital Security Helpline](https://www.accessnow.org/help/) (its listed languages do not include Persian). See [spyware](spyware.md).

## Sources

- [US Customs and Border Protection — Border Search of Electronic Devices at Ports of Entry](https://www.cbp.gov/travel/cbp-search-authority/border-search-electronic-devices) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Things to Consider When Crossing the U.S. Border](https://ssd.eff.org/module/things-consider-when-crossing-us-border) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 5](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/5) (checked 2026-12-19)
- [legislation.gov.uk — Terrorism Act 2000, Schedule 7, paragraph 18](https://www.legislation.gov.uk/ukpga/2000/11/schedule/7/paragraph/18) (checked 2026-12-19)
- [Apple Support — How to recover deleted photos on your iPhone, iPad, Mac, or Apple Vision Pro](https://support.apple.com/en-us/124460) (checked 2026-12-19)
- [Google Photos Help — Delete photos & videos](https://support.google.com/photos/answer/6128858?hl=en) (checked 2026-12-19)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-19)
- [EFF and Freedom of the Press Foundation — A Journalist Security Checklist: Preparing Devices for Travel Through a US Border](https://www.eff.org/deeplinks/2025/06/journalist-security-checklist-preparing-devices-travel-through-us-border) (checked 2026-12-19)
- [Center for Democracy & Technology — Protecting Electronic Devices When Crossing U.S. Borders](https://cdt.org/insights/protecting-electronic-devices-when-crossing-u-s-borders/) (checked 2026-12-19)
- [Committee to Protect Journalists — Nothing to Declare: CPJ's advice for journalists crossing a U.S. border](https://cpj.org/reports/2018/10/nothing-to-declare-us-border-safety-journalist/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Google Threat Intelligence — Signals of Trouble: Russia-aligned actors targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger) (checked 2026-12-19)
- [CIRCL — Devices Lost? Stolen? Seized? (Digital First Aid Kit)](https://circl.lu/pub/dfak/DevicesSeized/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How Do I Protect Myself Against Malware?](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-19)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-19)
- [WhatsApp Help Center — How to unlink a device](https://whatsapp.com/faq/en/web/28080003) (checked 2026-12-13)
- [Google Account Help — Sign in with backup codes](https://support.google.com/accounts/answer/1187538) (checked 2026-12-19)
