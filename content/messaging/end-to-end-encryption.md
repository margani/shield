---
title: End-to-end encryption
description: What end-to-end encryption (E2EE) hides from platforms and networks, which apps use it by default, and the gaps that remain—metadata, backups, AI assistants and compromised phones.
lastChecked: 2026-12-19
---

## In short

**End-to-end encryption** (E2EE) means that only your device and the other person's device hold the keys to read a message or hear a call. The company running the server, your mobile carrier and someone watching the network cannot. It protects the **content**. It does **not** automatically hide **metadata** (who talks to whom, and when), protect every backup, or stop anyone who has your unlocked or infected phone.

## Why it matters

Many apps say they are "encrypted" but only encrypt the path between your phone and their server. This is called **encryption in transit**. The EFF warns that the company can then read your messages, and they may be handed to law enforcement or leak if its servers are broken into.

What is encrypted end to end changes, so check it:

- **Signal** and **WhatsApp** encrypt messages end to end by default.
- **Telegram** regular chats and all groups are **not** end-to-end encrypted. Its one-to-one "Secret Chats" and its voice and video calls (including group calls) are.
- **iMessage** is end-to-end encrypted between Apple devices.
- **RCS** (the newer form of texting) between iPhone and Android began getting E2EE in May 2026. It is still in beta. It needs iOS 26.5 or later with a supporting phone company on the iPhone, and the latest Google Messages on Android. An encrypted chat shows a lock icon and the word "Encrypted". No lock means no E2EE.
- **SMS** is not encrypted at all.
- **Instagram** removed its end-to-end encrypted direct messages on 8 May 2026. Meta can now access the content of Instagram messages.

## What to do

### 1. Check that E2EE is really on

1. Prefer an app where one-to-one chats, groups and calls are encrypted end to end by default (see [choosing a messenger](choosing-a-messenger.md)).
2. Do not assume an app is safe because friends or activists use it.
3. In an iPhone–Android text conversation, check for the lock icon before you write anything private.

### 2. Keep your apps and phone updated

In December 2026 the EFF reported that new, not yet published, weaknesses affect some kinds of encryption now in use. Its advice is simple: keep software up to date so you get stronger ("post-quantum") encryption quickly. The EFF says up-to-date Signal and iMessage already use it, while WhatsApp and RCS had not yet upgraded (Meta told the EFF it was rolling it out for WhatsApp). This is not a reason to stop using E2EE.

### 3. Verify who you are talking to

Even with E2EE, you could be encrypting to someone else's key, for example if an impostor sits between you and your contact.

1. For a sensitive contact, compare **safety numbers** (also called security codes) in person, or over another channel such as a video call. Check every letter and number.
2. Signal also has automatic key verification: open the contact's profile, tap **View Safety Number**, then **Verify automatically**. A green check mark says "Encryption verified". Signal says it only works if you have the contact's phone number, and it does not prove who controls the account: if someone took over your contact's account, only a check by another route will catch it. The EFF calls checking in person the most reliable way.
3. WhatsApp offers a similar automatic check: in a chat, tap the person's name, then **Encryption**, and ask your contact to do the same. You should see "End-to-end encryption was automatically verified." WhatsApp does not tell you when a contact's key changes unless you turn on **Settings → Account → Security notifications** (Android: ⋮ first).
4. Keys change when someone gets a new phone or adds a device. If a safety number changes, ask your contact (by another route) whether they expected it, and verify again.

### 4. Lock down backups and linked devices

A backup that is not end-to-end encrypted can undo the protection.

- **WhatsApp**: encrypted backup is optional and off until you turn it on. Android: ⋮ → **Settings → Chats → Chat backup → End-to-end encrypted backup**. iPhone: **Settings → Chats → Chat Backup → End-to-end encrypted backup**. The people you chat with may back up their copy without it.
- **Signal**: backups are optional and end-to-end encrypted, and Signal does not have your recovery key. Keep the key secret: the EFF reports a phishing campaign that went after these keys. Never type or send it to anyone who asks. The EFF adds that the key alone is not enough; an attacker would also need to take over your account, so turn on **Registration Lock**.
- **iPhone (iMessage and RCS)**: with standard iCloud settings, iCloud Backup stores a copy of the key to your messages with Apple. Turning on **Advanced Data Protection** closes that gap. With it on, Apple cannot help you get your data back if you lose access, so you must first set up a recovery contact or recovery key.
- **Android (Google Messages)**: the EFF says its backups encrypt the text of messages end to end, but not the media.
- **Linked devices** (computer, tablet or second phone): review them often and remove any you do not recognise. In Signal the list is under **Linked Devices** in settings.

