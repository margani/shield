---
title: Passkeys
description: How passkeys replace passwords with cryptographic keys bound to the real website, and how to use them without locking yourself out.
lastChecked: 2026-12-08
---

## In short

A passkey replaces a typed password with a pair of cryptographic keys created by your device or password manager. Because the key is mathematically bound to the website's real domain and unlocked locally by your fingerprint, face, or device PIN, a fake phishing site cannot trick you into giving it away—and a breach on the website does not expose a reusable password.

## Why it matters

Passwords and even six-digit [two-step sign-in](two-step-sign-in.md) codes rely on secrets that humans can read, copy, and accidentally type into lookalike pages. Attackers increasingly use automated reverse-proxy kits to capture both your password and your six-digit code in real time.

Passkeys (built on the open **FIDO2 / WebAuthn** standard) remove that human weak point. Your private key never leaves your hardware or encrypted vault, and the website only holds a public key. Even if a site's database is stolen, attackers get nothing they can replay elsewhere, and even if you click a [phishing](phishing.md) link, the browser and authenticator verify the domain automatically and refuse to sign in.

## What to do

### 1. Decide where to store your passkeys

You can keep passkeys in two main ways, depending on how you work across devices:

- **In a cross-platform password manager (recommended for flexibility)**: Managers like **Bitwarden** or **Proton Pass** store passkeys in your encrypted vault alongside your [passwords](passwords.md). This lets you sign in across Android, iOS, Windows, macOS, and Linux without getting trapped inside a single device maker's ecosystem.
- **In your device/OS account**: Apple Passwords (iCloud Keychain), Google Password Manager, and Windows Hello sync passkeys across devices signed into that vendor's account, or bind them to a single device.
- **On a hardware security key**: Physical FIDO2 keys hold device-bound passkeys that never sync to any cloud—useful for high-risk accounts.

### 2. Protect the underlying lock and recovery path

A passkey is only as safe as the device and account that unlock it:

- Use a strong device passcode rather than a trivial 4-digit PIN (see [screen lock and encryption](screen-lock-and-encryption.md)).
- Keep your Apple, Google, or password manager account protected with a strong passphrase and [two-step sign-in](two-step-sign-in.md).
- Do not rely on a single device with no backup: sync through an encrypted vault or register a **second passkey or hardware key** on another device so losing your phone does not lock you out.

### 3. Clean up weak fallback methods

On many websites, adding a passkey still leaves an old weak password or SMS recovery enabled as a "back door". After adding a passkey, check your account security settings:

- Ensure the fallback password is unique and random (stored in your password manager), or disable password sign-in if the service allows passkey-only login.
- Remove SMS phone-number fallback where possible so an attacker cannot bypass your passkey via [SIM swapping](sim-swap-and-phone-fraud.md).

## What this does not protect against

- **Device compromise or coercion**: Anyone who unlocks your phone or computer with your PIN/passcode—or forces you to unlock it at a border—can use the passkeys stored on that device.
- **Malware on the signed-in machine**: If your browser or computer is infected, malware can hijack your open session after sign-in, or intercept passkeys before they are locked if the vault itself is open.
- **Weak account recovery**: If a website lets you reset access via an insecure recovery email or unverified support form, an attacker can still go around the passkey (see [account recovery](account-recovery.md)).
- **Partial rollout**: Not every site supports passkeys yet, and some restrict cross-device syncing or export.

## If it already happened

If you lost the only device holding a passkey, or suspect someone gained access to your synced passkey vault:

1. **Use your backup passkey, hardware key, or recovery codes** to sign in from another trusted device.
2. **Revoke the lost device's passkey** inside the security settings of each important website (starting with primary email, banking, and Apple/Google).
3. **If your synced vault or primary OS account was compromised**, change the master passphrase immediately, revoke active sessions, delete unknown passkeys, and inspect [account recovery](account-recovery.md) options.
4. If your phone was stolen while unlocked, follow the steps in [Lost or stolen device](lost-or-stolen-device.md) first.

## Sources

- [FIDO Alliance — Passkeys Overview](https://fidoalliance.org/passkeys/) (checked 2026-12-08)
- [NIST SP 800-63B-4 — Digital Identity Guidelines: Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-08)
- [Privacy Guides — Passwords and Password Managers](https://www.privacyguides.org/en/passwords) (checked 2026-12-08)
- [UK National Cyber Security Centre — Passkeys and authentication guidance](https://www.ncsc.gov.uk/) (checked 2026-12-08)
