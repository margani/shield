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

Most real-world spyware infections come from physical access or deceptive installs:

- Use a strong **passcode** (never share it, and do not leave phones unlocked) so nobody can physically install monitoring apps or pair unknown devices ([screen lock and encryption](screen-lock-and-encryption.md)).
- Install apps only from official stores, and periodically check **Device Admin, Accessibility Services, Battery/Background exemptions, VPNs, and Configuration Profiles** for anything unfamiliar (see [phone basics](phone-basics.md)).
- Watch for unexpected **Linked Devices** on WhatsApp, Signal, or Telegram, and unknown family-sharing / location-sharing members on Apple or Google.

### 2. Reduce exposure to targeted mercenary spyware (higher-risk users)

If your [threat model](threat-modelling.md) includes targeted state or commercial spyware (journalists, human rights defenders, researchers, lawyers, dissidents):

- **Turn on iOS Lockdown Mode** (or **Android Advanced Protection** / GrapheneOS): Apple's Lockdown Mode disables risky web technologies, message attachment previews, wired connections while locked, and other common zero-click entry paths.
- **Install [updates](software-updates.md) immediately**: Never wait weeks to apply iOS, Android, or browser security patches.
- **Reboot your phone regularly** (for example, once a day): Many advanced exploits live only in memory and do not survive a full power-off and restart—forcing attackers to re-infect and leaving more forensic traces (note: this disrupts non-persistent implants, not permanent ones).
- **Disable unneeded links/previews** and avoid opening unexpected files, links, or calls from strangers, especially via SMS or WhatsApp/iMessage.
- **Keep sensitive notes off the phone** or use disappearing messages so a future compromise exposes less history.

### 3. Beware fake "anti-spyware scanner" apps

Random "Pegasus detector" apps in app stores are mostly scams or adware. Legitimate forensic screening relies on inspecting system diagnostics and backups with open-source tools like Amnesty International's **Mobile Verification Toolkit (MVT)**—and interpreting MVT output takes trained analysts.

## What this does not protect against

- **Unknown zero-day exploits without Lockdown Mode**: Even an up-to-date phone can be vulnerable to brand-new zero-click flaws, though Lockdown Mode and hardened OSes significantly raise the cost and failure rate for attackers.
- **Physical surveillance or unlocked seizure**: Spyware defences do not protect against hidden cameras in a room, informants, or someone taking your unlocked device.
- **Persistent/re-infectable threats**: A reboot may clear a memory-only implant temporarily, but if the attacker still targets the same unpatched channel or account, they can try again.

## If it already happened

If you received an official **Apple or Google threat notification** warning of mercenary spyware, or have concrete signs of stalkerware:

1. **Pause and do not immediately wipe the phone if you want forensic investigation**: Factory resetting destroys the logs needed by researchers to prove what happened (unless immediate safety requires wiping or switching devices—talk to help first if safe).
2. **Stop using that device for sensitive communications** and switch to a clean, separate phone/computer on a separate network.
3. **For journalists, activists, or civil society targets**: Contact the **[Access Now Digital Security Helpline](https://www.accessnow.org/help/)** immediately—they work with labs like Citizen Lab and Amnesty Security Lab (using tools like **MVT**) to verify spyware safely.
4. **If you are facing domestic abuse / stalkerware**: Reach out to local domestic-violence support before changing settings or deleting the app if the abuser might notice and retaliate physically—plan safely on a separate device.

## Sources

- [Apple Support — About Lockdown Mode](https://support.apple.com/) (checked 2026-12-08)
- [Citizen Lab — Research on Mercenary Spyware](https://citizenlab.ca/) (checked 2026-12-08)
- [Amnesty International Security Lab — Mobile Verification Toolkit (MVT)](https://mvt.re/) (checked 2026-12-08)
- [Access Now — Digital Security Helpline](https://www.accessnow.org/help/) (checked 2026-12-08)
