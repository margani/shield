---
title: Account recovery
description: How to set up recovery options that help you get back in when locked out—without leaving an easy back door for attackers.
lastChecked: 2026-12-08
---

## In short

Account recovery is the emergency exit into your accounts. If it is missing, losing a phone can lock you out of years of email, photos, and banking. If it is sloppy—like an old phone number or a guessable security question—attackers can walk straight through the emergency exit and bypass both your password and your two-step sign-in.

## Why it matters

Strong [passwords](passwords.md), [two-step sign-in](two-step-sign-in.md), and [passkeys](passkeys.md) only protect the front door. In real-world account takeovers, attackers frequently aim for recovery paths instead: hijacking a mobile number via [SIM swapping](sim-swap-and-phone-fraud.md), accessing an abandoned backup email address, or answering public personal questions ("mother's maiden name", "city of birth").

On the flip side, people who lock down security without testing recovery sometimes lock themselves out permanently when a phone breaks or gets stolen. Good recovery balances **availability for you** with **resistance against impersonators**.

## What to do

### 1. Audit your recovery paths on critical accounts

Open the security and recovery settings of your primary email, Apple Account, Google account, password manager, and bank:

- **Remove old phone numbers and old email addresses** you no longer control or check.
- **Never use the same email as both login and recovery**—and make sure your recovery email itself has a unique password and strong 2FA.
- **Avoid SMS recovery where stronger recovery exists**. Where you can choose between a recovery key/code, a trusted recovery contact, or an authenticator app versus SMS, prefer the non-SMS options.

### 2. Save offline recovery keys and backup codes

- **Apple Account**: Consider generating a **28-character Recovery Key** or naming a **Trusted Recovery Contact** (someone you trust in real life) in Settings, depending on whether you are confident you can store a physical key safely.
- **Google account & major services**: Download and store one-time 2FA backup codes, and register a **second FIDO2 security key or passkey** kept safely at home.
- **Encrypted messaging & vaults**: Save your Signal backup recovery key or password manager emergency recovery details safely offline (for instance, printed in a locked drawer—not in plain cloud notes).
- **Security questions**: Never give real answers like your high school or pet's name, which can often be found on social media. Generate random strings in your password manager and save them there.

### 3. Protect your phone number at the carrier

Because many banks and local services still send password-reset codes by SMS, lock your mobile account with a **carrier port-out/account PIN** and enable any SIM-lock/number-lock protection your carrier offers (see [SIM swap and phone fraud](sim-swap-and-phone-fraud.md)).

### 4. Review mail forwarding and connected apps

Even after you change a password, an attacker who briefly got in may leave a hidden **email forwarding rule**, a backup recovery address, or a third-party app token behind to regain access later.

## What this does not protect against

- **If you lose both your primary factor and your recovery key**: Encrypted zero-knowledge providers (such as Bitwarden, Proton, or Signal backups, and Apple with a 28-character Recovery Key enabled) **cannot** reset your vault for you. Good security means nobody else can unlock it either.
- **If a recovery contact is compromised or coerced**: A trusted friend whose own account is breached—or who is pressured by authorities—creates a risk if they hold recovery authority for you.
- **If an attacker already controls your primary email**: Almost every downstream service resets via email; recovering social or bank accounts fails until the primary email itself is clean and secured.

## If it already happened

If you are locked out or believe someone hijacked your account:

1. **Use only official recovery URLs**: Navigate directly to the provider's official domain (never via links in urgent emails or search ads, which are frequently [phishing](phishing.md) traps).
2. **Recover the primary email and phone number first** before trying to reset banks or social media, otherwise the attacker sees every reset email or SMS.
3. **Once back inside, check four places immediately**:
   - Recovery emails and phone numbers (delete any you do not recognise)
   - Registered 2FA devices, passkeys, and active sessions (revoke all)
   - Email filters and auto-forwarding rules (delete unknown rules)
   - Connected OAuth / third-party apps (revoke anything unfamiliar)
4. **Watch out for fake "account recovery experts"**: Anyone online offering paid services to "hack back" or recover locked accounts is running a secondary scam. Only the platform itself can restore an account.

## Sources

- [Electronic Frontier Foundation — Creating Strong Passwords (and recovery basics)](https://ssd.eff.org/module/creating-strong-passwords) (checked 2026-12-08)
- [Apple Support — Set up a recovery key for your Apple Account](https://support.apple.com/) (checked 2026-12-08)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/) (checked 2026-12-08)
- [Federal Trade Commission — Recovering a hacked email or social media account](https://consumer.ftc.gov/) (checked 2026-12-08)
