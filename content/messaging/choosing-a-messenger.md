---
title: Choosing a messenger
description: Comparing Signal, WhatsApp, Telegram, SMS, and phone-number-free messengers—what each protects and where each leaks.
lastChecked: 2026-12-08
---

## In short

No messaging app fits every situation: as the EFF puts it, an app with great security features is worthless if none of your friends and contacts use it. For most private conversations, **Signal** gives the strongest mix of default [end-to-end encryption](end-to-end-encryption.md), open-source code, and minimal metadata. **WhatsApp** encrypts content well but collects heavy metadata. **Telegram** does **not** end-to-end encrypt regular chats or groups at all, and **SMS** is not end-to-end encrypted, so the phone company can read it.

## Why it matters

Many people pick a messenger based on convenience or channel size. In practice, different messengers expose very different things. When a service encrypts messages only between your device and its servers, the EFF warns that the company can read them, and they may be exposed to law enforcement requests or leak if the company's servers are compromised; Telegram's regular cloud chats work this way. Even end-to-end encryption does not hide metadata: that you are communicating, and when. Matching the messenger to your [threat model](threat-modelling.md) helps you avoid exposure you did not expect.

## What to do

### Compare the main options honestly

- **Signal (recommended default for private chats and calls)**:
  - Open-source, E2EE by default for all 1-on-1 chats, calls, and [group chats](group-chats.md); its protocol was independently audited in 2016.
  - Uses Sealed Sender, which hides who sent a message from Signal's servers (by default only for messages from your contacts), supports usernames so you can hide your phone number from people who do not already have it, and offers a Registration Lock PIN.
  - *Trade-off*: Still requires a phone number to create an account initially, and relies on Signal's central servers (though proxies are supported: EFF says the proxy operator cannot read your end-to-end encrypted messages but can see your IP address, so choose one run by someone you trust).
- **Phone-number-free options (SimpleX Chat, Session, Briar)**:
  - **SimpleX Chat** creates no persistent user IDs at all; **Briar** works over Tor or local Wi-Fi/Bluetooth without central servers; **Session** avoids phone numbers.
  - *Trade-off*: Fewer everyday contacts use them, and with SimpleX Chat and Briar you must exchange a link or QR code (or add each other) before you can talk.
- **WhatsApp**:
  - Uses the Signal Protocol for E2EE messages and calls, which hides message content from Meta and networks—and it is already on most people's phones.
  - *Trade-off*: Owned by Meta; its privacy policy says it collects usage and log information, device and connection details, IP addresses, and group names, pictures and descriptions, and cloud backups are **not** end-to-end encrypted unless you manually turn on encrypted backups.
- **Telegram**:
  - Useful for public broadcast channels and large communities, with convenient cloud sync.
  - *Trade-off*: **Standard chats and all group chats are NOT end-to-end encrypted**—Telegram's "cloud chats" use server-client encryption, so they are encrypted only between your device and Telegram's servers (Telegram says it splits the keys and stores them apart from the data). Only 1-on-1 "Secret Chats" use E2EE, and they work only on the device where you started them. Never use standard Telegram chats or groups for confidential activism or sensitive personal secrets.
- **SMS and regular mobile calls**:
  - Not end-to-end encrypted: the EFF notes that the phone company, or anyone with power over it, can read your messages or record your calls. CISA also lists SMS codes as vulnerable to [SIM swapping](sim-swap-and-phone-fraud.md) and interception through weaknesses in the phone network. Use only for non-sensitive logistics when nothing else works.

### Lock down the settings inside whichever app you use

1. Enable **Registration Lock / Two-Step Verification PIN** inside Signal, WhatsApp, or Telegram so nobody can steal your chat account with just an SMS code.
2. Hide your **phone number** where supported (e.g., in Signal set a username, keep "Who Can See My Number" at "Nobody", and review "Who Can Find Me By Number"; in Telegram use Settings > Privacy and Security > Phone Number).

## What this does not protect against

- **An unsafe contact or infected phone**: Even the best messenger cannot protect messages if the other person takes screenshots or keeps logs of them, and the EFF warns that encrypted communications can be compromised if a device is (for example by [spyware](spyware.md)).
- **Blocked networks**: If a government blocks Signal or SimpleX directly, you may also need [censorship circumvention](censorship-and-circumvention.md) tools such as a trusted VPN, Tor, or a Signal proxy.
- **Unencrypted backups**: WhatsApp's chat backup to iCloud or Google Drive is not covered by end-to-end encryption unless you turn on its encrypted backup, and EFF notes that anyone you chat with can also back up their own copy of your chats. The same applies beyond WhatsApp: Apple says that with standard iCloud data protection, iCloud Backup includes a copy of the Messages in iCloud encryption key, and Messages in iCloud is end-to-end encrypted only when iCloud Backup is off or Advanced Data Protection is on.

## If it already happened

If you realised you shared sensitive information in an unencrypted messenger (like SMS or a standard Telegram chat), or if your messenger account was taken over:

1. **Move ongoing sensitive discussions immediately** to an end-to-end encrypted app with disappearing messages enabled.
2. **Delete sensitive messages from both sides** where the platform allows it (recognising that server logs or the other person's device may still retain copies).
3. **If your messenger account was hijacked**, re-verify your number, set a Registration Lock PIN, terminate unfamiliar Linked Devices, and warn your contacts not to trust recent messages or money requests from your account (see [impersonation and urgency](impersonation-and-urgency.md)).

## Sources

- [Privacy Guides — The Best Private Instant Messengers](https://www.privacyguides.org/en/real-time-communication/) (checked 2026-12-08)
- [Electronic Frontier Foundation — Communicating With Others (Surveillance Self-Defense)](https://ssd.eff.org/module/communicating-others) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-08)
- [Signal — Keep your phone number private with Signal usernames](https://signal.org/blog/phone-number-privacy-usernames/) (checked 2026-12-08)
- [Signal — Technology preview: Sealed sender for Signal](https://signal.org/blog/sealed-sender/) (checked 2026-12-08)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-08)
- [WhatsApp — WhatsApp Privacy Policy](https://www.whatsapp.com/legal/privacy-policy) (checked 2026-12-08)
- [WhatsApp — Security Features, Safety Tools & Tips](https://www.whatsapp.com/security) (checked 2026-12-08)
- [WhatsApp — End-to-End Encrypted Backups on WhatsApp](https://blog.whatsapp.com/end-to-end-encrypted-backups-on-whatsapp) (checked 2026-12-08)
- [Session — Send Messages, Not Metadata](https://getsession.org/) (checked 2026-12-08)
- [Briar — How it works](https://briarproject.org/how-it-works/) (checked 2026-12-08)
- [Electronic Frontier Foundation — What Should I Know About Encryption? (Surveillance Self-Defense)](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-08)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Understand and Circumvent Network Censorship (Surveillance Self-Defense)](https://ssd.eff.org/module/understanding-and-circumventing-network-censorship) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use WhatsApp (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-08)
- [Apple Support — iCloud data security overview](https://support.apple.com/en-us/102651) (checked 2026-12-08)
