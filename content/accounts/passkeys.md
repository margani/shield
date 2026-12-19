---
title: Passkeys
description: How passkeys replace passwords with keys tied to the real website, and how to use them without locking yourself out.
lastChecked: 2026-12-19
---

## In short

A passkey lets you sign in without a password. Your phone, computer, password manager or security key holds a secret key, and you unlock it with your fingerprint, face or device PIN. The key works only on the real website, so a fake page cannot get it.

## Why it matters

Passwords, and even six-digit [two-step](two-step-sign-in.md) codes, can be typed into a fake page and passed to the real site. With a passkey (built on the FIDO2 / WebAuthn standard) the site keeps only a public key, and the private key is never typed. A breach of the website gives thieves nothing to sign in with, and a [phishing](phishing.md) page cannot use your passkey. The UK NCSC recommends passkeys over passwords wherever they are offered.

Your fingerprint or face stays on your device; the website does not get it.

## What to do

### 1. Choose where to keep them

- **A password manager** such as **Bitwarden** or **Proton Pass**: works across makes of device.
- **Your Apple, Google or Samsung account**: syncs between devices signed in to it.
- **A security key**: the passkey stays on the key and is not synced. A good choice for high-risk accounts. Keep a second key.

A synced passkey is only as safe as the account that syncs it.

### 2. Create one

- **Google account**: go to `myaccount.google.com/signinoptions/passkeys`. You need a recent system (for example Android 9 or iOS 16) or a FIDO2 key. A new passkey may take up to 7 days to work.
- **iPhone**: turn on iCloud Keychain and two-factor authentication. When a site offers to save a passkey, tap **Continue**. It appears in the **Passwords** app. To sign in on someone else's computer, choose the option to use a passkey from a nearby device and scan the QR code with your phone.
- **Android / Chrome**: choose **Create** when a site offers. Google Password Manager may ask you to set a PIN.

> [!warning] Only on devices that are yours
> Google warns that anyone who can unlock a device with your passkey can get into your Google Account, even if you have signed out. Do not create passkeys on shared, work or borrowed devices, or on a phone someone else knows the code to.

### 3. Protect the lock and keep a spare

- Use a strong device code, not a short, obvious PIN. See [screen lock and encryption](screen-lock-and-encryption.md).
- Protect the account that syncs your passkeys with a strong password and [two-step sign-in](two-step-sign-in.md).
- Register a spare: a second device or a security key, or save recovery codes, so one lost phone does not lock you out.

### 4. Check the old ways in

Adding a passkey often leaves the password and SMS in place.

- Keep the old password unique and random. Google keeps your password as a way to sign in; a Microsoft account can be made passwordless.
- Remove SMS where you can, after you have another way back in, so a [SIM swap](sim-swap-and-phone-fraud.md) does not get around the passkey. Microsoft is phasing out SMS codes for personal accounts.

High-risk users can consider Google's Advanced Protection Program, which requires a passkey or security key.

## What this does not protect against

- **Fallback phishing**: the NCSC says passkeys, together with up-to-date devices and apps, significantly reduce the likelihood of phishing. That is not zero: while your account still has a password or SMS code, a fake page can push you to use that instead. Be suspicious if a site that used your passkey suddenly asks for something else.
- **An unlocked device or forced unlocking**: whoever has your PIN, or forces you to unlock, for example at a border, can use the passkeys on it.
- **Malware**: it can take over a session after you sign in.
- **Weak account recovery**: see [account recovery](account-recovery.md).
- **Sites without passkeys**: keep unique [passwords](passwords.md) and two-step sign-in there.

## If it already happened

If you lost a device with a passkey, or someone may have access to your synced keys:

1. **Sign in another way**: a spare passkey, security key or recovery codes, on a trusted device.
2. **Remove the lost device's passkey** from each important account. For Google: **Security & sign-in > Passkeys and security keys > Remove**. For passkeys created automatically on an Android phone, sign that device out under **Your devices**.
3. **If the account that syncs your keys was taken over**, change its password, remove unknown devices, fix recovery email and phone, and remove unknown apps. See [account recovery](account-recovery.md).
4. If your phone was stolen, start with [lost or stolen device](lost-or-stolen-device.md).

## Sources

- [FIDO Alliance — FIDO Passkeys: Passwordless Authentication](https://fidoalliance.org/passkeys/) (checked 2026-12-19)
- [FIDO Alliance (Passkey Central) — How Passkeys Work](https://www.passkeycentral.org/introduction-to-passkeys/how-passkeys-work) (checked 2026-12-19)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-19)
- [Privacy Guides — The Best Password Managers to Protect Your Privacy and Security](https://www.privacyguides.org/en/passwords/) (checked 2026-12-19)
- [UK National Cyber Security Centre — Passkeys: what you need to know](https://www.ncsc.gov.uk/information/passkeys-what-you-need-to-know) (checked 2026-12-19)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-19)
- [Google Account Help — Sign in with a passkey instead of a password](https://support.google.com/accounts/answer/13548313) (checked 2026-12-19)
- [Google Account Help — Common questions with Advanced Protection Program](https://support.google.com/accounts/answer/7539956?hl=en) (checked 2026-12-19)
- [Apple Support — Use passkeys to sign in to websites and apps on iPhone](https://support.apple.com/guide/iphone/use-passkeys-to-sign-in-to-websites-and-apps-iphf538ea8d0/ios) (checked 2026-12-19)
- [Google Chrome Help — Manage passkeys in Chrome](https://support.google.com/chrome/answer/13168025?hl=en) (checked 2026-12-19)
- [Microsoft Support — How to go passwordless with your Microsoft account](https://support.microsoft.com/en-us/account-billing/674ce301-3574-4387-a93d-916751764c43) (checked 2026-12-19)
- [Microsoft Support — Microsoft to stop sending SMS codes for personal accounts](https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-to-stop-sending-sms-codes-for-personal-accounts) (checked 2026-12-19)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) (checked 2026-12-19)
