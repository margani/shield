---
title: Two-step sign-in
description: How two-factor authentication protects accounts when passwords leak, and why authenticator apps and security keys beat SMS codes.
lastChecked: 2026-12-08
---

## In short

Two-step sign-in (also called two-factor authentication or 2FA) requires a second proof of identity after your password—usually a code from an app or a tap on a hardware security key. Even if a password leaks, attackers still hit a locked door, provided you avoid relying solely on SMS text messages whenever stronger options exist.

## Why it matters

Passwords alone fail regularly through data breaches, reuse, and credential-stuffing bots. Turning on 2FA means that knowing your password is no longer enough: someone who has it still cannot sign in without the second factor.

However, **not all 2FA methods offer the same protection**. Both NIST (SP 800-63B) and the US Cybersecurity and Infrastructure Security Agency (CISA) distinguish between standard methods—like SMS codes, emails, and six-digit app codes—and phishing-resistant methods like FIDO2 security keys or [passkeys](passkeys.md). Understanding the ladder of strength helps you pick the safest option each service offers.

## What to do

### Choose the strongest method a site supports

Think of 2FA methods as a hierarchy from strongest to weakest:

1. **Hardware security keys (FIDO2 / WebAuthn)** or **[passkeys](passkeys.md)**: A physical USB/NFC key (such as a YubiKey or Nitrokey) or device passkey proves cryptographically that you are on the real website. It refuses to respond on a fake [phishing](phishing.md) domain. CISA calls this kind of phishing-resistant sign-in the gold standard. Recommended for primary email, password managers, and anyone facing higher risk.
2. **Authenticator apps (TOTP)**: Free, open-source apps like **Ente Auth** or **Aegis Authenticator** (Android only) generate short-lived six-digit codes on your phone. They are safer than SMS because a [SIM swap](sim-swap-and-phone-fraud.md) or interception of the phone network cannot steal them, but you can still be tricked into typing a code into a fake site. Keep an encrypted backup of your codes (Aegis can export them; Ente Auth can sync them end-to-end encrypted).
3. **App push prompts**: Better than SMS, because a SIM swap does not reach them. Prompts that make you type a number shown on the login screen ("number matching") resist prompt-bombing; plain "Approve?" prompts do not.
4. **SMS text messages or voice calls**: Better than having no 2FA at all, especially for banks that offer nothing else—but CISA lists them as vulnerable to phishing, SIM swapping, and interception through weaknesses in the phone network (SS7), and calls them a last resort. Never make SMS your only protection on email or social accounts if an app or security key is available.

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

- **Real-time phishing (AiTM)**: If you type an SMS code or six-digit authenticator app code into a convincing fake login page, the attacker's server can relay it to the real site within seconds. CISA notes that the only widely available phishing-resistant method is FIDO/WebAuthn, which is what security keys and passkeys use.
- **Stolen session cookies or malware**: Once you are signed in, malware or [spyware](spyware.md) on your device can steal the active browser session token without triggering 2FA again.
- **Account recovery bypasses**: Attackers can bypass 2FA if your [account recovery](account-recovery.md) methods (such as a forgotten recovery phone number or weak carrier PIN) are easier to hijack than your main login.

## If it already happened

If you receive unexpected 2FA codes or push prompts you did not trigger:

1. **Deny the request immediately**—never approve an unexpected login prompt just to make notifications stop ("MFA fatigue").
2. **Change that account's password right away**: an unexpected code usually means someone already has your password.
3. **Check active sessions and connected apps** in the account's security settings and sign out everywhere.
4. **If your phone loses signal unexpectedly** while 2FA alerts appear, contact your carrier immediately to check for a [SIM-swap attack](sim-swap-and-phone-fraud.md).

## Sources

- [Privacy Guides — Multifactor Authentication](https://www.privacyguides.org/en/multi-factor-authentication/) (checked 2026-12-08)
- [Privacy Guides — Security Keys](https://www.privacyguides.org/en/security-keys/) (checked 2026-12-08)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-08)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-08)
