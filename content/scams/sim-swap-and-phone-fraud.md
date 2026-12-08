---
title: SIM swap and phone fraud
description: How attackers hijack your mobile number via your carrier to intercept calls and SMS codes, and how to lock down your line.
lastChecked: 2026-12-08
---

## In short

In a **SIM swap**, an attacker tricks or bribes your mobile carrier into moving your phone number onto a SIM card or eSIM they control. Suddenly your phone loses signal while your calls and SMS [two-step sign-in](two-step-sign-in.md) codes go to the attacker. Protect yourself by **moving important accounts off SMS 2FA**, setting a **carrier account PIN / port-out lock**, and setting a **SIM PIN** on your physical card.

## Why it matters

Phone numbers were never designed to be secure identity tokens, yet banks, email providers, and messaging apps still use SMS codes to verify logins and reset passwords. Because attackers can buy leaked personal details from data breaches or bribe/phish carrier support staff, hijacking a phone number lets criminals reset your email, drain bank or crypto accounts, and hijack messengers that lack a registration PIN.

## What to do

### 1. Stop relying on SMS for security codes

- Switch your primary email, password manager, Apple/Google account, and financial accounts from SMS 2FA to an **authenticator app**, **[passkeys](passkeys.md)**, or **FIDO2 hardware keys** (see [two-step sign-in](two-step-sign-in.md)).
- Remove your mobile number as a password-reset shortcut wherever an account allows stronger [account recovery](account-recovery.md) options.
- Enable a **Registration Lock / Two-Step PIN** inside Signal, WhatsApp, and Telegram so a hijacked SMS code alone cannot take over your chats.

### 2. Lock your carrier account against port-out and SIM swaps

- Contact your mobile carrier (or check your carrier app/portal) and enable **Number Lock / Port-Out Protection / SIM Protection**.
- Set a strong, unique **carrier account PIN or passphrase** (not your birthday or last 4 digits of your national ID) required before anyone can issue a replacement SIM, convert to eSIM, or transfer your number to another carrier.
- Secure your carrier's online login itself with a unique [password](passwords.md) and non-SMS 2FA if offered.

### 3. Set a SIM PIN on the phone

A **carrier PIN** stops someone from convincing the phone company to issue a new SIM. A **SIM PIN** on your phone stops a thief who steals your device from pulling out your physical SIM and putting it into another unlocked phone to read SMS codes. Do not lose the PUK code that comes with your SIM card.

### 4. Be cautious with call forwarding and caller ID

- Never dial unknown MMI/USSD codes (such as `*21*...` or `#...#`) sent by strangers claiming to "fix network speed" or "claim a prize"—those codes can silently forward your calls and verification calls to a scammer's line.
- Do not trust caller ID alone: scammers spoof bank, police, and carrier phone numbers easily (see [impersonation and urgency](impersonation-and-urgency.md)).

## What this does not protect against

- **Insider threats or corrupt/forced telecom access**: A carrier PIN stops opportunistic social engineering, not a telecom insider with privileged tools or a legal/state order forcing a SIM reissue at the network level.
- **SS7 / cellular interception**: Even without swapping your SIM, sophisticated actors can intercept unencrypted SMS routing or use fake cell towers ([network surveillance](network-surveillance.md)). That is why high-risk users should never rely on SMS for sensitive authentication or calls.
- **Losing your phone unlocked**: Neither a SIM PIN nor a port-out lock stops someone who has your unlocked phone in hand.

## If it already happened

The classic sign of a SIM swap is your phone suddenly showing **"No Service" / "SOS Only"** while Wi-Fi still works, often paired with unexpected password-reset emails:

1. **Call your mobile carrier immediately from another phone** (or visit a physical store with ID) to report an unauthorised SIM swap, freeze the line, and reclaim your number.
2. **Simultaneously, from a clean computer on Wi-Fi**, secure your **primary email** and **bank accounts** first: change passwords, revoke sessions, and notify your bank to block transfers.
3. **Check your messengers** (Signal, WhatsApp, Telegram) for re-registration alerts and reclaim your account with your PIN.
4. **Check email and carrier settings** for newly added call forwarding, eSIM activations, or mail forwarding rules, and file official fraud reports with your local authorities (for instance, in the US via [IdentityTheft.gov](https://www.identitytheft.gov/) and [ic3.gov](https://www.ic3.gov/)).

## Sources

- [Federal Communications Commission (FCC) — Cell Phone Fraud and SIM Swapping](https://www.fcc.gov/) (checked 2026-12-08)
- [Federal Trade Commission (FTC) — SIM Swap Scams and Identity Theft](https://consumer.ftc.gov/) (checked 2026-12-08)
- [IdentityTheft.gov — Federal Identity Theft Recovery](https://www.identitytheft.gov/) (checked 2026-12-08)
- [FBI Internet Crime Complaint Center (IC3)](https://www.ic3.gov/) (checked 2026-12-08)
