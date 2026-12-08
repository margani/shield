---
title: Passkeys
description: How passkeys replace passwords with cryptographic keys bound to the real website, and how to use them without locking yourself out.
lastChecked: 2026-12-08
---

## In short

A passkey replaces a typed password with a pair of cryptographic keys created by your device or password manager. Because the key is mathematically bound to the website's real domain and unlocked locally by your fingerprint, face, or device PIN, a fake phishing site cannot trick you into giving it away—and a breach on the website does not expose a reusable password.

## Why it matters

Passwords and even six-digit [two-step sign-in](two-step-sign-in.md) codes rely on secrets that humans can read, copy, and accidentally type into lookalike pages. A fake login page can capture both your password and your six-digit code and use them on the real site straight away.

Passkeys (built on the open **FIDO2 / WebAuthn** standard) remove that human weak point. Your private key never leaves your hardware or encrypted vault, and the website only holds a public key. Even if a site's database is stolen, attackers get nothing they can replay elsewhere, and even if you click a [phishing](phishing.md) link, the browser and authenticator verify the domain automatically and refuse to sign in.

## What to do

### 1. Decide where to store your passkeys

You can keep passkeys in two main ways, depending on how you work across devices:

- **In a cross-platform password manager (recommended for flexibility)**: Managers like **Bitwarden** or **Proton Pass** store passkeys in your encrypted vault alongside your [passwords](passwords.md). This lets you use the same passkeys across devices from different makers without getting trapped inside a single device maker's ecosystem.
- **In your device/OS account**: Credential managers such as Apple Passwords (iCloud Keychain), Google Password Manager, or Samsung Pass can sync passkeys to the other devices signed into that account.
- **On a hardware security key**: Physical FIDO2 keys hold device-bound passkeys that never sync to any cloud—useful for high-risk accounts.

### 2. Protect the underlying lock and recovery path

A passkey is only as safe as the device and account that unlock it:

- Use a strong device passcode rather than a trivial 4-digit PIN (see [screen lock and encryption](screen-lock-and-encryption.md)).
- Keep your Apple, Google, or password manager account protected with a strong passphrase and [two-step sign-in](two-step-sign-in.md).
- Do not rely on a single device with no backup: sync through an encrypted vault or register a **second passkey or hardware key** on another device so losing your phone does not lock you out.

### 3. Clean up weak fallback methods

On many websites, adding a passkey still leaves an old weak password or SMS recovery enabled as a "back door". After adding a passkey, check your account security settings:

- Ensure the fallback password is unique and random (stored in your password manager). Some services go further: a Microsoft account can be made passwordless, while Google keeps your password as a way to sign in even after you add a passkey.
- Remove SMS phone-number fallback where possible so an attacker cannot bypass your passkey via [SIM swapping](sim-swap-and-phone-fraud.md).

## What this does not protect against

- **Phishing is reduced, not ended**: the UK NCSC says passkeys significantly reduce the likelihood of phishing but do not eliminate it, and work best with up-to-date devices and apps. A fake page can still try to push you to a weaker fallback such as a password or SMS code.
- **Device compromise or coercion**: Anyone who unlocks your phone or computer with your PIN/passcode—or forces you to unlock it at a border—can use the passkeys stored on that device.
- **Malware on the signed-in machine**: If your browser or computer is infected, malware can hijack your open session after sign-in.
- **Weak account recovery**: If a website lets you reset access via an insecure recovery email or unverified support form, an attacker can still go around the passkey (see [account recovery](account-recovery.md)).
- **Partial rollout**: Not every site supports passkeys yet; where they are not available, keep using strong unique passwords and two-step sign-in.

## If it already happened

If you lost the only device holding a passkey, or suspect someone gained access to your synced passkey vault:

1. **Use your backup passkey, hardware key, or recovery codes** to sign in from another trusted device.
2. **Remove the lost device's passkey** from each important account's security settings, signed in from a device you still have. Google, for example, lets you remove a lost or stolen device's passkey this way.
3. **If your synced vault or primary account was compromised**, follow the provider's steps for a hacked account; Google's are to change the password immediately, remove unfamiliar devices signed in to the account, correct any recovery phone or email you did not set, and remove third-party apps you do not recognise. Then review your [account recovery](account-recovery.md) options.
4. If your phone was stolen while unlocked, follow the steps in [Lost or stolen device](lost-or-stolen-device.md) first.

## Sources

- [FIDO Alliance — FIDO Passkeys: Passwordless Authentication](https://fidoalliance.org/passkeys/) (checked 2026-12-08)
- [FIDO Alliance (Passkey Central) — How Passkeys Work](https://www.passkeycentral.org/introduction-to-passkeys/how-passkeys-work) (checked 2026-12-08)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-08)
- [Privacy Guides — The Best Password Managers to Protect Your Privacy and Security](https://www.privacyguides.org/en/passwords/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Passkeys: what you need to know](https://www.ncsc.gov.uk/information/passkeys-what-you-need-to-know) (checked 2026-12-08)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-08)
- [Microsoft Support — How to go passwordless with your Microsoft account](https://support.microsoft.com/en-us/account-billing/674ce301-3574-4387-a93d-916751764c43) (checked 2026-12-08)
- [Google Account Help — Sign in with a passkey instead of a password](https://support.google.com/accounts/answer/13548313) (checked 2026-12-08)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) (checked 2026-12-08)
