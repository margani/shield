---
title: Choosing a messenger
description: Comparing Signal, WhatsApp, Telegram, texting and phone-number-free messengers—what each protects and where each leaks.
lastChecked: 2026-12-19
---

## In short

No app fits every situation. As the EFF puts it, an app with great security features is worthless if none of your friends and contacts use it. For most private conversations, **Signal** gives a strong mix of default [end-to-end encryption](end-to-end-encryption.md), public code and little metadata. **WhatsApp** hides content well but collects much more data about you. **Telegram** does **not** end-to-end encrypt regular chats or any group. **SMS** is not encrypted at all.

## Why it matters

Apps expose very different things. If a service only encrypts between your device and its servers, the EFF warns that the company can read your messages, and they may be handed to law enforcement or leak. Telegram's regular "cloud chats" work this way. Even E2EE does not hide metadata: that you are communicating, and when. Match the app to your [threat model](threat-modelling.md): who might want your messages, and what can they do?

## What to do

### 1. Compare the main options

**Signal** (a good default for private chats and calls)

- E2EE by default for chats, calls and [group chats](group-chats.md). Its protocol was independently audited in 2016.
- "Sealed Sender" hides who sent a message from Signal's servers (by default only for your contacts).
- EFF says Signal keeps only when an account was created and when it last connected.
- You can use a username instead of showing your number.
- **Limits**: you normally need a phone number to sign up. In September 2026 a number-free sign-up appeared in an Android **beta** only, for a one-time $2.99 paid through Google Play, so it does not work without Google Play services. You cannot yet remove the number from an existing account. Signal depends on its own central servers, which can be blocked.

**WhatsApp**

- Uses the Signal Protocol for messages and calls, and most people already have it.
- **Limits**: owned by Meta and its code is not public. It shares your phone number, usage logs, IP address and device identifiers with Meta. Its privacy policy also lists group names, pictures and descriptions. Backups are not end-to-end encrypted unless you turn that on.
- Usernames: in June 2026 WhatsApp announced that you can reserve one. The feature, which hides your number from people who contact you for the first time, was to launch later in 2026 and roll out gradually, so you may not have it yet.

**Telegram** (for public channels and big communities)

- **Limits**: regular chats and **all groups are not end-to-end encrypted**. They are encrypted only between you and Telegram's servers (Telegram says it splits the keys and stores them apart from the data). Only one-to-one "Secret Chats" and voice and video calls use E2EE. Secret Chats stay on the device where you started them.
- Since September 2024 its privacy policy says that with a valid court order showing you are a suspect in criminal activity that breaks its terms, it may give authorities your **IP address and phone number**. In countries where courts serve the state, take this seriously.
- Never use normal Telegram chats or groups for confidential activism or secrets.

**Texting (SMS, RCS, iMessage)**

- **SMS** and normal phone calls are not end-to-end encrypted. The phone company, or anyone with power over it, can read or record them. CISA also warns that SMS codes can be stolen through [SIM swapping](sim-swap-and-phone-fraud.md) and weaknesses in the phone network. Use them only for things that are not sensitive, when nothing else works.
- **RCS** between iPhone and Android is being encrypted end to end (beta since May 2026). It needs iOS 26.5 or later and a supporting carrier on the iPhone, and the latest Google Messages on Android. Look for the lock icon and the word "Encrypted". The EFF says metadata is likely still kept, so Signal remains the better choice for many conversations.
- **iMessage** is end-to-end encrypted between Apple devices.

**Instagram**: its encrypted direct messages were removed on 8 May 2026. Do not use it for private talk.

**Messengers without a phone number**

- **SimpleX Chat**: no user IDs at all. You connect with a QR code or invite link. Audited in 2022 and 2024.
- **Briar**: works over Tor, or directly over Wi-Fi or Bluetooth nearby, so it helps during [internet shutdowns](internet-shutdowns.md). Both people must add each other. Privacy Guides lists downloads for Android, Windows and Linux; we found no iPhone version.
- **Session**: says it needs no phone number or email. Privacy Guides does not include it among its recommended messengers.
- **Limits**: far fewer people use them.

### 2. Lock down settings

1. Set a **registration lock** (Signal: profile → Settings → Account on iPhone; profile → Account on Android), **Two-Step Verification** (WhatsApp: Settings → Account) or **2-Step Verification** (Telegram: Settings → Privacy and Security). Then an SMS code alone cannot take your account. Keep the PIN or password safe: without the Signal PIN you may be locked out for at least seven days.
2. Hide your **phone number**. Signal: set a username, keep **Who Can See My Number** at "Nobody", and set **Who Can Find Me By Number** to "Nobody" if strangers have your number. Telegram: Settings → Privacy and Security → Phone Number.
3. On WhatsApp, if you are likely to be targeted, consider **Strict account settings**: Settings → Privacy → Advanced (Android: ⋮ first).
4. On WhatsApp, turn on **Settings → Account → Security notifications** so you are told when a contact's key changes. It is off by default.

