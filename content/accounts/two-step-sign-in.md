---
title: Two-step sign-in
description: How two-factor authentication protects accounts when passwords leak, and why authenticator apps and security keys beat SMS codes.
lastChecked: 2026-12-08
---

## In short

Two-step sign-in (also called two-factor authentication or 2FA) requires a second proof of identity after your password—usually a code from an app or a tap on a hardware security key. Even if a password leaks, attackers still hit a locked door, provided you avoid relying solely on SMS text messages whenever stronger options exist.

## Why it matters

Passwords alone fail regularly through data breaches, reuse, and credential-stuffing bots. Turning on 2FA blocks the vast majority of automated account takeovers because knowing your password is no longer enough to sign in from a new device.

However, **not all 2FA methods offer the same protection**. Both NIST (SP 800-63B) and CISA distinguish between standard methods—like SMS codes, emails, and six-digit app codes—and phishing-resistant methods like FIDO2 security keys or [passkeys](passkeys.md). Understanding the ladder of strength helps you pick the safest option each service offers.

## What to do

### Choose the strongest method a site supports

Think of 2FA methods as a hierarchy from strongest to weakest:

1. **Hardware security keys (FIDO2 / WebAuthn)** or **[passkeys](passkeys.md)**: A physical USB/NFC key (such as a YubiKey or Nitrokey) or device passkey proves cryptographically that you are on the real website. It refuses to respond on a fake [phishing](phishing.md) domain. Recommended for primary email, password managers, and anyone facing higher risk.
2. **Authenticator apps (TOTP)**: Open-source apps like **Ente Auth**, **Aegis Authenticator** (Android), or **2FAS** generate six-digit codes offline every 30 seconds. They are far safer than SMS because a [SIM swap](sim-swap-and-phone-fraud.md) or telecom interception cannot steal them. Keep encrypted backups of your TOTP seeds.
3. **App push prompts**: Better than SMS if they show the login location and require entering a matching number ("number matching"), which slows down prompt-bombing attacks.
4. **SMS text messages or voice calls**: Better than having no 2FA at all, especially for banks that offer nothing else—but vulnerable to SIM swapping, phone number hijacking, and network interception. Never make SMS your only protection on email or social accounts if an app or security key is available.

### Protect your recovery codes

When you enable 2FA, most services give you **one-time backup codes**. If you lose your phone or security key without those codes, you can lock yourself out permanently. Store backup codes inside your encrypted [password manager](passwords.md) (or printed on paper in a safe place at home)—never in an unencrypted screenshot or cloud note.

### Turn it on for your core accounts first

Enable 2FA today on:

- Your primary email and any backup recovery email
- Your password manager
- Your Apple Account or Google account
- Banking, payment, and mobile carrier accounts
- Messaging and social media profiles

## What this does not protect against

- **Real-time phishing (AiTM)**: If you type an SMS code or six-digit authenticator app code into a convincing fake login page, the attacker's server can relay it to the real site within seconds. Only FIDO2 security keys and passkeys cryptographically resist this.
- **Stolen session cookies or malware**: Once you are signed in, malware or [spyware](spyware.md) on your device can steal the active browser session token without triggering 2FA again.
- **Account recovery bypasses**: Attackers can bypass 2FA if your [account recovery](account-recovery.md) methods (such as a forgotten recovery phone number or weak carrier PIN) are easier to hijack than your main login.

## If it already happened

If you receive unexpected 2FA codes or push prompts you did not trigger:

1. **Deny the request immediately**—never approve an unexpected login prompt just to make notifications stop ("MFA fatigue").
2. **Change that account's password right away**: an unexpected code usually means someone already has your password.
3. **Check active sessions and connected apps** in the account's security settings and sign out everywhere.
4. **If your phone loses signal unexpectedly** while 2FA alerts appear, contact your carrier immediately to check for a [SIM-swap attack](sim-swap-and-phone-fraud.md).

## Sources

- [Privacy Guides — Multi-Factor Authentication](https://www.privacyguides.org/en/multi-factor-authentication) (checked 2026-12-08)
- [NIST SP 800-63B-4 — Digital Identity Guidelines: Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-08)
- [FIDO Alliance — FIDO Authentication](https://fidoalliance.org/) (checked 2026-12-08)
