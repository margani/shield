---
title: Spyware
description: Understanding stalkerware and mercenary spyware—how infections happen, what helps reduce risk, and where to get real forensic help.
lastChecked: 2026-12-08
---

## In short

Spyware secretly watches what happens on a phone or computer—reading messages, logging keystrokes, turning on cameras/microphones, or tracking location. It ranges from **consumer stalkerware** (installed physically by an abusive partner or via sketchy apps) to **mercenary spyware** like Pegasus (delivered via zero-click exploits against journalists, activists, and officials). Keeping devices updated, using **Lockdown Mode** or **Advanced Protection** if at high risk, avoiding sideloaded apps, and rebooting regularly reduce risk, though **no setting guarantees immunity** against a well-funded targeted attack.

## Why it matters

When spyware is on a device, it bypasses [end-to-end encryption](end-to-end-encryption.md), VPNs, and strong passwords because it reads data straight from the unlocked device itself. At the same time, worrying needlessly about Pegasus when the real threat is an ex-partner who knows your phone passcode—or a trojanised VPN app—leads to the wrong precautions. Distinguishing **physical/app stalkerware** from **remote zero-click spyware** helps you take sensible steps.

## What to do

### 1. Defend against everyday stalkerware and spy-apps

Stalkerware usually needs someone to have your phone in their hands and be able to unlock it:

- Use a strong **passcode** (never share it), and set the phone to lock quickly when you are not using it, so nobody can physically install monitoring apps or pair unknown devices ([screen lock and encryption](screen-lock-and-encryption.md)).
- Install apps only from official stores. Stalkerware is typically installed from outside the official store, often as a hidden app: on Android, look for apps you did not install yourself (see [phone basics](phone-basics.md)). On iPhone, some stalkerware reads your iCloud backups, so check under Settings > [your name] > your device whether **iCloud Backup** is on when you never turned it on.
- A reputable antivirus app can detect most stalkerware. A fast-draining battery or unexplained data use *may* be a sign, but some stalkerware shows no signs at all.
- Watch for unexpected **Linked Devices** in your messengers (in Signal, the EFF advises unlinking any device there you do not recognise), and unknown family-sharing / location-sharing members on Apple or Google.

### 2. Reduce exposure to targeted mercenary spyware (higher-risk users)

If your [threat model](threat-modelling.md) includes targeted state or commercial spyware (journalists, human rights defenders, researchers, lawyers, dissidents):

- **Turn on iPhone Lockdown Mode** (Settings > Privacy & Security > Lockdown Mode, iOS 16 or later) or **Android Advanced Protection** on phones that support it (Settings > Security & privacy, then under Advanced Protection turn on **Device protection**; it needs a screen lock and may need a restart). Lockdown Mode blocks most message attachment types and link previews, blocks some complex web technologies, turns off 2G and 3G, and refuses wired accessories while the phone is locked.
- **Install [updates](software-updates.md) immediately**: Never wait weeks to apply iOS, Android, or browser security patches.
- **Reboot your phone regularly** (the US NSA's guidance says once a week): some advanced exploits live only in memory and do not survive a restart, so the attacker has to infect the phone again. This only works sometimes—an attacker with a zero-click exploit can simply send it again.
- **Don't open links or attachments from unknown senders**, as Apple advises; Lockdown Mode (above) also blocks link previews in Messages.
- **Keep link previews off**: EFF warns that a link preview can reveal to the website that you are sharing it on Signal. Signal's previews are off by default; if you turned them on, turn off **Generate Link Previews** under Chats.
- **Treat strange calls from unknown numbers as a warning sign, not a safe ignore**: Amnesty International reports that in 2019 a WhatsApp flaw let attackers try to install spyware with a call the target did not even need to answer, possibly several times during the night, and the attacker may have erased the call from the call log. Keep WhatsApp and your phone updated; if you are at high risk and notice calls like this, take a screenshot of the call log and ask an expert for help.
- **Use disappearing messages** for sensitive chats: in Signal they are removed from your device and your contacts' devices, so a later compromise finds less history (though the people you talk to can still take screenshots).

### 3. Beware fake "anti-spyware scanner" apps

Do not trust an app that promises to "detect Pegasus" with one tap. Real forensic checks for mercenary spyware use tools like the open-source **Mobile Verification Toolkit (MVT)**, built by Amnesty International's Security Lab. Even MVT's own makers say it is not meant for people to check their own phones: its results need expert interpretation, and finding nothing with public indicators does not prove a phone is clean.

## What this does not protect against

- **Unknown zero-day exploits without Lockdown Mode**: Even an up-to-date phone can be vulnerable to brand-new zero-click flaws, though Lockdown Mode and Advanced Protection are designed to make such attacks harder.
- **Physical surveillance or unlocked seizure**: Spyware defences do not protect against hidden cameras in a room, informants, or someone taking your unlocked device.
- **Persistent/re-infectable threats**: A reboot may clear a memory-only implant temporarily, but if the attacker still targets the same unpatched channel or account, they can try again.

## If it already happened

If you received an official **Apple threat notification** warning of mercenary spyware, or have concrete signs of stalkerware:

Apple's real threat notifications appear on your device and at the top of account.apple.com once you sign in. They never ask you to click a link, open a file, install anything, or give your password or a code—a "warning" that does is itself a phishing attempt.

1. **Pause and do not immediately wipe the phone if you want forensic investigation**: Deleting spyware or factory resetting the phone also deletes the evidence of what happened (unless immediate safety requires wiping or switching devices—talk to help first if safe). Once evidence is no longer needed, a new phone is the surest fix for stalkerware, and a factory reset is almost as effective.
2. **Stop using that device for sensitive communications** and switch to a clean, separate phone/computer on a separate network.
3. **For journalists, activists, or civil society targets**: Contact the **[Access Now Digital Security Helpline](https://www.accessnow.org/help/)** immediately. It is free and open 24/7, and Apple itself points threat-notification recipients to it. MVT's makers name Access Now's Helpline and Amnesty International's Security Lab as places that offer forensic help. The Helpline works in 10 languages, including English and Arabic but not Persian.
4. **If you are facing domestic abuse / stalkerware**: Removing stalkerware or making big changes may be noticed by the abuser and make the abuse worse. Before changing settings or deleting the app, make a safety plan with a local domestic-violence support service, using a safer device.

## Sources

- [Apple Support — About Lockdown Mode](https://support.apple.com/en-us/105120) (checked 2026-12-08)
- [Apple Support — About Apple threat notifications and protecting against mercenary spyware](https://support.apple.com/en-us/102174) (checked 2026-12-08)
- [Android Help — Improve device security with Advanced Protection for Android](https://support.google.com/android/answer/16339980?hl=en) (checked 2026-12-08)
- [Mobile Verification Toolkit — Introduction](https://docs.mvt.re/en/latest/introduction/) (checked 2026-12-08)
- [Coalition Against Stalkerware — Information for survivors](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/) (checked 2026-12-08)
- [SecurityWeek — Turn Off, Turn On: Simple Step Can Thwart Top Phone Hackers](https://www.securityweek.com/turn-turn-simple-step-can-thwart-top-phone-hackers/) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Use Signal (Surveillance Self-Defense)](https://ssd.eff.org/module/how-to-use-signal) (checked 2026-12-08)
- [Amnesty International Security Lab — NSO Group tools abused WhatsApp to target human rights defenders with invasive spyware](https://securitylab.amnesty.org/latest/2019/10/nso-group-tools-abused-whatsapp-to-target-human-rights-defenders-with-invasive-spyware/) (checked 2026-12-08)