> [!warning] The app itself can be noticed
> Where few people use an app like Signal, having it can draw attention, or a government may treat it as a sign of something to hide. On a phone that police, an employer or an abuser may search, decide what is safe to have installed. See [device searches and borders](device-searches-and-borders.md) and [someone close to you](someone-close-to-you.md).

## What this does not protect against

- **The other person or an infected phone**: screenshots, logs and [spyware](spyware.md) get past any app.
- **Blocked networks**: if Signal or WhatsApp is blocked, a proxy may help (Signal: Settings → Privacy → Advanced → Proxy on iPhone; Data and storage → Use Proxy on Android; WhatsApp also supports proxies). The proxy operator can see your IP address but not your messages, so use one you trust. Other tools, such as a trusted VPN or Tor, are in [censorship circumvention](censorship-and-circumvention.md).
- **Backups**: a chat backup that is not end-to-end encrypted can be read or handed over. With standard iCloud settings, iCloud Backup keeps a copy of the key to your Messages with Apple; **Advanced Data Protection** closes this, but then Apple cannot help you recover your data, so set up a recovery contact or recovery key first.

## If it already happened

If you sent sensitive information over SMS or a normal Telegram chat, or your account was taken over:

1. **Move the conversation** to an end-to-end encrypted app with disappearing messages.
2. **Delete the messages for both sides** where the app allows. Copies may remain: the other person may have saved them, and you cannot recall an SMS.
3. **If your account was hijacked**, re-register your number, set a lock PIN, remove unknown linked devices, and warn your contacts not to trust recent messages or money requests (see [impersonation and urgency](impersonation-and-urgency.md)).

## Sources

- [Privacy Guides — The Best Private Instant Messengers](https://www.privacyguides.org/en/real-time-communication/) (checked 2026-12-19)
- [Privacy Guides — Signal enables phone number-less registration in beta](https://www.privacyguides.org/news/2026/09/16/signal-enables-phone-number-less-registration-in-beta/) (checked 2026-12-19)
- [Electronic Frontier Foundation — Communicating With Others (Surveillance Self-Defense)](https://ssd.eff.org/module/communicating-others) (checked 2026-12-19)
- [Electronic Frontier Foundation — What Should I Know About Encryption? (Surveillance Self-Defense)](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use WhatsApp (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Understand and Circumvent Network Censorship](https://ssd.eff.org/module/understanding-and-circumventing-network-censorship) (checked 2026-12-19)
- [Electronic Frontier Foundation — End-to-End Encrypted RCS Comes to Apple and Android Chats](https://www.eff.org/deeplinks/2026/05/victory-end-end-encrypted-rcs-comes-apple-and-android-chats) (checked 2026-12-19)
- [Apple Newsroom — End-to-end encrypted RCS messaging begins rolling out today in beta](https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/) (checked 2026-12-19)
- [Apple Support — iCloud data security overview](https://support.apple.com/en-us/102651) (checked 2026-12-19)
- [Help Net Security — Instagram messaging encryption removed](https://www.helpnetsecurity.com/2026/05/11/instagram-messaging-end-to-end-encryption-removed/) (checked 2026-12-19)
- [Signal — Keep your phone number private with Signal usernames](https://signal.org/blog/phone-number-privacy-usernames/) (checked 2026-12-19)
- [Signal — Technology preview: Sealed sender for Signal](https://signal.org/blog/sealed-sender/) (checked 2026-12-19)
- [Meta — It's time to reserve your WhatsApp username](https://about.fb.com/news/2026/06/its-time-to-reserve-your-whatsapp-username/) (checked 2026-12-19)
- [WhatsApp — WhatsApp Privacy Policy](https://www.whatsapp.com/legal/privacy-policy) (checked 2026-12-19)
- [WhatsApp — End-to-End Encrypted Backups on WhatsApp](https://blog.whatsapp.com/end-to-end-encrypted-backups-on-whatsapp) (checked 2026-12-19)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-19)
- [Telegram — Telegram Privacy Policy](https://telegram.org/privacy) (checked 2026-12-19)
- [Session — Send Messages, Not Metadata](https://getsession.org/) (checked 2026-12-19)
- [Briar — How it works](https://briarproject.org/how-it-works/) (checked 2026-12-19)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-19)
