---
title: Group chats
description: Why group conversations carry collective risk, and how to manage membership, invite links, disappearing messages, and phone number exposure.
lastChecked: 2026-12-08
---

## In short

A group chat is only as private as its least careful member. Even in an end-to-end encrypted app, every member can read messages, see the member list, screenshot discussions, or accidentally get their phone seized. Keep sensitive groups small, require admin approval for new members, hide phone numbers where possible, turn on disappearing messages, and watch out for invite links and fake impersonators.

## Why it matters

People often assume that moving a 60-person community or workplace chat onto an encrypted app makes it confidential. In reality, adding dozens of acquaintances, forwarding invite links onto social media, or leaving old inactive members inside means nobody knows who is actually reading along—or whose lost or searched phone could expose the entire group archive.

Group chats are also prime targets for social-engineering scams: scammers join public invite links, clone an admin's profile photo and name, and DM members with urgent links or crypto/money requests (see [impersonation and urgency](impersonation-and-urgency.md)).

## What to do

### 1. Keep sensitive groups small and compartmentalised

- Put sensitive work, activism, or family logistics in **small, need-to-know groups** separate from large social or neighbourhood chats.
- Use a messenger with **default E2EE for groups** (such as Signal—remember that Telegram groups are **not** end-to-end encrypted; see [choosing a messenger](choosing-a-messenger.md)).

### 2. Lock down membership and invite links

- Turn on **Admin Approval** before anyone joining via a link enters the group.
- **Reset or disable group invite links** right after onboarding a batch of people so leaked links on screenshots or forwarded posts stop working.
- Review the member list regularly and remove people who no longer need to be there (and make sure there are at least two trusted admins in case one loses a phone).

### 3. Reduce metadata and retention inside the group

- **Hide phone numbers**: Use Signal usernames and phone-number privacy settings so group members cannot harvest everyone's real mobile number (critical against [doxxing](doxxing.md) and harassment).
- **Turn on Disappearing Messages** at the group level (for example, 1 day or 1 week for sensitive planning) so no single member carries years of searchable logs on a device.
- **Verify sensitive members out of band**: If a member suddenly rejoins from a "new number", confirm by voice or in person before trusting them in a high-risk group.

### 4. Agree on group ground rules

- Set clear rules against posting **photos of faces, IDs, or locations** without explicit consent, and scrub [photo metadata](photo-metadata.md) when needed.
- Never allow unknown bots or unverified external links inside sensitive groups.

## What this does not protect against

- **An informant or careless member inside the group**: Encryption cannot stop someone who is legitimately in the group from photographing the screen, exporting chat text, or leaking who belongs to the group.
- **Compromised member phones**: If one member's device is infected with [spyware](spyware.md) or searched unlocked at a checkpoint or border, the attacker sees every message visible on that member's screen.
- **Platform metadata**: Even in encrypted groups, platforms may still see who created the group or who exchanges packets unless metadata-minimising designs are used.

## If it already happened

If an unwanted person joined a group, a member's phone was seized/stolen, or a scammer is messaging group members:

1. **Remove the compromised account or unverified member immediately** and **disable/reset the group invite link**.
2. **Do not keep using the old group for sensitive details** if you suspect a leak or device seizure: start a fresh group with only verified members and a shorter disappearing-message timer.
3. **Warn the group clearly** (including out-of-band if needed) if a member's account was hijacked so nobody clicks [phishing](phishing.md) links or malware sent under their name.
4. Help the affected member follow [Lost or stolen device](lost-or-stolen-device.md) or [Account recovery](account-recovery.md) right away.

## Sources

- [Electronic Frontier Foundation — Attending Protests & Group Communication Safety](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [PEN America — Online Harassment Field Manual](https://onlineharassmentfieldmanual.pen.org/) (checked 2026-12-08)
- [Signal Support — Group Chats and Admin Controls](https://support.signal.org/) (checked 2026-12-08)
