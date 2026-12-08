---
title: Lost or stolen device
description: What to set up before your phone or laptop disappears, and the exact order of steps to take if it is stolen.
lastChecked: 2026-12-08
---

## In short

Speed matters when a phone or laptop goes missing. Before anything happens, turn on built-in Find My / Find My Device features, [screen lock and encryption](screen-lock-and-encryption.md), a SIM PIN, and offline [backups](backups.md). If a device is stolen, lock or erase it remotely, freeze your mobile number at the carrier, and rotate critical passwords and sessions from another trusted device.

## Why it matters

Modern device theft is rarely about selling hardware for parts—thieves increasingly watch someone type a PIN in public, snatch the unlocked phone, and race to lock the owner out of their Apple Account, Google account, banking apps, and password manager within minutes. Even if a thief cannot unlock the phone, removing the SIM card into another phone lets them intercept SMS [two-step sign-in](two-step-sign-in.md) codes unless a SIM PIN is set. Preparing beforehand turns a potential catastrophe into a manageable hardware loss.

## What to do

### Set these up before anything goes missing

- **Turn on remote locate and erase**: Enable **Find My** (Apple) or **Find My Device** (Android / Windows), and know how to sign into iCloud or Google from another browser without needing that phone for 2FA (keep offline backup codes or a second security key at home).
- **Turn on anti-theft locks**: Enable **Stolen Device Protection** on iPhone and **Theft Detection Lock / Offline Device Lock** on Android.
- **Set a SIM PIN**: Prevents anyone from inserting your SIM into another phone to hijack calls and SMS codes.
- **Hide lock-screen previews and quick toggles**: Prevent thieves from reading 2FA texts or turning on Airplane Mode from the lock screen (see [phone basics](phone-basics.md)).
- **Write down your device IMEI / serial number** in a safe place (you need it for police reports and carrier blacklisting).

### Beware of post-theft phishing

Days after a phone is stolen, thieves frequently send fake SMS or WhatsApp messages pretending to be "Apple Support" or "Find My" saying *"Your lost iPhone was located—click here to view its location"* to trick you into entering your Apple or Google credentials so they can remove Activation Lock. **Never click links in messages about a found phone**—only check `icloud.com/find` or `google.com/android/find` by typing the address yourself.

## What this does not protect against

- **If the thief saw your PIN before stealing the phone** and Stolen Device Protection was not active, they can unlock the device and attempt rapid password changes.
- **Remote wipe while offline**: A remote erase command only executes once the stolen device reconnects to Wi-Fi or mobile data. If the thief keeps it in a Faraday bag or turns it off permanently, the wipe stays pending (though strong [screen lock and encryption](screen-lock-and-encryption.md) keeps the data unreadable).
- **Personal safety**: Never track a stolen device to a stranger's address and confront them yourself; share the location with police instead.

## If it already happened

Act immediately in this order from another clean device you trust:

1. **Mark it lost and lock it remotely**:
   - Apple: Open `icloud.com/find` (note: you can use the Find Devices option even without a 2FA code), enable **Lost Mode**, and suspend payment cards.
   - Android: Open `google.com/android/find` and lock the device.
   - If the phone was unlocked when stolen or you are certain you will not recover it safely, trigger **Remote Erase** (wait to remove it from your Apple/Google account, because removing it turns off Activation Lock / Theft Protection!).
2. **Suspend your SIM / phone line immediately**: Call your mobile carrier to block the stolen SIM and prevent SMS interception or [SIM-swap fraud](sim-swap-and-phone-fraud.md).
3. **Lock down your core accounts**:
   - Change your Apple Account / Google account password and sign out all devices.
   - Change your primary email, password manager master passphrase, and banking passwords.
   - Revoke active sessions and remove any passkeys or 2FA entries tied to the stolen phone.
4. **Contact your bank** to freeze cards and watch for unauthorised transfers.
5. **File a police report** with the IMEI/serial number if required by your carrier, bank, or insurer.

## Sources

- [Apple Support — If your iPhone or iPad was stolen](https://support.apple.com/) (checked 2026-12-08)
- [Google Support — Find, lock, or erase a lost Android device](https://support.google.com/) (checked 2026-12-08)
- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [Federal Trade Commission — What to do if your phone is stolen](https://consumer.ftc.gov/) (checked 2026-12-08)
