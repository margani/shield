---
title: Trackers and location
description: How phones, apps, websites, Bluetooth tags and mobile towers track where you go, and what actually limits it.
lastChecked: 2026-12-19
---

## In short

Where you go can be tracked in several separate ways: **mobile towers** that see your phone, **apps** that read its location, companies that buy location data from apps, **Bluetooth trackers** such as AirTags hidden in a bag or car, **websites** that recognise your browser, and cameras and travel cards in the street. Each needs its own answer. No single setting stops them all.

## Why it matters

Location data can show where you sleep, where you work, which clinic you visit, who you meet and whether you were at a protest. Location data taken from apps is sold by data brokers and has been bought by police without a warrant. Small trackers have given stalkers and abusers a way to follow people.

> [!warning] If someone close to you may be tracking you
> Turning off sharing, removing a tracker or changing a password can alert them. Plan for safety first, from a device they have never touched: see [someone close to you](someone-close-to-you.md).

## What to do

### 1. Limit what apps know

1. **iPhone:** Settings > Privacy & Security > Location Services. For each app choose **Never**, **Ask Next Time** or **While Using the App** where you can. Turn off **Precise Location** for apps that only need your area, such as weather.
2. **Android:** touch and hold an app's icon, then App info > Permissions > Location. Choose "Allow only while using the app", "Ask every time" or "Don't allow", and turn off **Use precise location** if the app does not need it. Menu names vary between phones.
3. **Ad tracking, iPhone:** turn off Settings > Privacy & Security > Tracking > **Allow Apps to Request to Track**. Also turn off Settings > Privacy & Security > Apple Advertising > **Personalized Ads**.
4. **Ad ID, Android:** Settings > Security & privacy > Privacy controls > Ads > **Delete advertising ID**.
5. **Google:** **Timeline** (in Google Maps) is off by default; check that it is still off in your Google Account. Turning it off does not stop all saving: other settings, such as Web & App Activity, can still record location, including from your IP address.
6. Remove location from photos before sharing them ([photo metadata](photo-metadata.md)).

### 2. Limit tracking on the web

- Use a browser with tracker protection. Privacy Guides suggests **Mullvad Browser** (strong against fingerprinting, best used with a VPN), **Firefox** with Enhanced Tracking Protection set to **Strict**, or **Brave**. For anonymity use **Tor Browser**.
- Avoid "Continue with Google/Facebook" buttons. They connect what you do to your real account.
- Websites can tell your rough area from your IP address. A VPN shows them the VPN server instead (see [network surveillance](network-surveillance.md) for its limits).

### 3. Look for Bluetooth trackers

iPhones and Android phones (Android 6 or later) can warn you about an unfamiliar tracker that is moving with you.

1. **iPhone:** keep Bluetooth and Location Services on and Airplane Mode off. Set Settings > Notifications > Tracking Notifications > **Allow**. Turn on Significant Locations (Location Services > System Services) if you want an alert on arriving home. Keep iOS up to date (17.5 or later covers more makes of tracker).
2. **Android:** Settings > Safety & emergency > **Unknown tracker alerts** (on Android 11 and older: Settings > Google > Personal & device safety > Unknown tracker alerts). Turn on alerts, and use **Scan now** to check.
3. Do not rely on alerts. They can take up to 24 hours. Some trackers are not detected, and an AirTag whose owner shares it with you or someone travelling with you gives no alert. A speaker can also be disabled. Search by hand: bags, clothes, the car, behind the number plate.
4. EFF suggests the **AirGuard** app (Android and iPhone) as an extra check. It can miss trackers too.

### 4. When your movements must stay private

- Turning off GPS or using a VPN does not stop your carrier from locating the phone by the towers. The only sure answer is not to carry it, or to power it off completely.
- Airplane Mode: check that Wi-Fi and Bluetooth are off too, because they can be turned on separately. Some apps may still record GPS and send it later.
- A second phone carried with your main one can be linked to it, because they travel together.
- A missing or switched-off phone can also look unusual. Think about your own situation ([threat modelling](threat-modelling.md)).

## What this does not protect against

- **The mobile network:** while the phone is on the network, the carrier, anyone who can legally demand its records, and fake towers can locate it.
- **Tracking outside the phone:** number plate readers, police cameras and face recognition, and travel cards in your name. EFF suggests paying with cash where you can.
- **People and accounts:** someone with your account password can see shared or saved location.

## If it already happened

### You found a tracker

1. **If you feel unsafe, go to a safe public place** and contact police or a support service. Do this before going home, so the tracker does not reveal your address.
2. Turning off your own Bluetooth or location does **not** stop the tracker's owner seeing it.
3. To find it, use **Play Sound**, or **Find Nearby** if your phone offers it. On Android, playing the sound does not notify the owner.
4. Record it. Photograph where it was. Hold the white side of an AirTag to the top of an iPhone, or the back of an Android phone with NFC, to see its serial number and the last four digits of the owner's number. Take a screenshot. The number may be a spare one.
5. Decide before you disable it (your phone's alert has **Instructions to Disable**). The owner stops getting updates and, as EFF warns, will likely assume you found it; they may still see its last location. Police can sometimes ask the maker who owns a tracker, but some trackers reset when turned off and are then no longer linked to their owner. If the owner may be dangerous or you may report it, talking to police or a support service before disabling it can be the safer choice.
6. On Android, for some trackers you can instead pause your phone's location updates to them for up to 24 hours.

### Someone can see your location another way

1. Check location sharing in Find My, Google Maps and your family group. Remove people only when it is safe for them to notice.
2. Review app permissions.
3. From a safe device, change your Apple or Google [password](passwords.md), sign out other sessions and turn on [two-step sign-in](two-step-sign-in.md).
4. If your phone itself may be monitored, see [spyware](spyware.md).

## Sources

- [EFF Surveillance Self-Defense — Mobile Phones: Location Tracking](https://ssd.eff.org/module/mobile-phones-location-tracking) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Detect Bluetooth Trackers](https://ssd.eff.org/module/how-to-detect-bluetooth-trackers) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Get to Know Android Privacy and Security Settings](https://ssd.eff.org/module/how-to-get-to-know-android-privacy-and-security-settings) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — How to: Manage Your Digital Footprint](https://ssd.eff.org/module/how-to-manage-your-digital-footprint) (checked 2026-12-19)
- [Apple Support — If you get an alert about an AirTag or other tracker](https://support.apple.com/en-us/119874) (checked 2026-12-19)
- [Apple Support — If an app asks to track your activity](https://support.apple.com/en-us/102420) (checked 2026-12-19)
- [Apple Support — Control personalized ads](https://support.apple.com/en-us/105131) (checked 2026-12-19)
- [Apple iPhone User Guide — Control the location information you share on iPhone](https://support.apple.com/guide/iphone/control-the-location-information-you-share-iph3dd5f9be/ios) (checked 2026-12-19)
- [Android Help — Manage location permissions for apps](https://support.google.com/android/answer/6179507?hl=en) (checked 2026-12-19)
- [Android Help — Find unknown trackers](https://support.google.com/android/answer/13658562?hl=en) (checked 2026-12-19)
- [Google Account Help — Manage your Google Maps Timeline](https://support.google.com/accounts/answer/3118687?hl=en) (checked 2026-12-19)
- [Privacy Guides — Privacy Respecting Web Browsers for PC and Mac](https://www.privacyguides.org/en/desktop-browsers/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-19)
