---
title: Phishing
description: How deceptive emails, texts, and lookalike login pages steal passwords and 2FA codes—and the technical habits that actually stop them.
lastChecked: 2026-12-08
---

## In short

Phishing uses fake emails, texts, or chat messages to trick you into handing over passwords, [two-step sign-in](two-step-sign-in.md) codes, or card details on a lookalike website. Relying only on "spotting typos" fails against modern, fluent scams. Protect yourself by **never clicking login links in messages**, using a **password manager's autofill** or **[passkeys](passkeys.md) / FIDO2 security keys**, and checking domains independently.

## Why it matters

Phishing is a common way into accounts, used both in everyday fraud and in targeted attacks. Modern phishing messages do not have to look broken or poorly spelled—messages written with AI tools can have flawless grammar—and **adversary-in-the-middle (AiTM)** phishing sites act as a proxy to the real service, so they can capture your password and the session that your one-time code unlocks, in real time.

## What to do

### 1. Break the link-clicking habit

- **Never sign in from a link in an email, SMS, or chat message**, even if it warns *"Your account will be suspended in 2 hours"* or *"Unpaid customs fee"*. Open your browser and type the official address yourself, or use your saved bookmark or official app.
- **Ignore urgent Google/search ads for banks or software**: scammers buy top search ads pointing to lookalike domains.

### 2. Use tools that verify the real domain for you

Human eyes easily miss lookalike addresses: Microsoft warns that phishers change an address so it is similar enough to a real one but has added numbers or changed letters, and that a link's displayed text may not match where it really goes. Web addresses are faked the same way: CISA warns that a malicious website may look identical to a legitimate one while its address uses a variation in spelling or a different domain (for example .com instead of .net). Let software check the domain instead:

- **[Passkeys](passkeys.md) and FIDO2 hardware keys**: Cryptographically bound to the real domain—they simply refuse to sign into a phishing site, even if it looks identical.
- **Password manager autofill**: A password manager will not offer your saved password on a fake domain. If autofill stays blank on a site you think you know, stop and check the URL bar carefully. Its limit: legitimate sites sometimes change their login pages, which can also stop autofill, so a blank field is a reason to check, not proof of phishing.

### 3. Watch for common phishing hooks

- **Fake security alerts**: messages saying someone noticed suspicious activity or log-in attempts on your account.
- **Payment and invoice tricks**: an invoice you don't recognise, or a link to "make a payment" or confirm your card or personal details.
- **Requests for a login or verification code**: a message or caller asking you to send back the code you were just texted. Anyone who asks for it is trying to sign in as you.
- **OAuth / app-consent phishing**: a real-looking app asks permission to read your mail or other data instead of stealing a password.

## What this does not protect against

- **If you manually copy-paste your password and 6-digit TOTP/SMS code** onto a fake site because you disabled or ignored autofill, an attacker's live proxy can still log in.
- **Compromised legitimate accounts**: If a friend's real email or Telegram account was already hijacked, a phishing link coming from their genuine address looks trustworthy—always verify unexpected links or attachments out of band ([impersonation and urgency](impersonation-and-urgency.md)).
- **Malicious attachments**: Some phishing messages do not steal passwords at all; they attach booby-trapped documents, Office files with macros, or fake installers (see [malicious apps and files](malicious-apps-and-files.md)).

## If it already happened

If you entered your password, 2FA code, or card details on a suspicious page:

1. **Change the password immediately on the real website** (opened from your bookmark or typed directly).
2. **Revoke all active sessions and connected third-party apps** inside that account's security settings—not just changing the password, because a stolen session cookie can keep the attacker signed in.
3. **If you reused that password anywhere else**, change it on every other account too (see [passwords](passwords.md)).
4. **If you entered bank or card details**, call your bank immediately using the number on the back of your card to freeze the card and dispute transactions.
5. **If you were targeted as part of activist, NGO, or journalistic work**, save screenshots/headers (without clicking again) and contact [Access Now's Digital Security Helpline](https://www.accessnow.org/help/).

## Sources

- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks (Surveillance Self-Defense)](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-08)
- [Cybersecurity and Infrastructure Security Agency (CISA) — Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing) (checked 2026-12-08)
- [Federal Trade Commission — How To Recognize and Avoid Phishing Scams](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams) (checked 2026-12-08)
- [Federal Trade Commission — Got a call about fraud activity on your bank account? It could be a scammer](https://consumer.ftc.gov/consumer-alerts/2024/06/got-call-about-fraud-activity-your-bank-account-it-could-be-scammer) (checked 2026-12-08)
- [UK National Cyber Security Centre — How to spot a scam email, text message or call](https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams) (checked 2026-12-08)
- [FBI Internet Crime Complaint Center (IC3) — Cyber Criminals Impersonating Brands Using Search Engine Advertisement Services to Defraud Users](https://www.ic3.gov/PSA/2022/PSA221221) (checked 2026-12-08)
- [Microsoft Security Blog — From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/) (checked 2026-12-08)
- [Microsoft Learn — Protect against consent phishing](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
- [Microsoft Learn — How to protect against phishing attacks](https://learn.microsoft.com/en-us/defender-endpoint/malware/phishing) (checked 2026-12-08)
- [CISA — Avoiding Social Engineering and Phishing Attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks) (checked 2026-12-08)