### 5. Use disappearing messages

Someone who gets your phone may be able to read the messages stored on it. **Disappearing messages** make old ones delete themselves. The other person can still screenshot or photograph the screen.

> [!warning] Think before you change things on a watched phone
> If an abusive partner or family member checks your phone, a new app or suddenly empty chats can tip them off. See [someone close to you](someone-close-to-you.md). Where few people use encrypted apps, using one can itself draw attention. If police are investigating you, talk to a lawyer before deleting anything.

## What this does not protect against

- **Metadata**: others can still see that you communicate, and when. Signal's "Sealed Sender" reduces what Signal's own server learns about who sent a message.
- **Compromised devices**: [spyware](spyware.md) on either phone, or a person holding an unlocked phone, can read messages after they are decrypted.
- **AI assistants on the phone**: assistants built into the operating system can read what is on the screen. In November 2026 Signal said it blocks screenshots on iOS 27 and blocks AI assistants from reading its screen on Android where it can detect them. Signal calls this incomplete: it does not stop every way an assistant could reach data, such as reading files already on the phone. You can switch the protection off in Signal's settings, which exposes your chats again. It does not cover macOS; there Signal suggests adding Signal to **Excluded Apps** under **System Settings → Siri**. WhatsApp and other apps are not covered by Signal's change.
- **The other person**: they can screenshot, copy or forward what you send.

## If it already happened

If you find an unknown linked device, an unencrypted backup, or that someone had your unlocked phone:

1. **Remove unknown linked devices** in the messenger settings. (If an abuser added one, removing it may alert them. Plan your safety first.)
2. **Verify safety numbers** again with sensitive contacts before you share more.
3. **Turn on encrypted backup, or turn backup off**, and delete old unencrypted backups if your situation calls for it.
4. **If your account was taken over**, for example with an SMS code, register again, set the registration lock or two-step PIN, warn your contacts and [group chats](group-chats.md), and see [account recovery](account-recovery.md) and [SIM swap](sim-swap-and-phone-fraud.md).

## Sources

- [Electronic Frontier Foundation — Communicating With Others (Surveillance Self-Defense)](https://ssd.eff.org/module/communicating-others) (checked 2026-12-19)
- [Electronic Frontier Foundation — Key Verification (Surveillance Self-Defense)](https://ssd.eff.org/module/key-verification) (checked 2026-12-19)
- [Electronic Frontier Foundation — What Should I Know About Encryption? (Surveillance Self-Defense)](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use WhatsApp (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-19)
- [Electronic Frontier Foundation — Attending a Protest (Surveillance Self-Defense)](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [Electronic Frontier Foundation — What This Week's Cryptography News Means for You](https://www.eff.org/deeplinks/2026/12/what-weeks-cryptography-news-means-you) (checked 2026-12-19)
- [Electronic Frontier Foundation — End-to-End Encrypted RCS Comes to Apple and Android Chats](https://www.eff.org/deeplinks/2026/05/victory-end-end-encrypted-rcs-comes-apple-and-android-chats) (checked 2026-12-19)
- [Apple Newsroom — End-to-end encrypted RCS messaging begins rolling out today in beta](https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/) (checked 2026-12-19)
- [Apple Support — iCloud data security overview](https://support.apple.com/en-us/102651) (checked 2026-12-19)
- [Help Net Security — Instagram messaging encryption removed](https://www.helpnetsecurity.com/2026/05/11/instagram-messaging-end-to-end-encryption-removed/) (checked 2026-12-19)
- [Signal — Technology preview: Sealed sender for Signal](https://signal.org/blog/sealed-sender/) (checked 2026-12-19)
- [Signal — Automatic key verification](https://signal.org/blog/automatic-key-verification/) (checked 2026-12-19)
- [Signal — Protecting your privacy from AI agents](https://signal.org/blog/protecting-your-privacy/) (checked 2026-12-19)
- [Signal — WhatsApp's Signal Protocol integration is now complete](https://signal.org/blog/whatsapp-complete/) (checked 2026-12-19)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-19)
- [WhatsApp — End-to-End Encrypted Backups on WhatsApp](https://blog.whatsapp.com/end-to-end-encrypted-backups-on-whatsapp) (checked 2026-12-19)
