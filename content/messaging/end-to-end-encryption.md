---
title: End-to-end encryption
description: What end-to-end encryption (E2EE) actually hides from platforms and networks, and the common gaps—metadata, backups, and compromised endpoints—that still leak.
lastChecked: 2026-12-08
---

## In short

End-to-end encryption (E2EE) means only your device and your recipient's device hold the keys to read a message or hear a call—not the company running the server, not your mobile carrier, and not a network eavesdropper. It protects **message content in transit**, but it does **not** automatically hide **metadata** (who talks to whom and when), protect unencrypted cloud backups, or stop someone looking at an unlocked phone or infected device.

## Why it matters

Many apps advertise "encrypted" chats when they only encrypt traffic between your phone and their company server (**encryption in transit**). In that model, the EFF warns, the company can read your messages, and they may be vulnerable to law enforcement requests or leak if the company's servers are compromised. Regular Telegram cloud chats and SMS work without E2EE.

True E2EE (such as the Signal Protocol used in Signal and WhatsApp) ensures the server only passes along scrambled ciphertext. Understanding both its strength and its boundaries keeps you from over-trusting a padlock icon.

## What to do

### 1. Check that E2EE is actually on by default

- Prefer apps where every 1-on-1 message, group message, voice call, and video call is **end-to-end encrypted by default** (see [choosing a messenger](choosing-a-messenger.md)).
- Do not assume an app is end-to-end encrypted just because it is popular among activists or friends—for example, standard Telegram chats and groups are **not** end-to-end encrypted unless you manually start a one-to-one "Secret Chat".

### 2. Verify safety numbers for sensitive conversations

Even with E2EE, the EFF warns, you could be encrypting to a key that came from a different person, or an impostor could secretly sit between you and your contact. For sensitive contacts, compare **safety numbers / security codes** in person, or over another channel such as a video call, checking every letter and number. Keys can change when someone gets a new device, so if a contact's safety number changes, confirm with them that the change was expected and verify it again before sharing anything sensitive.

### 3. Lock down backups and linked devices

Unencrypted cloud backups break E2EE quietly:

- WhatsApp's end-to-end encrypted backup to Google Drive or iCloud is an **extra, optional** layer: unless you turn it on with a password or a 64-digit key, the backup is not covered by end-to-end encryption. Signal Secure Backups are end-to-end encrypted with a recovery key that Signal does not hold. If neither fits, keep backups off for sensitive chats.
- Regularly review **Linked Devices** (desktop/web sessions) inside your messenger. The EFF's Signal guide says to unlink any device there that you do not recognise.

### 4. Use disappearing messages where appropriate

E2EE protects messages in transit, but the EFF notes that anyone who gets physical access to your phone may be able to read the messages stored on it—for example if it is lost or searched. Turn on **disappearing messages** on sensitive chats so old messages expire on both ends—keeping in mind the recipient can still screenshot or photograph the screen.

## What this does not protect against

- **Metadata**: The EFF notes that encryption does not hide metadata: others can still see that you are communicating, and when (though Signal's Sealed Sender reduces what Signal's server learns about who sent a message).
- **Compromised endpoints (phones and computers)**: E2EE protects the pipe between devices, not the devices themselves. The EFF warns that encrypted communications can be compromised if a device is—for example by [spyware](spyware.md)—and that someone with physical access to an unlocked phone can read the messages on it.
- **Screenshots and logs**: Once a message arrives, the EFF notes, the person you are talking to can take screenshots or keep records of it.

## If it already happened

If you discover that an E2EE account was linked to an unknown device, backed up without encryption, or read on a compromised phone:

1. **Unlink all unfamiliar Linked Devices** in the messenger settings immediately.
2. **Verify safety numbers** again with sensitive contacts before sharing further confidential information.
3. **Turn off unencrypted cloud backups** and delete existing unencrypted backup archives if your threat model requires it.
4. **If your account itself was hijacked** (for example via an SMS verification code), re-register with a registration lock PIN, warn your contacts immediately—especially [group chats](group-chats.md)—and check [account recovery](account-recovery.md) and [SIM swap](sim-swap-and-phone-fraud.md) protections.

## Sources

- [Electronic Frontier Foundation — Communicating With Others (Surveillance Self-Defense)](https://ssd.eff.org/module/communicating-others) (checked 2026-12-08)
- [Electronic Frontier Foundation — Key Verification (Surveillance Self-Defense)](https://ssd.eff.org/module/key-verification) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-08)
- [Signal — Technology preview: Sealed sender for Signal](https://signal.org/blog/sealed-sender/) (checked 2026-12-08)
- [Signal — WhatsApp's Signal Protocol integration is now complete](https://signal.org/blog/whatsapp-complete/) (checked 2026-12-08)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-08)
- [WhatsApp — End-to-End Encrypted Backups on WhatsApp](https://blog.whatsapp.com/end-to-end-encrypted-backups-on-whatsapp) (checked 2026-12-08)
- [Electronic Frontier Foundation — What Should I Know About Encryption? (Surveillance Self-Defense)](https://ssd.eff.org/module/what-should-i-know-about-encryption) (checked 2026-12-08)
