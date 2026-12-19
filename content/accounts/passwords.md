---
title: Passwords
description: Why unique passwords matter more than clever rules, how to use a password manager, and how to pick a strong master passphrase.
lastChecked: 2026-12-19
---

## In short

Every important account needs its own long, random password, not a variation of one word you use everywhere. Let a password manager create and remember them, and protect it with a passphrase of several random words that you use nowhere else.

## Why it matters

Passwords often leak because a website you joined years ago is broken into. Attackers then try the same email and password on banks, email providers and shops. This is called "credential stuffing".

If you reuse a password, or a pattern like `MyPass2026!` and `MyPass2027!`, one forgotten forum can open your main email and your money. NIST, the US standards body, now tells services not to force regular password changes or rules such as "one capital and one symbol", and to allow password managers and autofill.

## What to do

### 1. Use a password manager

Do not rely on memory or a plain text file. Choose an open-source password manager that encrypts your "vault" (the file holding your passwords) so the company cannot read it:

- **Synced through the cloud**: **Bitwarden** or **Proton Pass** work on phones and computers. Bitwarden encrypts your data on your device before sending it, and Privacy Guides describes Proton Pass as end-to-end encrypted.
- **Stored only by you**: **KeePassXC** on a computer, with KeePassDX (Android) or KeePassium (iPhone). The file stays on your devices, so backing it up is your job.

Autofill also helps against fake login pages, because password managers generally fill passwords only on the real site.

The limit: a password manager is a single point of failure. Protect it well. If you face a powerful adversary, the EFF advises thinking carefully; for some people, different passwords written on paper and kept somewhere safe are better than reusing one password everywhere.

Password managers built into browsers and phones are convenient but not equal. Privacy Guides notes that Microsoft Edge's has no end-to-end encryption, Google's offers it as an option, and Apple's uses it by default. If you use one, turn on end-to-end encryption where it is offered, and do not leave your computer unlocked for others.

### 2. Create a strong passphrase

Memorise only a few secrets: the passphrase for your password manager, your device unlock code and your main email password.

- Use **at least six random words** for the password manager, as the EFF recommends. Pick them with dice from a word list, not from a song or saying.
- Do not copy an example from a website, including this one: `correct-staple-river-lantern-glass-orbit` shows the shape only.
- Use it nowhere else. If you may forget it, write it on paper and keep it somewhere safe, not in a note on your phone.
- For other passwords you must invent yourself, the UK NCSC suggests three random words as a good method.

### 3. Fix the important accounts first

1. Main email accounts (see [email security](email-security.md))
2. Banking, payment apps and crypto wallets
3. Your mobile operator account (see [SIM swap](sim-swap-and-phone-fraud.md))
4. Apple or Google account, which hold [backups](backups.md)
5. Social media and messaging

Turn on [two-step sign-in](two-step-sign-in.md) or a [passkey](passkeys.md) wherever you can.

### 4. Check for leaked and weak passwords

- **iPhone**: open the **Passwords** app and tap **Security**. Alerts are under **Settings > Apps > Passwords > Detect Compromised Passwords**.
- **Google**: go to `passwords.google.com` and run **Password Checkup**.

These check only passwords saved there, and only against leaks they know about.

> [!warning] If someone close to you can see your accounts
> Changing a password or signing out all devices can alert them. Plan first and get help: [someone close to you](someone-close-to-you.md).

## What this does not protect against

- A strong password does **not** stop [phishing](phishing.md) if you type or paste it into a fake site.
- It does **not** protect you if your device has password-stealing malware or [spyware](spyware.md). The EFF warns that spyware can watch you type your master password. Google says some malware sends all of a browser's sign-in cookies to the attacker, which gets around two-step sign-in.
- It does **not** stop someone forcing you to unlock. The EFF notes that in some places authorities can demand passwords, delay you or seize devices, for example at a border. See [device searches](device-searches-and-borders.md).
- Security questions can be guessed. Give invented answers and save them in your password manager.

## If it already happened

If a password was exposed or used by someone else:

1. **Change it now** on that account, using a new random password, from a device you trust.
2. **Change it everywhere you reused it** or something close, starting with email and bank.
3. **Sign out of all sessions and devices** in the security settings, not only unfamiliar ones. On a Microsoft account this is **Sign out everywhere** under the additional security options; it can take up to 24 hours, and Xbox consoles must be signed out separately. Google shows your devices under [devices with account access](https://support.google.com/accounts/answer/3067630).
4. **Turn on [two-step sign-in](two-step-sign-in.md)** and check [account recovery](account-recovery.md), so the attacker has not added their own email, phone number or forwarding rule.

## Sources

- [Electronic Frontier Foundation — Creating Strong Passwords](https://ssd.eff.org/module/creating-strong-passwords) (checked 2026-12-19)
- [Privacy Guides — The Best Password Managers to Protect Your Privacy and Security](https://www.privacyguides.org/en/passwords/) (checked 2026-12-19)
- [UK National Cyber Security Centre — Top tips for staying secure online: Protect your accounts](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-accounts) (checked 2026-12-19)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-19)
- [Bitwarden — Encryption Protocols](https://bitwarden.com/help/what-encryption-is-used/) (checked 2026-12-19)
- [Apple Support — Change weak or compromised passwords on iPhone](https://support.apple.com/guide/iphone/change-weak-or-compromised-passwords-iphd5d8daf4f/ios) (checked 2026-12-19)
- [Google Account Help — Change compromised passwords in your Google Account](https://support.google.com/accounts/answer/9457609?hl=en) (checked 2026-12-19)
- [Google — Fighting cookie theft using device bound sessions (Chromium blog, April 2024)](https://blog.google/chromium/fighting-cookie-theft-using-device/) (checked 2026-12-19)
- [Google Account Help — See devices with account access](https://support.google.com/accounts/answer/3067630) (checked 2026-12-19)
- [Microsoft Support — How to sign out of your Microsoft account everywhere](https://support.microsoft.com/en-gb/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere) (checked 2026-12-19)
