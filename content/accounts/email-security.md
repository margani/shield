---
title: Protect your email account
description: Your email can reset most of your other accounts. How to lock it down and find hidden forwarding rules, filters and connected apps an intruder may leave behind.
lastChecked: 2026-12-19
---

## In short

Your main email account is the master key: "forgot password" links for other accounts arrive there. Give it its own strong password and a second sign-in step, then **look for hidden forwarding, filters, other people's access and connected apps**. Changing the password does not remove those.

## Why it matters

Someone inside your email can ask other sites to reset your password, open the link in your inbox, and lock you out, warns the US Federal Trade Commission (FTC).

A common trick is a **forwarding rule**: a setting that silently sends a copy of your mail to another address. Rules can also delete messages (such as security alerts), mark them as read or move them into folders you never open. They live in the mailbox, so they can keep working after you reset your password.

## What to do

### 1. Lock the front door

1. Use a long password that you use nowhere else (see [passwords](passwords.md)).
2. Turn on [two-step sign-in](two-step-sign-in.md), or better, add a [passkey](passkeys.md) or a hardware security key. Google says passkeys and security keys protect its accounts from phishing.
3. Check that the recovery phone number and recovery email are yours (see [account recovery](account-recovery.md)).
4. Never tell anyone a sign-in code. Google says it will not call you to check a code.

### 2. Check forwarding and filters

Use a computer: many of these settings are missing from phone apps. If someone close to you may have set them up, read the warning under "What this does not protect against" before you remove anything.

**Gmail** (gear icon, then "See all settings"):

1. **Forwarding and POP/IMAP** tab: forwarding should be disabled, with no address you do not know. If you do not use a separate mail app, you can turn POP and IMAP off (these are ways for another app to download your mail).
2. **Filters and Blocked Addresses** tab: delete filters you did not make. Look for ones that forward, delete, skip the inbox or mark as read, or that match words like "password", "security" or your bank's name. Remove blocked addresses you did not add.
3. **Accounts and Import** tab, "Grant access to your account": remove anyone you did not add. They can read and send mail as you. On the same tab, check "Send mail as" for addresses you did not add.
4. Google also lists the vacation responder, scheduled emails and the name on your mail as settings to check for changes you did not make.

Gmail shows a notice in your inbox for a week after forwarding is turned on. If you see one and did not set it up, Google says to change your password at once and turn forwarding off.

**Outlook.com** (gear icon, then Mail):

1. **Forwarding** should be off.
2. **Rules**: delete rules you did not create. Names like a single dot or "sync" are suspicious.
3. **Junk email**: check the blocked senders list.

Other providers: search their help for "forwarding" and "filters".

### 3. Check devices and connected apps

In your Google Account, open "Security & sign-in". Review recent security events and your devices, and remove what you do not recognise. Then review **linked apps** (other companies' apps that have access to your data) and remove those you no longer use. An app you removed may still keep data it already copied; you may need to ask its developer to delete it.

Never type your email password into another app. Google warns that doing so gives it full access to your account.

### 4. Use aliases for sign-ups

An alias is a second address that delivers to your real inbox. It lets you keep your real address private and switch off one that starts getting spam.

- **Apple**: "Hide My Email" creates a random address when you use Sign in with Apple. More options need a paid iCloud+ plan.
- **Firefox Relay**: forwarding "email masks". It blocks no spam of its own beyond its mail partner's filtering, limits forwarded mail to 10 MB, and some sites refuse masks. Mozilla advises against using masks for your bank, doctor or lawyer. Relay records which website you used each mask on unless you turn that off in its settings. You are trusting another company with that mail.
- **Gmail "+" addresses** (name+shop@gmail.com) help you sort mail, but your real address is plainly visible in them.

### 5. Handle phishing

Do not sign in from a link in a message. Open the site yourself. Read [phishing](phishing.md).

### High-risk users

If you are an activist, journalist or anyone likely to be targeted, consider Google's free **Advanced Protection Program**. It requires a passkey or security key, limits third-party app access and tightens account recovery. Its costs: some apps stop working, app passwords (special passwords for older mail apps) are removed, and you may need to buy security keys. If you lose your keys and cannot sign in, Google says recovery takes a few days.

## What this does not protect against

- **The provider itself**, and anyone it is legally made to give data to. A strong sign-in does not hide your mail from them.
- **Copies elsewhere**: messages already sent sit in the recipients' mailboxes.
- **A hacked phone or computer**, or a stolen signed-in session.
- **Someone who has your unlocked device** and can open the mail app.

> [!warning] If someone close to you may be watching
> Removing their forwarding rule or signing them out can show them you found out. If that could put you in danger, read [someone close to you](someone-close-to-you.md) and plan before changing anything.

## If it already happened

If someone close to you may be behind it, read the warning above first. If you can't sign in, use the provider's official account recovery page. If you can, preferably from a device you trust:

1. **Screenshot** any strange rule, address or device first, as evidence.
2. **Change the password**, and change it anywhere else you used it.
3. **Sign out of all other devices and sessions**.
4. **Remove** forwarding, filters, unknown access and connected apps. Check again after a day or two: if a rule returns, someone still has a way in.
5. **Check recovery details** and turn on two-step sign-in.
6. **Look in Sent and Trash** for mail you did not send or did not delete.
7. **Secure the accounts that use this address**, starting with banking, then warn your contacts.

Civil society members, journalists and activists can ask [Access Now's Digital Security Helpline](https://www.accessnow.org/help/) for free help. It lists ten languages, including English and Arabic, but not Persian.

## Sources

- [UK National Cyber Security Centre — Recovering a hacked account](https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account) (checked 2026-12-19)
- [Federal Trade Commission — How To Recover Your Hacked Email or Social Media Account](https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account) (checked 2026-12-19)
- [Proton — How to check your inbox for hidden forwarding rules](https://proton.me/business/blog/hidden-forwarding-rules) (checked 2026-12-19)
- [Gmail Help — Automatically forward Gmail messages to another account](https://support.google.com/mail/answer/10957) (checked 2026-12-19)
- [Google Account Help — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) (checked 2026-12-19)
- [Google Account Help — Turn on 2-Step Verification](https://support.google.com/accounts/answer/185839) (checked 2026-12-19)
- [Google Account Help — Share some access to your Google Account data with apps from other developers](https://support.google.com/accounts/answer/14012355) (checked 2026-12-19)
- [Google Account Help — Common questions with Advanced Protection Program](https://support.google.com/accounts/answer/7539956) (checked 2026-12-19)
- [Gmail Help — Send emails from a different address or alias](https://support.google.com/mail/answer/22370) (checked 2026-12-19)
- [Apple Support — Hide My Email for Sign in with Apple](https://support.apple.com/en-us/105078) (checked 2026-12-19)
- [Firefox Relay — Frequently Asked Questions](https://relay.firefox.com/faq/) (checked 2026-12-19)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-19)
