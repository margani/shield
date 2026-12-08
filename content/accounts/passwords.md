---
title: Passwords
description: Why unique passwords matter more than clever rules, how to use a password manager, and how to pick a strong master passphrase.
lastChecked: 2026-12-08
---

## In short

Every important account needs a long, random, unique password—not a clever variation of one word you reuse everywhere. Use a reputable, open-source password manager to generate and remember them for you, and protect that manager with a memorable multi-word master passphrase that you never use anywhere else.

## Why it matters

Many password compromises do not happen because someone guesses your birthday. They happen because a website you signed up for years ago gets breached, its password list leaks online, and automated bots try those exact email-and-password pairs on banks, email providers, and shopping sites ("credential stuffing").

If you reuse the same password—or even a predictable pattern like `MyPass2024!` and `MyPass2025!`—one forgotten forum breach hands attackers the keys to your primary email and money. NIST's current SP 800-63B also tells services not to force periodic password changes or impose composition rules such as a required mix of character types, and to allow password managers and autofill; such rules push people into predictable habits instead of genuinely long, unique secrets.

## What to do

### 1. Use a password manager

Do not rely on your memory or a plain text file. Choose an open-source password manager that encrypts your vault so the company cannot read it:

- **Cloud-synced**: **Bitwarden** (or **Proton Pass**) works across phones and computers. Bitwarden encrypts your data on your device before anything is sent to its servers, and Privacy Guides describes Proton Pass as end-to-end encrypted. Autofill also helps against fake login pages, because password managers generally only fill passwords on the real website.
- **Local-only**: **KeePassXC** (on desktop, paired with compatible KeePass apps on mobile such as KeePassDX on Android or KeePassium on iOS) keeps your encrypted database file purely on your devices if you do not want your vault stored on any cloud server.

Built-in browser password managers are convenient, but they are not all equal: Privacy Guides notes that Microsoft Edge's password manager has no end-to-end encryption, Google's offers it as an option, and Apple's uses it by default. If you use one, turn on end-to-end encryption where it is offered and do not leave your computer unlocked for others.

### 2. Create a strong master passphrase

The only password you need to memorise is the one that unlocks your password manager (plus your device unlock code and your primary email). Use the **Diceware / random-words method**:

- Pick **at least six unrelated random words**, as the EFF recommends for a password manager's passphrase (for example, chosen with dice from the EFF word list, not a famous quote or song lyric).
- Length beats tricky symbols: `correct-staple-river-lantern-glass-orbit` is far harder to crack and far easier to type accurately than `P@ssw0rd!23`.
- Never reuse your master passphrase on any website. Write it on paper stored safely at home if you worry about forgetting it—not in an unencrypted note on your phone.

### 3. Fix your most critical accounts first

You do not need to change 200 passwords tonight. Start with the accounts that control everything else:

1. Primary email accounts
2. Banking, payment apps, and crypto wallets
3. Mobile carrier account (to block [SIM-swap attacks](sim-swap-and-phone-fraud.md))
4. Apple Account / Google account (which hold [backups](backups.md) and device locks)
5. Social media and messaging accounts

Turn on [two-step sign-in](two-step-sign-in.md) or [passkeys](passkeys.md) wherever available, and update old reused passwords whenever you log into a site.

## What this does not protect against

- A strong, unique password does **not** stop real-time [phishing](phishing.md) if you type or paste it into a lookalike site yourself (though a password manager's autofill often refuses to fill on the wrong domain).
- It does **not** protect an account if your device is infected with infostealer malware or [spyware](spyware.md) that reads what you type or copies your browser's sign-in cookies: Google says such malware sends all of a browser's authentication cookies to the attacker, which gets around two-step sign-in.
- A password manager cannot stop attackers from guessing weak security questions if a site still uses them; put random generated strings from your manager into security question answers too.

## If it already happened

If you discover a password was exposed in a data breach or used by someone else:

1. **Change the password immediately** on the affected account using a fresh, randomly generated password from your manager.
2. **Change the password on every other site** where you reused that password or a close variation—starting with your primary email and bank.
3. **Sign out of all sessions and devices**, not only the ones you do not recognize, in the account's security settings, so that whoever had the password loses access. Microsoft, for example, offers **Sign out everywhere** under its additional security options for when someone might have unauthorized access; it can take up to 24 hours, and Xbox consoles must be signed out separately.
4. **Enable [two-step sign-in](two-step-sign-in.md)** (avoiding SMS where better options exist) and check [account recovery](account-recovery.md) settings to make sure the attacker did not add their own email, phone number, or forwarding rule.

## Sources

- [Electronic Frontier Foundation — Creating Strong Passwords](https://ssd.eff.org/module/creating-strong-passwords) (checked 2026-12-08)
- [Privacy Guides — The Best Password Managers to Protect Your Privacy and Security](https://www.privacyguides.org/en/passwords/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Top tips for staying secure online: Protect your accounts](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-accounts) (checked 2026-12-08)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-08)
- [Bitwarden — Encryption Protocols](https://bitwarden.com/help/what-encryption-is-used/) (checked 2026-12-08)
- [Google — Fighting cookie theft using device bound sessions (Chromium blog, April 2024)](https://blog.google/chromium/fighting-cookie-theft-using-device/) (checked 2026-12-08)
- [Google Account Help — See devices with account access](https://support.google.com/accounts/answer/3067630) (checked 2026-12-08)
- [Microsoft Support — How to sign out of your Microsoft account everywhere](https://support.microsoft.com/en-gb/topic/8bee7444-6420-4ec1-b26c-40433fbaf9b0) (checked 2026-12-08)
