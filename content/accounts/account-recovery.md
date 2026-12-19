---
title: Account recovery
description: How to set up ways back into your accounts when you are locked out, without leaving an easy back door for attackers.
lastChecked: 2026-12-19
---

## In short

Account recovery is the emergency exit of your accounts. Without it, a lost phone can cost you years of email and photos. With a weak one (an old phone number, a guessable question), an attacker can walk in around your password and two-step sign-in.

## Why it matters

[Passwords](passwords.md), [two-step sign-in](two-step-sign-in.md) and [passkeys](passkeys.md) guard the front door. Attackers can aim for the recovery path instead: taking over your phone number with a [SIM swap](sim-swap-and-phone-fraud.md), using an old backup email, or answering personal questions. And people who lock everything down without a way back can shut themselves out for good.

## What to do

> [!warning] If someone close to you has access
> Changing recovery details may send notices and can alert an abusive partner or relative. Get advice first: [someone close to you](someone-close-to-you.md).

### 1. Check the recovery settings

Open the security settings of your main [email](email-security.md), Apple or Google account, password manager and bank:

- Remove phone numbers and emails you no longer control. A recovery phone should belong only to you.
- Use a recovery email you check, and not the one you sign in with. Protect it with its own password and two-step sign-in.
- For Google, changing the recovery phone can take up to 7 days to take full effect, and codes may still go to the old details for a week. Google advises against using a Google Voice number.
- Prefer recovery codes, keys or contacts to SMS. Microsoft has announced it is phasing out SMS for recovering personal accounts; add a verified email and a passkey.

### 2. Set up offline ways back

- **Apple Account**, on iPhone under **Settings > [your name] > Sign-In & Security**:
  - **Recovery contacts** (up to five): a trusted person can give you a code. They get no access to your account. They need an Apple device and iMessage.
  - **Recovery key** (28 characters): it turns off Apple's standard recovery. To get back in you then need the key and your trusted phone number. Apple says that if you cannot provide the key when you lose access, you will be locked out permanently, and Apple cannot give it to you. Keep a printed copy in more than one safe place, and do not keep it in Apple's Passwords, Notes, iCloud Photos or iCloud Drive: you cannot open those once you are locked out.
- **Google**: save the [backup codes](two-step-sign-in.md). You can also add a **recovery contact** under **Security & sign-in > Recovery contacts**; the contact sees your name, email and photo, and there are waiting periods. Not available everywhere. If you use security keys, keep a spare; without another second step, Google may need 3 to 5 business days.
- **Signal Secure Backups**: keep the 64-character recovery key safe. Signal cannot recover it.
- **Password manager**: write down its recovery details and keep them offline.
- **Security questions**: never give real answers. Make up random ones and save them in your password manager.

Choose a recovery contact who is careful with their devices and is not likely to be pressured.

### 3. Protect your phone number

The US FTC advises a **PIN or password on your mobile operator account** to block unauthorised changes. Ask your operator how.

### 4. Check forwarding and connected apps

Someone who got in briefly may leave a mail **forwarding rule**, an extra recovery address or a connected app behind. Look for these now and then.

## What this does not protect against

- **Losing everything**: where only you hold the key (Bitwarden, Signal backups, an Apple Account with a recovery key), the company cannot open your data for you.
- **A compromised or pressured recovery contact**: the code they give is a step towards resetting your account.
- **A taken-over email**: many other services reset through email. Fix the email first.
- **Coercion or searches**: a written recovery key can be found. Think about where you hide it, especially if your home may be searched.

## If it already happened

1. **Use only official recovery pages.** Type the address yourself; do not follow links in urgent messages or adverts. See [phishing](phishing.md). Try from a device and place you usually sign in from, if you safely can.
2. **If your device may have malware**, update its security software and scan it first (FTC advice).
3. **Recover your email and phone number first**, then bank and social media.
4. Once back in, **change the password** and check:
   - recovery emails and phone numbers
   - two-step methods, passkeys and signed-in devices (remove unknown ones)
   - mail filters and forwarding
   - connected apps
5. **Tell your contacts** not to trust odd messages or money requests from you.
6. **Beware of "account recovery experts"** who answer public posts. The Better Business Bureau (US and Canada) says you should never have to pay to recover your accounts.
7. Journalists, activists and others at risk can ask a helpline for help; see [threat modelling](threat-modelling.md).

## Sources

- [Electronic Frontier Foundation — Creating Strong Passwords](https://ssd.eff.org/module/creating-strong-passwords) (checked 2026-12-19)
- [Apple Support — Set up a recovery key for your Apple Account](https://support.apple.com/en-us/109345) (checked 2026-12-19)
- [Apple Support — Set up a recovery contact for your Apple Account](https://support.apple.com/en-us/102641) (checked 2026-12-19)
- [Google Account Help — Set up recovery options](https://support.google.com/accounts/answer/183723) (checked 2026-12-19)
- [Google Account Help — Use a security key for 2-Step Verification](https://support.google.com/accounts/answer/6103523) (checked 2026-12-19)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) (checked 2026-12-19)
- [Microsoft Support — Microsoft to stop sending SMS codes for personal accounts](https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-to-stop-sending-sms-codes-for-personal-accounts) (checked 2026-12-19)
- [Signal — Introducing Signal Secure Backups](https://signal.org/blog/introducing-secure-backups/) (checked 2026-12-19)
- [Bitwarden — Encryption Protocols](https://bitwarden.com/help/what-encryption-is-used/) (checked 2026-12-19)
- [US Federal Trade Commission — How To Recover Your Hacked Email or Social Media Account](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account) (checked 2026-12-19)
- [US Federal Trade Commission — SIM swap scams: how to protect yourself](https://consumer.ftc.gov/consumer-alerts/2019/10/sim-swap-scams-how-protect-yourself) (checked 2026-12-19)
- [BBB — Scam Alert: Fake customer service accounts are targeting social media users](https://www.bbb.org/article/news-releases/31443-bbb-scam-alert-think-twice-before-you-message-fake-customer-service-accounts-are-targeting-social-media-users) (checked 2026-12-19)
