---
title: Phishing
description: How deceptive emails, texts, and lookalike login pages steal passwords and 2FA codes—and the technical habits that actually stop them.
lastChecked: 2026-12-08
---

## In short

Phishing uses fake emails, texts, or chat messages to trick you into handing over passwords, [two-step sign-in](two-step-sign-in.md) codes, or card details on a lookalike website. Relying only on "spotting typos" fails against modern, fluent scams. Protect yourself by **never clicking login links in messages**, using a **password manager's autofill** or **[passkeys](passkeys.md) / FIDO2 security keys**, and checking domains independently.

## Why it matters

Phishing is the single most common entry point for both everyday fraud and targeted surveillance against journalists and activists. Modern phishing kits do not look broken or poorly spelled—they clone real bank, postal, Apple, Google, or Telegram login pages down to the pixel, and **adversary-in-the-middle (AiTM)** proxies even relay your six-digit SMS or authenticator code to the real service in real time.

## What to do

### 1. Break the link-clicking habit

- **Never sign in from a link in an email, SMS, or chat message**, even if it warns *"Your account will be suspended in 2 hours"* or *"Unpaid customs fee"*. Open your browser and type the official address yourself, or use your saved bookmark or official app.
- **Ignore urgent Google/search ads for banks or software**: scammers buy top search ads pointing to lookalike domains.

### 2. Use tools that verify the real domain for you

Human eyes easily miss lookalike domains (`paypa1.com`, `micros0ft-login.com`, or extra subdomains like `bank.example.attacker.com`). Let software check the domain instead:

- **[Passkeys](passkeys.md) and FIDO2 hardware keys**: Cryptographically bound to the real domain—they simply refuse to sign into a phishing site, even if it looks identical.
- **Password manager autofill**: Bitwarden, KeePassXC, or built-in OS managers will not offer your saved password on a fake domain. If autofill stays blank on a site you think you know, stop immediately and check the URL bar carefully.

### 3. Watch for common phishing hooks

- **Fake security alerts**: "Your account was accessed from another country" or "Apple Find My located your lost phone" ([lost or stolen device](lost-or-stolen-device.md)).
- **Delivery, customs, and government fines**: Tiny fee requests (`\$2` delivery redelivery) designed to steal card numbers.
- **Fake Telegram / WhatsApp / Google login pages**: Messages claiming *"Vote for my friend"* or *"Confirm your account or it will be deleted"* that ask for your phone number and login verification code.
- **OAuth / app-consent phishing**: Fake "Sign in with Google/Microsoft" prompts asking permission to read your mail or manage contacts instead of stealing a password.

## What this does not protect against

- **If you manually copy-paste your password and 6-digit TOTP/SMS code** onto a fake site because you disabled or ignored autofill, an attacker's live proxy can still log in.
- **Compromised legitimate accounts**: If a friend's real email or Telegram account was already hijacked, a phishing link coming from their genuine address looks trustworthy—always verify unexpected links or attachments out of band ([impersonation and urgency](impersonation-and-urgency.md)).
- **Malicious attachments**: Some phishing messages do not steal passwords at all; they attach poisoned PDFs, Word macros, or fake installers (see [malicious apps and files](malicious-apps-and-files.md)).

## If it already happened

If you entered your password, 2FA code, or card details on a suspicious page:

1. **Change the password immediately on the real website** (opened from your bookmark or typed directly).
2. **Revoke all active sessions and connected third-party apps** inside that account's security settings—not just changing the password, because stolen session cookies can stay valid briefly.
3. **If you reused that password anywhere else**, change it on every other account too (see [passwords](passwords.md)).
4. **If you entered bank or card details**, call your bank immediately using the number on the back of your card to freeze the card and dispute transactions.
5. **If you were targeted as part of activist, NGO, or journalistic work**, save screenshots/headers (without clicking again) and contact [Access Now's Digital Security Helpline](https://www.accessnow.org/help/).

## Sources

- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-08)
- [Cybersecurity and Infrastructure Security Agency (CISA) — Phishing Guidance](https://www.cisa.gov/) (checked 2026-12-08)
- [Federal Trade Commission — How to Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Phishing: how to spot and report scams](https://www.ncsc.gov.uk/) (checked 2026-12-08)
