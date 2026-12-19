---
title: Two-step sign-in
description: How a second step protects your accounts when a password leaks, and why security keys and authenticator apps beat SMS codes.
lastChecked: 2026-12-19
---

## In short

Two-step sign-in (also called two-factor authentication, 2FA or MFA) asks for a second proof after your password, such as a code from an app or a touch on a security key. A stolen password alone is then not enough. Choose the strongest method each service offers, and set up a way back in before you need it.

## Why it matters

Passwords leak through data breaches, reuse and fake pages. A second step stops many of those break-ins.

The methods are not equally strong. The US cyber agency CISA separates ordinary methods (SMS, app codes) from **phishing-resistant** ones (FIDO security keys and [passkeys](passkeys.md)), which refuse to work on a fake site.

## What to do

### 1. Pick the strongest method offered

1. **Security key or passkey** (FIDO2): a small USB or NFC device such as a YubiKey or Nitrokey, or a passkey on your phone or computer. CISA calls this the gold standard. Best for your main [email](email-security.md), password manager and anyone at higher risk. Buy a second key as a spare.
2. **Authenticator app** (six-digit codes): **Ente Auth** (can sync with end-to-end encryption, or work offline) or **Aegis** (Android only, can export). Safer than SMS because a [SIM swap](sim-swap-and-phone-fraud.md) does not reach it, but you can still be tricked into typing a code into a fake page. Keep an encrypted backup of your codes (Aegis can export them; Ente Auth can sync them end-to-end encrypted), or you lose them with the phone.
3. **App prompts**: better than SMS. Prompts that ask you to type a number ("number matching") resist floods of fake requests; plain "Approve?" prompts do not.
4. **SMS or voice call**: better than nothing, but CISA calls it the last resort because of phishing, SIM swap and weaknesses in phone networks. Google also warns that codes sent by text or call can be attacked through your phone number.

Text codes may also simply not arrive. In 2022, RFE/RL reported users in Iran saying that operators were blocking login codes sent by text for Telegram, WhatsApp and Twitter. Set up an app or key while you still can.

### 2. Turn it on

For a Google account: open your Google Account, go to **Security & sign-in**, then under **How you sign in to Google** choose **Turn on 2-Step Verification**. If you do not use a passkey, Google recommends its phone prompts over text codes.

Microsoft has announced that it is phasing out SMS codes for personal accounts, for sign-in and for recovery. Add a verified email and a passkey.

Turn it on for your email and recovery email, password manager, Apple or Google account, bank and mobile operator, then messaging and social media.

If you are a journalist, activist or otherwise at high risk, look at Google's free **Advanced Protection Program**. It requires a passkey or security key, limits access by other apps and makes recovery stricter. You may need to buy keys.

### 3. Save your backup codes

Many services give one-time backup codes for when your phone is lost. Google gives 10; a new set cancels the old one. Keep them offline with your important documents, or in your password manager. Never share them: anyone asking for a code is trying to get in. Do not lose them; GitHub, for example, says that without your second factor or a recovery method, access is gone for good.

> [!warning] Searches and controlling partners
> A security key or an authenticator app can be seen by whoever searches your bag or phone. Changing sign-in settings can also send alerts to devices an abusive partner can see. Plan before you change anything.

## What this does not protect against

- **Fake pages that relay codes**: if you type an SMS or app code into a fake login page, the attacker can pass it straight to the real site. CISA says FIDO/WebAuthn is the only widely available phishing-resistant method. See [phishing](phishing.md).
- **Stolen sign-in cookies**: after you sign in, malware or [spyware](spyware.md) can copy the cookie that keeps you signed in. Google says this gets around two-step sign-in; Microsoft has described fake pages that steal the cookie even with MFA on.
- **Weak recovery**: an old phone number or weak recovery email can let someone go around the second step. See [account recovery](account-recovery.md).
- **Being forced**: someone who has your unlocked phone or key can use it.

## If it already happened

If you get a code or prompt you did not ask for:

1. **Deny it.** Never approve just to stop the notifications.
2. **Change the password** of that account from a trusted device; someone may already have it.
3. **Check sessions and connected apps**, and sign out everywhere.
4. **If your phone suddenly loses service**, or your operator says your SIM was activated on a new device, the US FTC says these can be signs of a [SIM swap](sim-swap-and-phone-fraud.md). Contact your operator at once, then change your passwords.

## Sources

- [Privacy Guides — Multifactor Authentication](https://www.privacyguides.org/en/multi-factor-authentication/) (checked 2026-12-19)
- [Privacy Guides — Security Keys](https://www.privacyguides.org/en/security-keys/) (checked 2026-12-19)
- [NIST Special Publication 800-63B (revision 4)](https://pages.nist.gov/800-63-4/sp800-63b.html) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-19)
- [CISA — Implementing Phishing-Resistant MFA (fact sheet, October 2022)](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (checked 2026-12-19)
- [Google Account Help — Turn on 2-Step Verification](https://support.google.com/accounts/answer/185839?hl=en) (checked 2026-12-19)
- [Google Account Help — Common questions with Advanced Protection Program](https://support.google.com/accounts/answer/7539956?hl=en) (checked 2026-12-19)
- [Google Account Help — Sign in with backup codes](https://support.google.com/accounts/answer/1187538) (checked 2026-12-19)
- [Microsoft Support — Microsoft to stop sending SMS codes for personal accounts](https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-to-stop-sending-sms-codes-for-personal-accounts) (checked 2026-12-19)
- [RFE/RL — Users Say Iranian Authorities Blocking Verification Codes On Cell Phones (2022)](https://www.rferl.org/a/iran-two-factor-verification-codes-blocked/31994626.html) (checked 2026-12-19)
- [Google — Fighting cookie theft using device bound sessions (Chromium blog, April 2024)](https://blog.google/chromium/fighting-cookie-theft-using-device/) (checked 2026-12-19)
- [Microsoft Security — From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/) (checked 2026-12-19)
- [US Federal Trade Commission — SIM swap scams: how to protect yourself](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) (checked 2026-12-19)
- [GitHub Docs — Configuring two-factor authentication recovery methods](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods) (checked 2026-12-19)
- [GitHub Docs — Recovering your account if you lose your 2FA credentials](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/recovering-your-account-if-you-lose-your-2fa-credentials) (checked 2026-12-19)
