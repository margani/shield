---
title: SIM swap and phone fraud
description: How attackers hijack your mobile number via your carrier to intercept calls and SMS codes, and how to lock down your line.
lastChecked: 2026-12-08
---

## In short

In a **SIM swap**, an attacker tricks or bribes your mobile carrier into moving your phone number onto a SIM card or eSIM they control. Suddenly your phone loses signal while your calls and SMS [two-step sign-in](two-step-sign-in.md) codes go to the attacker. Protect yourself by **moving important accounts off SMS 2FA**, putting a **PIN or password on your carrier account** and asking the carrier to **block SIM changes**, and setting a **SIM PIN** on your physical card.

## Why it matters

Phone numbers were never designed to be secure identity tokens, yet banks, email providers, and messaging apps still use SMS codes to verify logins and reset passwords. Because attackers use stolen personal details to fool carrier support staff, phish carrier employees, or work with insiders at the carrier, hijacking a phone number lets criminals reset your email, drain bank or crypto accounts, and hijack messengers that lack a registration PIN.

## What to do

### 1. Stop relying on SMS for security codes

- Switch your primary email, password manager, Apple/Google account, and financial accounts from SMS 2FA to an **authenticator app**, **[passkeys](passkeys.md)**, or **FIDO2 hardware keys** (see [two-step sign-in](two-step-sign-in.md)).
- Remove your mobile number as a password-reset shortcut wherever an account allows stronger [account recovery](account-recovery.md) options.
- Enable a **Registration Lock / Two-Step PIN** inside Signal, WhatsApp, and Telegram so a hijacked SMS code alone cannot take over your chats.

### 2. Lock your carrier account against port-out and SIM swaps

- Contact your mobile carrier and ask it to **disable or block SIM card changes, call forwarding, and simultaneous ring** on your line (names and options differ between carriers).
- Set a strong, unique **PIN or password on your carrier account** (not your birthday or last 4 digits of your national ID) to help protect it from changes made by someone else.
- Secure your carrier's online login itself with a unique [password](passwords.md) and non-SMS 2FA if offered.

### 3. Set a SIM PIN on the phone

A **carrier PIN** stops someone from convincing the phone company to issue a new SIM. A **SIM PIN** on your phone stops someone who takes your physical SIM from using it in another phone for calls or cellular data—and so from receiving your SMS codes. If you forget the SIM PIN, do not guess: wrong tries lock the SIM, and entering the PUK code wrongly can lock it permanently. Your carrier can help.

### 4. Be cautious with call forwarding and caller ID

- Never dial a code that begins with an asterisk (`*`) because a stranger asked you to—criminals use such codes to turn on call forwarding or simultaneous ring, so your calls and verification calls also reach them.
- Do not trust caller ID alone: scammers spoof bank, police, and carrier phone numbers easily (see [impersonation and urgency](impersonation-and-urgency.md)).

## What this does not protect against

- **Insider threats or corrupt/forced telecom access**: A carrier PIN stops opportunistic social engineering, not a telecom insider with privileged access.
- **Cellular interception**: Even without swapping your SIM, attackers with the right equipment can use fake cell towers (IMSI catchers) or intercept phone traffic over the air ([network surveillance](network-surveillance.md)). That is why high-risk users should never rely on SMS for sensitive authentication or calls.
- **Losing your phone unlocked**: Neither a SIM PIN nor a port-out lock stops someone who has your unlocked phone in hand.

## If it already happened

The classic sign of a SIM swap is your phone **suddenly losing service**, sometimes with a message from your carrier that your SIM was activated on a new device:

1. **Call your mobile carrier immediately from another phone** (or visit a physical store with ID) to report an unauthorised SIM swap, freeze the line, and reclaim your number.
2. **Simultaneously, from a clean computer on Wi-Fi**, secure your **primary email** and **bank accounts** first: change passwords, revoke sessions, and notify your bank to block transfers.
3. **Check your messengers** (Signal, WhatsApp, Telegram) for re-registration alerts and reclaim your account with your PIN.
4. **Check email and carrier settings** for newly added call forwarding, eSIM activations, or mail forwarding rules, and file official fraud reports with your local authorities (for instance, in the US via [IdentityTheft.gov](https://www.identitytheft.gov/) and [ic3.gov](https://www.ic3.gov/)).

## Sources

- [FBI Internet Crime Complaint Center (IC3) — Criminals Increasing SIM Swap Schemes to Steal Millions of Dollars from US Public](https://www.ic3.gov/PSA/2022/PSA220208) (checked 2026-12-08)
- [FBI Internet Crime Complaint Center (IC3) — Cyber Criminals Target Victims Using Social Engineering Techniques](https://www.ic3.gov/PSA/2024/PSA240411) (checked 2026-12-08)
- [Federal Trade Commission (FTC) — SIM Swap Scams: How to Protect Yourself](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) (checked 2026-12-08)
- [Federal Trade Commission (FTC) — Phone Scams](https://consumer.ftc.gov/articles/phone-scams) (checked 2026-12-08)
- [Apple Support — Use a SIM PIN for your iPhone or iPad](https://support.apple.com/en-us/HT201529) (checked 2026-12-08)
- [Electronic Frontier Foundation — The Problem with Mobile Phones (Surveillance Self-Defense)](https://ssd.eff.org/module/problem-mobile-phones) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-08)
