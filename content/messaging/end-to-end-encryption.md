---
title: End-to-end encryption
description: What end-to-end encryption (E2EE) actually hides from platforms and networks, and the common gaps—metadata, backups, and compromised endpoints—that still leak.
lastChecked: 2026-12-08
---

## In short

End-to-end encryption (E2EE) means only your device and your recipient's device hold the keys to read a message or hear a call—not the company running the server, not your mobile carrier, and not a network eavesdropper. It protects **message content in transit**, but it does **not** automatically hide **metadata** (who talks to whom and when), protect unencrypted cloud backups, or stop someone looking at an unlocked phone or infected device.

## Why it matters

Many apps advertise "encrypted" chats when they only encrypt traffic between your phone and their company server (**encryption in transit**). In that model, the provider holds the keys, can read every message, can hand chat history to authorities under legal pressure, or can lose it all in a server breach. Regular Telegram cloud chats and SMS work without E2EE.

True E2EE (such as the Signal Protocol used in Signal and WhatsApp) ensures the server only passes along scrambled ciphertext. Understanding both its strength and its boundaries keeps you from over-trusting a padlock icon.

## What to do

### 1. Check that E2EE is actually on by default

- Prefer apps where every 1-on-1 message, group message, voice call, and video call is **end-to-end encrypted by default** (see [choosing a messenger](choosing-a-messenger.md)).
- Do not assume an app is end-to-end encrypted just because it is popular among activists or friends—for example, standard Telegram chats and groups are **not** end-to-end encrypted unless you manually start a one-to-one "Secret Chat".

### 2. Verify safety numbers for sensitive conversations

Even with E2EE, a compromised server or a swapped device could silently insert an extra key unless you check. For sensitive contacts, compare **safety numbers / security codes** in person or over a second trusted channel (such as a live video call), and turn on notifications for when a contact's security code changes.

### 3. Lock down backups and linked devices

Unencrypted cloud backups break E2EE quietly:

- If you back up chats to iCloud or Google Drive without an end-to-end encrypted backup key, Apple, Google, or anyone accessing that cloud account can read your history. Use **zero-knowledge encrypted backups** protected by a strong recovery key (such as Signal Secure Backups or WhatsApp's encrypted backup password) or keep backups disabled for sensitive threads.
- Regularly review **Linked Devices** (desktop/web sessions) inside your messenger and remove any old laptop or browser you no longer use.

### 4. Use disappearing messages where appropriate

If a phone is later lost, searched at a border, or compromised, E2EE in transit cannot un-read messages saved locally on the device. Turn on **disappearing messages** on sensitive chats so old messages expire on both ends—keeping in mind the recipient can still screenshot or photograph the screen.

## What this does not protect against

- **Metadata**: Platforms still know at least some routing information—which accounts exist, when connections happen, IP addresses, or group membership (though protocols like Signal's Sealed Sender reduce what the server sees).
- **Compromised endpoints (phones and computers)**: E2EE protects the pipe between devices, not the devices themselves. If either person has [spyware](spyware.md), a shoulder-surfer, or an unlocked phone seized by police, messages are readable on the screen.
- **Screenshots and forwarding**: Once a message arrives on the recipient's phone, they can screenshot, copy, or forward it to anyone.
- **Third-party keyboards and link previews**: Cloud-connected keyboards, AI assistants reading notifications, or server-generated link previews can leak what you type before or after encryption.

## If it already happened

If you discover that an E2EE account was linked to an unknown device, backed up without encryption, or read on a compromised phone:

1. **Unlink all unfamiliar Linked Devices** in the messenger settings immediately.
2. **Verify safety numbers** again with sensitive contacts before sharing further confidential information.
3. **Turn off unencrypted cloud backups** and delete existing unencrypted backup archives if your threat model requires it.
4. **If your account itself was hijacked** (for example via an SMS verification code), re-register with a registration lock PIN, warn your contacts immediately—especially [group chats](group-chats.md)—and check [account recovery](account-recovery.md) and [SIM swap](sim-swap-and-phone-fraud.md) protections.

## Sources

- [Electronic Frontier Foundation — Communicating with Others (Surveillance Self-Defense)](https://ssd.eff.org/) (checked 2026-12-08)
- [Privacy Guides — Real-Time Communication](https://www.privacyguides.org/en/real-time-communication) (checked 2026-12-08)
- [Signal Support — Encryption and Security](https://support.signal.org/) (checked 2026-12-08)
