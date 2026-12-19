---
title: SIM swap and phone fraud
description: How attackers take over your mobile number through your carrier to get your calls and SMS codes, and how to lock down your line.
lastChecked: 2026-12-19
---

## In short

In a **SIM swap**, an attacker tricks or bribes your mobile carrier into moving your number to a SIM card or eSIM (a built-in digital SIM) that they control. Your calls and SMS [two-step sign-in](two-step-sign-in.md) codes then go to them. Protect yourself: **move important accounts off SMS codes**, ask your carrier for a **PIN and a block on SIM changes**, and set a **SIM PIN** on your phone.

## Why it matters

Banks, email providers and chat apps still use SMS codes to check who you are and to reset passwords. Attackers use stolen personal details to fool carrier staff, trick employees with phishing, or pay an insider. Once they hold your number they can reset your email, empty bank or crypto accounts and take over chat apps that have no PIN of their own. The FBI reported losses of more than $68 million from SIM swap complaints in the US in 2021.

## What to do

### 1. Stop relying on SMS for security codes

1. Move your main email, password manager, Apple or Google account and money accounts to **[passkeys](passkeys.md)**, a **FIDO2 security key** or an **authenticator app** ([two-step sign-in](two-step-sign-in.md)). Passkeys and keys also resist fake websites; app codes do not.
2. After the new method works, **turn SMS off** for that account if it lets you. The US cyber agency CISA advises this for people who are likely targets, because SMS remains a way in while it stays on. Set up backup codes or a second key first, so you are not locked out.
3. Remove your phone number as a password-reset shortcut where safer [account recovery](account-recovery.md) is offered.

### 2. Add a PIN inside your chat apps

This stops someone who has only your SMS code from registering your number.

- **Signal:** turn on Registration Lock. iPhone: tap your profile picture, then `Settings > Account`, then switch on Registration Lock. Android: tap your profile picture, then Account.
- **WhatsApp:** Android: `⋮ > Settings > Account > Two-Step Verification`. iPhone: `Settings > Account > Two-Step Verification`.
- **Telegram and others:** look for two-step verification or an account password in the settings.

Write the PIN down or keep it in a password manager. If you forget your Signal PIN with Registration Lock on, you may be locked out for at least seven days. Never give these PINs or codes to anyone, including "support" (see [phishing](phishing.md)).

### 3. Lock your carrier account

- Ask your carrier to **block SIM changes, call forwarding and simultaneous ring** (ringing a second phone at the same time). Options and names differ, and some carriers may not offer them.
- Set a unique **PIN or password on the carrier account**, not a birthday or ID number.
- Protect the carrier's website login with a unique [password](passwords.md), and two-step sign-in that is not SMS if offered.
- Never give your account PIN or password to someone who calls you. Hang up and call the carrier yourself.

### 4. Set a SIM PIN on your phone

A carrier PIN stops someone persuading the company to issue a new SIM. A **SIM PIN** stops someone who takes your physical SIM from using it in another phone for calls, data, or to receive your codes.

1. On iPhone open `Settings > Cellular`, then tap SIM PIN. With two SIMs, choose the number first. On Android the menu differs by maker; search Settings for "SIM lock" or ask your carrier.
2. Enter the carrier's default PIN if asked. **If you do not know it, do not guess.** Apple warns that a wrong guess at the SIM PIN or the PUK (the unlock code) can lock the SIM or eSIM for good, so you need a new one.
3. If the SIM locks after wrong PIN entries, ask your carrier for help; it may be able to give you the PUK code.

### 5. Be careful with calls

- Never dial a code starting with `*` because a stranger asks you to. Criminals use such codes to forward your calls, including verification calls, to themselves.
- Do not trust caller ID. Scammers can fake a bank's, the police's or your carrier's number ([impersonation and urgency](impersonation-and-urgency.md)).

## What this does not protect against

- **Insiders or legal demands**: a carrier PIN does not stop an employee with special access, or an order to the carrier.
- **Eavesdropping**: ordinary calls and SMS may be listened to or recorded by the operator, or by fake cell towers (IMSI catchers). No method stops all of these. Some phones let you turn off 2G, which helps against some ([network surveillance](network-surveillance.md)). For sensitive talk, use [end-to-end encrypted](end-to-end-encryption.md) apps.
- **A phone taken while unlocked**: a SIM PIN does not help.
- **Phishing**: a PIN does not stop you from typing a code into a fake page.

> [!warning] Higher risk
> In some countries a phone number is linked to your identity, and authorities may get data from carriers. A SIM PIN does not change that. See [network surveillance](network-surveillance.md).

## If it already happened

The usual sign is that your phone **suddenly loses service**, sometimes with a message that your SIM was activated elsewhere.

1. **Call your carrier from another phone**, or visit a shop with ID. Say your number was swapped, and ask them to take it back.
2. **At the same time, from a safe computer**, secure your **email** first, then **bank** accounts: change passwords, sign out all sessions, and ask your bank to watch for or stop transfers.
3. **Check your chat apps** and register again with your PIN. Warn contacts another way.
4. **Check for call forwarding, new eSIMs and email forwarding rules** and remove them.
5. **Report it** to your local police and, where one exists, your national cybercrime service. In the US use [IdentityTheft.gov](https://www.identitytheft.gov/) and [ic3.gov](https://www.ic3.gov/).

## Sources

- [FBI IC3 — Criminals increasing SIM swap schemes](https://www.ic3.gov/PSA/2022/PSA220208) (checked 2026-12-19)
- [FBI IC3 — Cyber criminals target victims using social engineering techniques](https://www.ic3.gov/PSA/2024/PSA240411) (checked 2026-12-19)
- [CISA — Mobile Communications Best Practice Guidance](https://www.cisa.gov/sites/default/files/2024-12/guidance-mobile-communications-best-practices.pdf) (checked 2026-12-19)
- [US Federal Trade Commission — SIM swap scams: how to protect yourself](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) (checked 2026-12-19)
- [US Federal Trade Commission — Phone scams](https://consumer.ftc.gov/articles/phone-scams) (checked 2026-12-19)
- [Apple Support — Turn on a SIM PIN for your iPhone or iPad](https://support.apple.com/en-us/118228) (checked 2026-12-19)
- [Apple Support — If you forgot or don't know your SIM PIN](https://support.apple.com/en-us/150214) (checked 2026-12-19)
- [Electronic Frontier Foundation — The problem with mobile phones](https://ssd.eff.org/module/problem-mobile-phones) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use WhatsApp](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-19)
