---
title: Spyware
description: Stalkerware and mercenary spyware, how they get onto phones, what lowers the risk, and where to get real forensic help.
lastChecked: 2026-12-19
---

## In short

Spyware secretly watches a phone or computer: it can read messages, record what you type, use the camera and microphone, or report your location. It ranges from **stalkerware** (often installed by a partner or family member who has held your phone) to **mercenary spyware** such as Pegasus (sold to governments and used against journalists, activists and officials, sometimes with no click needed). Updates, a locked phone, apps only from official stores and, for people at high risk, **Lockdown Mode** or **Advanced Protection** lower the risk. **Nothing guarantees safety** against a well-funded attacker.

## Why it matters

Spyware on your device gets around [end-to-end encryption](end-to-end-encryption.md), VPNs and strong passwords, because it reads what your own unlocked device can read. The two kinds need different responses. Fearing Pegasus when the real danger is an ex who knows your passcode leads to the wrong precautions.

> [!warning] If someone close to you may be watching your phone
> Do not remove anything or change settings yet. The abuser may notice, and it can make things worse. Searches on this phone may be seen. Use a device they have never touched, and read [someone close to you](someone-close-to-you.md). In immediate danger, contact local emergency services.

## What to do

### 1. Defend against stalkerware

Stalkerware usually needs someone to have your phone in their hands and unlock it.

1. Use a passcode nobody can guess, do not share it, and set the phone to lock quickly, ideally after 30 seconds ([screen lock](screen-lock-and-encryption.md)). If someone forces you to share it, this step may not be safe for you.
2. Install apps only from official stores. On Android, look for apps you did not install ([phone basics](phone-basics.md)).
3. On iPhone, some stalkerware reads iCloud backups. In Settings, tap your name, then your device, and see whether **iCloud Backup** is on when you never turned it on.
4. A good antivirus app should detect most stalkerware, though it is usually not effective against targeted attacks. A fast-draining battery or unusual data use may be a sign, but some stalkerware shows none. Often the clearest sign is that someone knows too much. Keeping a log of what you notice can help.
5. Check **linked devices** in your messengers and remove any you do not know. In Signal: tap your profile picture, then Linked Devices (Android) or Settings > Linked Devices (iPhone). Google's threat researchers report that the same trick (secretly linking an attacker's device) has been used against WhatsApp, and that Telegram users are targeted too; they advise checking the "Linked devices" list in each messenger's settings regularly.
6. Check who is in your Apple or Google family group and location sharing.

### 2. If you are a likely target of mercenary spyware

This applies to journalists, rights defenders, researchers, lawyers, dissidents and people close to them (see [threat modelling](threat-modelling.md)).

1. **iPhone:** turn on Lockdown Mode (iOS 16 or later): Settings > Privacy & Security > Lockdown Mode > Turn On Lockdown Mode > Turn On & Restart, then enter your passcode. It blocks most message attachments, links and link previews, limits some web features, turns off 2G and 3G, and blocks wired connections while the phone is locked. Calls and SMS still work.
2. **Android:** on phones that support it, turn on Advanced Protection: Settings > Security & Privacy > under "Other settings", Advanced Protection > Device protection > Turn on. It needs a screen lock and may restart the phone. It blocks installing and updating apps from unknown sources, and adds protections for 2G, USB and theft. Apps you installed from outside the store will stop getting updates.
3. **Install [updates](software-updates.md) at once**, for the system, browser and messengers.
4. **Restart your phone at least once a week**, as US NSA guidance says. Some malware lives only in the phone's memory and is cleared by a restart. This only works sometimes: the attacker can infect the phone again.
5. **Do not open links or attachments from unknown senders**, as Apple advises.
6. In WhatsApp, consider **Strict account settings**, made for people worried about sophisticated attacks. Android: ⋮ > Settings > Privacy > Advanced > Strict account settings. iPhone: Settings > Privacy > Advanced > Strict account settings. Among other things it blocks media from unknown senders, silences unknown callers and turns off link previews.
7. In Signal, link previews are off by default. If you turned them on, turn off **Generate Link Previews** (profile picture > Chats on Android; profile picture > Settings > Chats on iPhone), because a preview may tell a website that you are sharing it on Signal.
8. **Take strange calls seriously.** In 2019, a WhatsApp flaw (fixed that May) let attackers try to install spyware with a call the target did not need to answer. Amnesty International reported that calls could come several times at night, and the log entry might be erased. If you see calls like this and are at high risk, screenshot the call log and ask an expert.
9. Use **disappearing messages** for sensitive chats, so a later infection or seizure finds less. The other person can still take screenshots.

