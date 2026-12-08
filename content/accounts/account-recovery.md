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
- **Use a different address for recovery than the one you sign in with**: Google asks for an address you use regularly but not the one you sign in to your Google Account with. Protect that recovery email with its own unique password and [two-step sign-in](two-step-sign-in.md), since whoever controls it can help reset your account.
- **Avoid SMS recovery where stronger recovery exists**. Where you can choose between a recovery key/code, a trusted recovery contact, or an authenticator app versus SMS, prefer the non-SMS options.

### 2. Save offline recovery keys and backup codes

- **Apple Account**: Consider setting up a **28-character recovery key** or a **recovery contact** (someone you trust in real life) on iPhone under Settings > [your name] > Sign-In & Security, depending on whether you are confident you can store a physical key safely. Apple warns that a recovery key turns off its standard account recovery: if you lose the key and your trusted devices, you can be locked out permanently. A recovery contact gets no access to your account; they can only give you a code to enter on your own device.
- **Google account & major services**: Download and store one-time 2FA backup codes. If you use a security key, Google suggests getting an **extra key** that you keep in a safe place; without another second step, recovering an account after losing the key can take Google 3-5 business days.
- **Encrypted messaging & vaults**: Save your Signal Secure Backups recovery key (a 64-character key that Signal cannot recover for you) or password manager emergency recovery details safely offline (for instance, printed in a locked drawer—not in plain cloud notes).
- **Security questions**: Never give real answers like your high school or pet's name, which can often be found on social media. Generate random strings in your password manager and save them there.

### 3. Protect your phone number at the carrier

Because many banks and local services still send password-reset codes by SMS, the FTC advises setting up a **PIN or password on your mobile carrier account** to help protect it from unauthorised changes; your carrier's website explains how (see [SIM swap and phone fraud](sim-swap-and-phone-fraud.md)).

### 4. Review mail forwarding and connected apps

Even after you change a password, an attacker who briefly got in may leave a hidden **email forwarding rule**, a backup recovery address, or a third-party app token behind to regain access later.

## What this does not protect against

- **If you lose both your primary factor and your recovery key**: Services that encrypt your data with keys only you hold (such as Bitwarden, Signal Secure Backups, and an Apple Account with a recovery key turned on) **cannot** unlock it for you. Good security means nobody else can unlock it either.
- **If a recovery contact is compromised or coerced**: A recovery contact cannot get into your account alone, but the code they can give out is one step towards resetting it; a friend whose own phone is breached, or who is pressured by authorities, adds risk. Choose people whose devices are secure.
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
4. **Watch out for fake "account recovery experts"**: The US Better Business Bureau warns of fake account recovery services that answer people's public posts, and says you should never have to pay to recover your accounts. Use only the platform's own recovery process.

## Sources

- [Electronic Frontier Foundation — Creating Strong Passwords](https://ssd.eff.org/module/creating-strong-passwords) (checked 2026-12-08)
- [Apple Support — Set up a recovery key for your Apple Account](https://support.apple.com/en-us/109345) (checked 2026-12-08)
- [Apple Support — Set up a recovery contact for your Apple Account](https://support.apple.com/en-us/102641) (checked 2026-12-08)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) (checked 2026-12-08)
- [Federal Trade Commission — How To Recover Your Hacked Email or Social Media Account](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account) (checked 2026-12-08)
- [Signal — Introducing Signal Secure Backups](https://signal.org/blog/introducing-secure-backups/) (checked 2026-12-08)
- [Bitwarden — Encryption Protocols](https://bitwarden.com/help/what-encryption-is-used/) (checked 2026-12-08)
- [BBB — Scam Alert: Think twice before you message! Fake customer service accounts are targeting social media users](https://www.bbb.org/article/news-releases/31443-bbb-scam-alert-think-twice-before-you-message-fake-customer-service-accounts-are-targeting-social-media-users) (checked 2026-12-08)
- [Google Account Help — Set up recovery options](https://support.google.com/accounts/answer/183723) (checked 2026-12-08)
- [Google Account Help — Use a security key for 2-Step Verification](https://support.google.com/accounts/answer/6103523) (checked 2026-12-08)
- [US Federal Trade Commission — SIM swap scams: how to protect yourself](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) (checked 2026-12-08)
