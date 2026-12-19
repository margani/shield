---
title: Group chats
description: Why group conversations carry shared risk, and how to manage members, invite links, admin rights, disappearing messages and phone numbers.
lastChecked: 2026-12-19
---

## In short

A group chat is only as private as its least careful member. Even with end-to-end encryption, every member can read, screenshot and share what is said, and any member's phone can be seized or infected. Keep sensitive groups small, require approval for new members, hide phone numbers, turn on disappearing messages and control invite links.

## Why it matters

People often think that moving a 60-person community to an encrypted app makes it confidential. With dozens of acquaintances, forwarded invite links and old members left inside, nobody knows who is reading, or whose lost or searched phone could expose the history. An open invite link also lets strangers and scammers join, read along and contact members (see [impersonation and urgency](impersonation-and-urgency.md)).

The EFF advises treating a Signal group of more than about 50 people, or one with a public link, like social media: assume what you post could become public or end up in a police file.

## What to do

### 1. Keep sensitive groups small

- Put sensitive work, activism or family matters in **small groups with only the people who need to be there**, apart from big social chats.
- Use an app with end-to-end encrypted groups, such as Signal or WhatsApp. **Telegram groups are not end-to-end encrypted** (see [choosing a messenger](choosing-a-messenger.md)).

### 2. Control who gets in

**Signal**

1. Tap the group name. In **Group Link**, keep the link off, or turn on **Require Admin Approval**.
2. After people have joined, **reset or turn off the link**.
3. Under **Permissions**, choose **Only Admins** for adding members and editing group details.
4. Have at least two trusted admins (group name → tap a member → **Make Admin**).
5. To remove someone: group name → tap the name → **Remove from group**.

**WhatsApp**

- Tap the group name, then **Group Permissions**, to limit what members can change.
- Control who may add you to groups. Android: ⋮ → **Settings → Privacy → Groups**. iPhone: **Settings → Privacy → Groups**.
- When someone is added, members and admins can send them 25 to 100 recent messages. Admins can turn this off for members; admins can always share. Turn it off in sensitive groups.
- **Advanced Chat Privacy** (tap the chat name) blocks chat export, automatic media download and some Meta AI features. It is off by default, and anyone in the chat can switch it off again.

**Telegram**: you can require join requests, give invite links an expiry date and user limit, and revoke them. A **public** group's whole history can be read by anyone.

Review the member list regularly and remove people who no longer need to be there.

### 3. Share less

- **Your name and photo**: everyone in a Signal group sees your profile name and photo. Change them before joining if that could identify you: the EFF notes that a change made later is recorded in the chat for others to see.
- **Phone numbers**: in Signal, use a username and set **Who Can See My Number** to "Nobody" so members cannot collect your number (see [doxxing](doxxing.md)). People who already saved your number still see it. In WhatsApp, assume members can see your number unless you know username privacy is active for you.
- **Disappearing messages**: in Signal, admins tap the group name → **Disappearing Messages**, for example one day or one week. WhatsApp offers 24 hours, 7 days or 90 days.
- **Check identities**: if a member reappears from a "new number" or their safety number changes, confirm by voice or in person before trusting them.

### 4. Agree on ground rules

- Write them in the group description: who may be added, no forwarding, no **photos of faces, IDs or locations** without consent. Remove [photo metadata](photo-metadata.md) when needed.
- Treat unexpected links in the group like any [phishing](phishing.md) link.
- Use a screen lock on your phone.

> [!warning] A member arrested or a phone seized
> If a member is under criminal investigation or their phone has been taken, talk to a lawyer before changing admin settings or deleting things: it could be seen as destroying evidence. Where no lawyer you can trust exists, weigh that risk yourself. Also remember that nicknames or labels you give people in an app can point to them if your phone is searched.

## What this does not protect against

- **An informant or careless member**: encryption cannot stop someone who is really in the group from photographing the screen, copying text or naming members.
- **Old messages on other phones**: removing someone does **not** delete the messages already on their phone, and a new disappearing timer does not erase older ones.
- **Compromised or searched phones**: [spyware](spyware.md), or a search of one unlocked phone, exposes what that member can see.
- **Platform data**: WhatsApp says it collects group names, pictures and descriptions, and shares account and device data with Meta. Telegram stores ordinary group messages on its servers.

## If it already happened

If a stranger got in, a member's phone was taken, or a scammer is writing to members:

1. **Remove the unknown or compromised account** and **turn off or reset the invite link**.
2. **Stop using the old group for sensitive matters** if you suspect a leak. Start a new one with verified members only and a shorter timer.
3. **Warn members**, through another channel if needed, so nobody opens [phishing](phishing.md) links sent under that name.
4. To take back your own recent message in Signal, use **delete for everyone**; this works for 24 hours. Screenshots and copies remain.
5. Help the affected member with [lost or stolen device](lost-or-stolen-device.md) or [account recovery](account-recovery.md).

## Sources

- [Electronic Frontier Foundation — Creating and Managing Signal Groups](https://ssd.eff.org/module/creating-and-managing-signal-groups) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [Electronic Frontier Foundation — How to: Use WhatsApp (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-19)
- [Electronic Frontier Foundation — Attending a Protest (Surveillance Self-Defense)](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [Electronic Frontier Foundation — Key Verification (Surveillance Self-Defense)](https://ssd.eff.org/module/key-verification) (checked 2026-12-19)
- [WhatsApp — Introducing Group Message History](https://blog.whatsapp.com/introducing-group-message-history-a-more-private-way-to-catch-up-in-group-chats) (checked 2026-12-19)
- [WhatsApp — WhatsApp Privacy Policy](https://www.whatsapp.com/legal/privacy-policy) (checked 2026-12-19)
- [Telegram — Telegram FAQ](https://telegram.org/faq) (checked 2026-12-19)
