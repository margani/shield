---
title: Trackers and location
description: How apps, websites, ad brokers, Bluetooth tags, and mobile towers track where you go—and what actually limits location tracking.
lastChecked: 2026-12-08
---

## In short

Your movements and browsing habits are tracked in multiple independent layers: **smartphone apps** reading GPS/Wi-Fi, **data brokers** buying ad-SDK location feeds, **Bluetooth tags** (like AirTags) slipped into bags or cars, **websites** using cookies and browser fingerprinting, and **mobile cell towers** recording which SIM is near which antenna. Limiting location permissions, disabling ad IDs, watching for unknown tracker alerts, and leaving your personal phone behind when movement secrecy matters each close different layers.

## Why it matters

Location data is among the most revealing information anyone can collect about you: it can show where you sleep at night, where you work, which doctor or clinic you visit, who you meet, and whether you attended a protest. Data brokers assemble and sell detailed datasets to whoever wants to buy them, including law enforcement. Small Bluetooth trackers slipped into a bag or car have also given stalkers and abusers a way to follow a person's location.

## What to do

### 1. Cut app and advertising location tracking

- **Audit app location permissions**: Set almost all apps to **Ask Next Time** or **While Using the App** instead of **Always**, and turn off **Precise Location** for apps that only need your city (weather, news, shopping).
- **Turn off ad tracking**: On iPhone, turn off **Allow Apps to Request to Track** (Settings > Privacy & Security > Tracking). On Android, go to Settings > Security & privacy > Privacy controls > Ads and tap **Delete advertising ID** (menu names vary by manufacturer). Make sure Location History is turned off in your Google account unless you genuinely want it saved.
- **Strip location from photos** before sharing them online (see [photo metadata](photo-metadata.md)).

### 2. Limit web trackers and fingerprinting

- Use a browser with built-in tracker protection. Privacy Guides recommends **Mullvad Browser** for strong anti-fingerprinting out of the box, **Firefox** with Enhanced Tracking Protection set to **Strict**, or **Brave** if you need a Chromium browser; **Tor Browser** also hides your IP address.
- Avoid signing into the same Google/Meta account across every site via "Continue with Google/Facebook" buttons, which tie your browsing activity back to your real identity.

### 3. Watch for unwanted Bluetooth trackers

Recent iPhones and Android phones (Android 6 or later) can alert you when an unfamiliar tracker that works with Apple's Find My network or Google's Find Hub network—such as an AirTag—is moving with you:

- On iPhone, keep **Bluetooth** and **Location Services** on and Airplane Mode off so the alerts can work, and keep your phone updated ([updates](software-updates.md)).
- The alerts do not catch everything. Trackers outside these networks may not trigger them, EFF found that some supported models were not always detected, and an AirTag whose owner has shared it with you or someone you travel with gives no alert at all. On Android, EFF suggests the **AirGuard** app as an extra check.
- If your phone warns that an unfamiliar tracker is moving with you, use **Play Sound** (and **Find Nearby** where your phone offers it) to locate it—in a public place if needed. On Android, playing the sound does not notify the owner.

### 4. Know when Airplane Mode is NOT enough

If you are attending a sensitive meeting or protest where cell-tower records matter:

- Turning off GPS does **not** stop your mobile carrier from logging which cell towers your SIM connects to.
- Airplane Mode stops the cellular radio, but **Wi-Fi and Bluetooth can be switched back on separately**, so check that they are off too. Even then, some apps may record your GPS location and send it once you reconnect. Only switching the phone fully off, or leaving it at home, reliably stops this (see EFF's guide on [attending protests](https://ssd.eff.org/module/attending-protest)).
- A second phone you carry alongside your main one can be linked to it, because the two travel together.

## What this does not protect against

- **SIM-based cell-tower tracking**: As long as your phone connects to a mobile network, the carrier—and anyone with legal access or a fake cell tower—knows your approximate location.
- **Cameras, plate readers and cards**: Phone settings do not reach tracking outside the phone. EFF notes that automatic licence-plate readers record the plates of cars driving through an area, that police cameras and face recognition can identify people at protests, and that transit cards linked to you can reveal your travel; it suggests paying with cash where you can.
- **Turning off location does not hide your IP address**: EFF notes that your IP address gives an indication of your general location; a VPN masks it, so to a website you appear to be wherever the VPN server is (see [network surveillance](network-surveillance.md)).

## If it already happened

If you find an unknown Bluetooth tracker, discover an abusive partner tracking your location, or suspect an app exposed where you live:

1. **If you find an unknown physical tracker on your belongings or car**: Do not ignore the alert. Turning off Bluetooth or location, or turning on Airplane Mode, does **not** stop the tracker reporting its location. Photograph it. Hold the top of an iPhone or an NFC-capable Android phone to an AirTag's white side to see its serial number and the last four digits of the owner's phone number; take a screenshot as a record. To stop it sharing its location, follow **Instructions to Disable** on your phone—but the owner will then stop getting updates, which they may notice, so if the owner may be dangerous, consider your safety first. If you feel unsafe, go to a safe public place and contact the police or a support service—especially before going home, so the tracker does not reveal your home address.
2. **Check Apple Find My / Google Maps Location Sharing / Family Sharing** immediately and revoke access for anyone you do not trust.
3. **Revoke location permissions** across all third-party apps and change your Apple/Google [passwords](passwords.md) and active sessions if someone else knew them.

## Sources

- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — How to: Detect Bluetooth Trackers](https://ssd.eff.org/module/how-to-detect-bluetooth-trackers) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — How to: Get to Know Android Privacy and Security Settings](https://ssd.eff.org/module/how-to-get-to-know-android-privacy-and-security-settings) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — How to: Manage Your Digital Footprint](https://ssd.eff.org/module/how-to-manage-your-digital-footprint) (checked 2026-12-08)
- [Apple Support — What to do if you get an alert that an AirTag, set of AirPods, Find My network accessory, or compatible Bluetooth location-tracking device is with you](https://support.apple.com/en-us/119874) (checked 2026-12-08)
- [Apple Support — If an app asks to track your activity](https://support.apple.com/en-us/102420) (checked 2026-12-08)
- [Apple iPhone User Guide — Control the location information you share on iPhone](https://support.apple.com/guide/iphone/control-the-location-information-you-share-iph3dd5f9be/ios) (checked 2026-12-08)
- [Android Help — Find unknown trackers](https://support.google.com/android/answer/13658562?hl=en) (checked 2026-12-08)
- [Privacy Guides — Privacy Respecting Web Browsers for PC and Mac](https://www.privacyguides.org/en/desktop-browsers/) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you) (checked 2026-12-08)
