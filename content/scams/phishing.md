---
title: Phishing
description: How fake messages, QR codes and sign-in tricks steal passwords, codes and chat accounts, and the habits that stop them.
lastChecked: 2026-12-19
---

## In short

Phishing is a fake email, text, chat message or QR code that gets you to hand over a password, a [two-step sign-in](two-step-sign-in.md) code, card details, or access to your account. Looking for spelling mistakes is not enough. **Do not sign in from links or QR codes in messages**, use **[passkeys](passkeys.md) or a password manager**, **never share a code or recovery key**, and check which devices are linked to your chat apps.

## Why it matters

Phishing is a common way into accounts, both in everyday fraud and in targeted attacks. The FBI warns that criminals use AI to write messages without the grammar mistakes that used to give them away. Some phishing sites sit between you and the real service (called **adversary-in-the-middle** phishing): they capture your password and the signed-in session that your one-time code unlocks, in real time.

## What to do

### 1. Do not sign in from a link

- **Never sign in from a link in an email, SMS or chat**, even if it says your account will be closed or a parcel is waiting. Type the address yourself, or use your bookmark or the official app.
- **Be careful with search adverts.** The FBI warns that criminals buy adverts that look like normal results and lead to copies of real sites.
- If you think a message might be real, contact the organisation using a number or address you find yourself, not the one in the message.

### 2. Let software check the address

A fake address can differ by one letter, or use a capital "I" where you expect a small "l". The text of a link can also differ from where it really goes.

- **[Passkeys](passkeys.md) and FIDO2 security keys** (small USB or NFC keys) are tied to the real website, so they do not work on a copy.
- **Password manager autofill** will not offer your password on a fake domain. If it stays empty on a site you think you know, stop and read the address bar. Limit: real sites sometimes change their sign-in pages, which also breaks autofill.

### 3. Treat QR codes like links

A QR code is a link you cannot read. The UK's National Cyber Security Centre (NCSC) says codes inside emails are a growing trick, sometimes called "quishing": they may get past email filters and move you from a protected work computer to your phone.

1. Do not scan a code in an unexpected email, message or parcel.
2. Scan with your phone's built-in camera scanner, not a downloaded QR app.
3. Read the link preview before you tap. Look for misspellings or swapped letters.
4. Be more careful with codes in open places such as car parks and stations than on a restaurant table.

Parcel and shop messages are covered in [shopping and delivery scams](shopping-and-delivery-scams.md).

### 4. Protect your chat apps (linked-device phishing)

Apps such as Signal and WhatsApp let you add a computer or tablet by scanning a QR code. Attackers make QR codes that look like a group invite, a security alert or "pairing" instructions, but really **link their device to your account**. They can then read new messages, possibly for a long time without you noticing. This has been used against Signal users, and TechCrunch reported a similar fake WhatsApp "meeting" page aimed at people involved in Iran-related work.

- Scan a device-linking code only when you yourself are adding your own device.
- **Signal:** on Android tap your profile picture, then Linked Devices. On iPhone tap your profile picture, then Settings > Linked Devices.
- **WhatsApp and others:** look for "Linked Devices" or the device list in the app's settings.
- Remove any device you do not recognise.

The FBI and the US cyber agency CISA also report attackers posing as the app's **"support" team**. They ask for a verification code, a PIN, or your Signal **Backup Recovery Key** (the long key that unlocks your backup). Real support does not ask for these. Never send them to anyone.

> [!warning] If someone close to you may be watching
> Removing an unknown device can tell that person you found it. Take a screenshot if it is safe, and read [someone close to you](someone-close-to-you.md) first.

### 5. Never enter a code someone sent you (device-code phishing)

Some sign-ins, for example on a TV, give you a short code to type on another device. In **device-code phishing**, the attacker starts a sign-in and sends you the code, often as a fake meeting or document invite. You type it on the **real** Microsoft page and approve their sign-in, so checking the address does not help. Only enter a device code that **your own** screen showed you a moment ago.

### 6. Know other common hooks

- **Fake security alerts** about strange log-ins.
- **Payment tricks**: an unknown invoice, or a link to "pay" or "confirm" your card.
- **Requests for a code** that was just sent to you. Whoever asks is trying to sign in as you.
- **App consent phishing**: a real-looking app asks permission to read your mail or files. Refuse if you did not set out to connect it.
- Offers of easy work or threats over private images: see [job and task scams](job-and-task-scams.md) and [sextortion](sextortion.md).

