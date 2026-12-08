---
title: Choosing a messenger
description: Comparing Signal, WhatsApp, Telegram, SMS, and phone-number-free messengers—what each protects and where each leaks.
lastChecked: 2026-12-08
---

## In short

No messaging app fits every situation, because the safest app only works if the person you need to reach will use it too. For most private conversations, **Signal** gives the strongest mix of default [end-to-end encryption](end-to-end-encryption.md), open-source code, and minimal metadata. **WhatsApp** encrypts content well but collects heavy metadata. **Telegram** does **not** end-to-end encrypt regular chats or groups at all, and **SMS** offers no privacy against carriers or scammers.

## Why it matters

Many people pick a messenger based on convenience, channel size, or rumours about "military-grade encryption". In practice, different messengers expose very different things to governments, advertisers, and hackers: some hide your words but log every contact and timestamp; others store your entire group chat history in plaintext on company servers. Matching the messenger to your [threat model](threat-modelling.md) stops accidental exposure.

## What to do

### Compare the main options honestly

- **Signal (recommended default for private chats and calls)**:
  - Open-source, independently audited, E2EE by default for all 1-on-1 chats, calls, and [group chats](group-chats.md).
  - Uses Sealed Sender to minimise metadata, supports usernames so you can hide your phone number from people who do not already have it, and offers a Registration Lock PIN.
  - *Trade-off*: Still requires a phone number to create an account initially, and relies on Signal's central servers (though censorship proxies are supported).
- **Phone-number-free options (SimpleX Chat, Session, Briar)**:
  - **SimpleX Chat** creates no persistent user IDs at all; **Briar** works over Tor or local Wi-Fi/Bluetooth without central servers; **Session** avoids phone numbers.
  - *Trade-off*: Fewer everyday contacts use them, and some trade battery life, speed, or multi-device convenience for lower metadata.
- **WhatsApp**:
  - Uses the Signal Protocol for E2EE messages and calls, which hides message content from Meta and networks—and it is already on most people's phones.
  - *Trade-off*: Owned by Meta; collects extensive metadata (who talks to whom, device details, IP patterns, group titles/membership), and cloud backups are **not** end-to-end encrypted unless you manually turn on encrypted backups.
- **Telegram**:
  - Useful for public broadcast channels and large communities, with convenient cloud sync.
  - *Trade-off*: **Standard chats and all group chats are NOT end-to-end encrypted**—Telegram holds the keys and stores them on its servers. Only 1-on-1 "Secret Chats" use E2EE, and Telegram's custom MTProto design is less trusted by cryptographers than the Signal Protocol. Never use standard Telegram chats or groups for confidential activism or sensitive personal secrets.
- **SMS and regular mobile calls**:
  - Unencrypted to your telecom provider, easily logged, and vulnerable to [SIM swapping](sim-swap-and-phone-fraud.md) and cellular interception. Use only for non-sensitive logistics when nothing else works.

### Lock down the settings inside whichever app you use

1. Enable **Registration Lock / Two-Step Verification PIN** inside Signal, WhatsApp, or Telegram so nobody can steal your chat account with just an SMS code.
2. Hide your **phone number** where supported (e.g., Signal usernames + "Nobody" can find me by number; Telegram phone-number privacy set to "Nobody").
3. Turn off automatic saving of received media to your public phone gallery if sensitive images arrive in chats.

## What this does not protect against

- **An unsafe contact or infected phone**: Even the best messenger cannot protect messages if the other person takes screenshots, forwards them, or has [spyware](spyware.md) on their phone.
- **Blocked networks**: If a government blocks Signal or SimpleX directly, you may also need [censorship circumvention](censorship-and-circumvention.md) tools such as a trusted VPN, Tor, or Signal TLS proxies.
- **Unencrypted backups**: Turning on plain iCloud or Google Drive chat backups exposes message history even on E2EE apps.

## If it already happened

If you realised you shared sensitive information in an unencrypted messenger (like SMS or a standard Telegram chat), or if your messenger account was taken over:

1. **Move ongoing sensitive discussions immediately** to an end-to-end encrypted app with disappearing messages enabled.
2. **Delete sensitive messages from both sides** where the platform allows it (recognising that server logs or the other person's device may still retain copies).
3. **If your messenger account was hijacked**, re-verify your number, set a Registration Lock PIN, terminate unfamiliar Linked Devices, and warn your contacts not to trust recent messages or money requests from your account (see [impersonation and urgency](impersonation-and-urgency.md)).

## Sources

- [Privacy Guides — Real-Time Communication](https://www.privacyguides.org/en/real-time-communication) (checked 2026-12-08)
- [Electronic Frontier Foundation — Surveillance Self-Defense: Communicating with Others](https://ssd.eff.org/) (checked 2026-12-08)
- [Signal Support — Registration Lock and Usernames](https://support.signal.org/) (checked 2026-12-08)