### 3. Be wary of "spyware scanner" promises

Do not trust an app that claims to detect Pegasus with one tap. Forensic checks use tools such as the open-source **Mobile Verification Toolkit (MVT)** from Amnesty International's Security Lab. Its makers say it is not for checking your own phone: experts must interpret the results, and finding nothing with public indicators does not prove the phone is clean. Do not run it on someone else's phone without consent.

## What this does not protect against

- **New, unknown flaws:** an updated phone can still be attacked. Lockdown Mode and Advanced Protection make it harder, not impossible.
- **Other surveillance:** none of this stops hidden cameras, informers, account access or someone taking your unlocked phone.
- **Reinfection:** restarting, resetting or removing stalkerware does not stop an attacker who can reach you again the same way.

## If it already happened

**Apple threat notifications** warn of a suspected mercenary attack. Real ones appear on your Lock Screen and in Settings, arrive by email from threat-notifications@email.apple.com, and show at the top of account.apple.com after you sign in. They never ask you to click a link, open a file, install an app or profile, or give a password or code. Check by opening account.apple.com yourself. A "warning" that asks for those things is phishing.

1. **If you may want the attack investigated, do not wipe the phone yet.** Resetting or deleting spyware destroys evidence. If your safety needs you to act now, safety comes first.
2. **Stop using that device for sensitive matters.** Use a separate, clean device.
3. **Journalists, activists and civil society:** contact the [Access Now Digital Security Helpline](https://www.accessnow.org/help/). It is free, open day and night, and Apple points notified users to it. It works in 10 languages, including English and Arabic, but not Persian. Amnesty International's Security Lab also offers forensic help.
4. Apple also advises turning on Lockdown Mode, including if you have good reason to think you are targeted but got no notification.
5. **Stalkerware and abuse:** make a safety plan with a domestic violence support service before you act, from a safer device. When it is safe and you no longer need evidence, a new phone is the surest fix, and a factory reset is almost as good. Then change your account passwords from the clean device and turn on [two-step sign-in](two-step-sign-in.md).

## Sources

- [Apple Support — About Lockdown Mode](https://support.apple.com/en-us/105120) (checked 2026-12-19)
- [Apple Support — About Apple threat notifications and protecting against mercenary spyware](https://support.apple.com/en-us/102174) (checked 2026-12-19)
- [Android Help — Improve device security with Advanced Protection for Android](https://support.google.com/android/answer/16339980?hl=en) (checked 2026-12-19)
- [Mobile Verification Toolkit — Introduction](https://docs.mvt.re/en/latest/introduction/) (checked 2026-12-19)
- [Coalition Against Stalkerware — Information for survivors](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/) (checked 2026-12-19)
- [Zimperium — Mobile Security Alert: NSA Recommends Weekly Smartphone Reboots](https://www.zimperium.com/blog/mobile-security-alert-nsa-recommends-weekly-smartphone-reboots) (checked 2026-12-19)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Use Signal](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Use WhatsApp](https://ssd.eff.org/module/how-to-use-whatsapp) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How Do I Protect Myself Against Malware?](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-19)
- [Google Threat Intelligence Group — Russia-aligned actors targeting Signal Messenger](https://cloud.google.com/blog/topics/threat-intelligence/russia-targeting-signal-messenger) (checked 2026-12-19)
- [Amnesty International Security Lab — NSO Group tools abused WhatsApp to target human rights defenders with invasive spyware](https://securitylab.amnesty.org/latest/2019/10/nso-group-tools-abused-whatsapp-to-target-human-rights-defenders-with-invasive-spyware/) (checked 2026-12-19)