## What this does not protect against

- **Typing a password and code by hand** into a fake site still gives them away. Passkeys avoid this; SMS and app codes do not.
- **A real account that was taken over**: a phishing link can come from your friend's genuine address. Check another way (see [impersonation and urgency](impersonation-and-urgency.md)).
- **Device-code and linked-device tricks** use the real service, so passkeys and autofill may not stop them.
- **Harmful attachments** do not ask for a password at all: see [malicious apps and files](malicious-apps-and-files.md).

## If it already happened

1. **Change the password on the real website**, opened from your bookmark or typed by you.
2. **Sign out all sessions and remove unknown apps and linked devices** in the account's security settings. A new password alone may not remove a stolen session or a linked device.
3. **If you shared a chat code or PIN**, try to register your number again, set a new PIN with Registration Lock on, and tell your contacts another way. If you shared your Signal Backup Recovery Key, create a new one in Signal's settings. This protects later backups, not one that was already copied.
4. **If you reused the password**, change it everywhere else ([passwords](passwords.md)).
5. **If you entered card or bank details**, call your bank using the number on your card, and ask them to block the card and dispute the payments.
6. **If this may be about your activism or journalism**, keep screenshots (do not click again) and contact [Access Now's Digital Security Helpline](https://www.accessnow.org/help/). It answers in languages including English and Arabic; Persian is not on its list.

## Sources

- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks (Surveillance Self-Defense)](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-19)
- [US Federal Trade Commission — How To Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams) (checked 2026-12-19)
- [US Federal Trade Commission — Got a call about fraud activity on your bank account? It could be a scammer](https://consumer.ftc.gov/consumer-alerts/2024/06/got-call-about-fraud-activity-your-bank-account-it-could-be-scammer) (checked 2026-12-19)
- [US Federal Trade Commission — See a QR code parked somewhere? Don't scan it yet](https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet) (checked 2026-12-19)
- [UK National Cyber Security Centre — How to spot a scam email, text message or call](https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams) (checked 2026-12-19)
- [UK National Cyber Security Centre — QR codes: what's the real risk?](https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk) (checked 2026-12-19)
- [UK National Cyber Security Centre — Using messaging applications](https://www.ncsc.gov.uk/sites/default/files/2026-07/NCSC-using-messaging-applications-infographic.pdf) (checked 2026-12-19)
- [FBI IC3 — Generative artificial intelligence facilitates financial fraud](https://www.ic3.gov/PSA/2024/PSA241203) (checked 2026-12-19)
- [FBI IC3 — Cyber criminals impersonating brands using search engine advertisement services](https://www.ic3.gov/PSA/2022/PSA221221) (checked 2026-12-19)
- [FBI IC3 and CISA — Russian intelligence phishing of messaging app accounts](https://www.ic3.gov/PSA/2026/PSA260320) (checked 2026-12-19)
- [FBI IC3 — Phishing now seeks Signal Backup Recovery Keys](https://www.ic3.gov/PSA/2026/PSA260626) (checked 2026-12-19)
- [FBI IC3 — Kali365 device-code phishing kit](https://www.ic3.gov/PSA/2026/PSA260521) (checked 2026-12-19)
- [Google Threat Intelligence — Signals of Trouble: Russia-aligned actors targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger) (checked 2026-12-19)
- [TechCrunch — How a hacking campaign targeted Gmail and WhatsApp users across the Middle East](https://techcrunch.com/2026/01/16/how-a-hacking-campaign-targeted-high-profile-gmail-and-whatsapp-users-across-the-middle-east/) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Microsoft Security Blog — Storm-2372 conducts device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign/) (checked 2026-12-19)
- [Microsoft Security Blog — From cookie theft to BEC: AiTM phishing sites](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/) (checked 2026-12-19)
- [Microsoft Learn — How to protect against phishing attacks](https://learn.microsoft.com/en-us/defender-endpoint/malware/phishing) (checked 2026-12-19)
- [Microsoft Learn — Protect against consent phishing](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing) (checked 2026-12-19)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-19)
