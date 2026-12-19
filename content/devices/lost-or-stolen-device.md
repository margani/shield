---
title: Lost or stolen device
description: What to set up before your phone or laptop disappears, and the exact order of steps to take if it is stolen.
lastChecked: 2026-12-19
---

## In short

Speed matters when a phone or laptop goes missing. Before anything happens, turn on the built-in Find My (Apple), Find Hub (Android) or Find my device (Windows) features, [screen lock and encryption](screen-lock-and-encryption.md), a SIM PIN, and offline [backups](backups.md). If a device is stolen, lock or erase it remotely, freeze your mobile number at the carrier, and rotate critical passwords and sessions from another trusted device.

## Why it matters

Apple warns that a thief who has watched you enter your passcode can take the phone and use that passcode to change your Apple Account settings; Stolen Device Protection was built for exactly this. Even if a thief cannot unlock the phone, putting your SIM card into another phone lets them use your number for calls and texts, including SMS [two-step sign-in](two-step-sign-in.md) codes, unless a SIM PIN is set. Preparing beforehand turns a potential catastrophe into a manageable hardware loss.

## What to do

### Set these up before anything goes missing

- **Turn on remote locate and erase**: Enable **Find My** (Apple) or **Find Hub** (Android, formerly Find My Device). On Windows, **Find my device** can locate and lock a laptop, but only if you turned it on beforehand, use a personal Microsoft account with administrator rights, and have location turned on. Know how to sign into iCloud or Google from another browser without needing that phone for 2FA (keep offline backup codes or a second security key at home; Google advises two-step users to set up backup codes).
- **Turn on anti-theft locks** on iPhone: **Stolen Device Protection** (iOS 17.3 or later; it may already be on). Check Settings → Face ID & Passcode → Stolen Device Protection. For the strongest setting, open it and choose **Require Security Delay → Always**, so the delay also applies at home and work. It must be on before the phone is lost.
- **Turn on anti-theft locks** on Android: Settings → Google → All services → **Theft protection**. **Theft Detection Lock** locks the screen if someone snatches the phone and runs (it may not trigger while Wi-Fi or Bluetooth stays stable). **Offline Device Lock** locks it shortly after it goes offline. Turn on **Remote Lock** too: it needs a screen lock, an active SIM, a verified number, Find Hub and internet, and you can add a security question. Some phones with Android 15 or later also offer **Identity Check**, which asks for your fingerprint or face for sensitive changes away from trusted places. Features depend on your Android version and phone.
- **Set a SIM PIN**: Prevents anyone from putting your SIM into another phone and using your number for calls and texts.
- **Hide lock-screen notification previews**: so a thief holding the locked phone cannot read your 2FA texts (see [phone basics](phone-basics.md)).
- **Write down your device IMEI / serial number** in a safe place: Google says your mobile provider can use the IMEI to disable the phone, and Apple notes police may ask for the serial number.

> [!warning] Think before you locate or erase
> Actions on the account can be noticed by whoever holds the device: Lost Mode locks the screen and can show your message, and Windows shows a notice when someone locates it. Everyone who can sign in to your account, and family-sharing members on Apple, can also see where devices are. If an abuser, police or security forces have your device, read [someone close to you](someone-close-to-you.md) or [device searches and borders](device-searches-and-borders.md) before acting, and do not go to the location yourself.

### Beware of post-theft phishing

After a theft, you may get messages or calls claiming your phone has been found, designed to get your Apple or Google password. Apple says it will never contact you to say your iPhone or iPad has been found, and says not to show your contact details in Lost Mode if the device was stolen, because the thief might use them for this kind of social engineering. **Never click links in messages about a found phone**—only check `icloud.com/find` or `google.com/android/find` by typing the address yourself.

## What this does not protect against

- **If the thief saw your PIN before stealing the phone** and Stolen Device Protection was not active, they can unlock the device and attempt rapid password changes.
- **Remote lock or erase while offline**: Google says securing or erasing an Android phone needs it to have power and a mobile data or Wi-Fi connection. If the thief keeps it off or offline, the command cannot reach it; strong [screen lock and encryption](screen-lock-and-encryption.md) is what still protects the data.
- **Losing the data itself**: erasing or losing a phone loses anything that was not [backed up](backups.md).
- **Personal safety**: Apple advises not to try to recover a stolen device yourself; contact the police and share the location with them instead.

## If it already happened

After you recover the phone or replace it, and before you sell or repair any device, see [selling or repairing a device](selling-or-repairing-a-device.md). On an unfamiliar Wi-Fi, see [Wi-Fi and routers](wifi-and-routers.md).

Act immediately in this order from another clean device you trust:

1. **Mark it lost and lock it remotely**:
   - Apple: Open `icloud.com/find` (Apple says you can mark the device as lost there without a verification code) and turn on **Lost Mode**, which also suspends Apple Pay cards and passes on the device.
   - Android: Open `google.com/android/find` and choose **Mark as lost**, which locks the phone with its PIN, pattern or password. It needs the phone powered on, online, signed in to Google, Find Hub on and visible on Google Play. **Remote Lock** at `android.com/lock` works from your phone number; if the phone is offline it locks once it is back online. A friend's phone in guest mode can also run Find Hub.
   - If an iPhone did not have Find My on, you cannot lock or erase it: Apple says to change your Apple Account password right away.
   - **Erase** cannot be undone: Apple says to make sure you have tried everything else to find the device first. On Android, Google notes that after the phone is erased you can no longer find it in Find Hub. An erased Android phone needs your Google Account password to be used again, but erasing may not delete an SD card. Whatever you do, do not remove an iPhone from Find My: Apple says that removes Activation Lock and makes the phone easier to erase and resell.
2. **Suspend your SIM / phone line immediately**: Call your mobile carrier to suspend your account and the stolen SIM, to stop calls and texts on your number and [SIM-swap fraud](sim-swap-and-phone-fraud.md).
3. **Lock down your core accounts**:
   - Change your Apple Account / Google account password and sign out all devices. Apple says to remove the stolen device from your Apple Account device list, but not from Find My.
   - Change your primary email, password manager master passphrase, and banking passwords.
   - Revoke active sessions and remove any passkeys or 2FA entries tied to the stolen phone.
4. **Contact your bank** to freeze cards and watch for unauthorised transfers.
5. **File a police report** with the IMEI/serial number if required by your carrier, bank, or insurer. If reporting is not safe for you, do not feel obliged: locking the device and securing your accounts matters most.

## Sources

- [Apple Support — If your iPhone or iPad was stolen](https://support.apple.com/en-us/120837) (checked 2026-12-19)
- [Apple Support — How to find your lost iPhone or iPad](https://support.apple.com/en-us/101593) (checked 2026-12-19)
- [Apple Support — About Stolen Device Protection for iPhone](https://support.apple.com/en-us/120340) (checked 2026-12-19)
- [Apple Support — Use a SIM PIN for your iPhone or iPad](https://support.apple.com/en-us/118228) (checked 2026-12-19)
- [Android Help — Find, secure, or erase a lost Android device](https://support.google.com/android/answer/6160491) (checked 2026-12-19)
- [Android Help — Protect your personal data against theft](https://support.google.com/android/answer/15146908) (checked 2026-12-19)
- [Microsoft Support — Find and lock a lost Windows device](https://support.microsoft.com/en-us/account-billing/find-and-lock-a-lost-windows-device-890bf25e-b8ba-d3fe-8253-e98a12f26316) (checked 2026-12-19)
- [Federal Trade Commission — How To Protect Your Phone From Hackers](https://consumer.ftc.gov/articles/how-protect-your-phone-hackers) (checked 2026-12-19)
