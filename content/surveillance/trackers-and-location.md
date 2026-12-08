---
title: Trackers and location
description: How apps, websites, ad brokers, Bluetooth tags, and mobile towers track where you go—and what actually limits location tracking.
lastChecked: 2026-12-08
---

## In short

Your movements and browsing habits are tracked in multiple independent layers: **smartphone apps** reading GPS/Wi-Fi, **data brokers** buying ad-SDK location feeds, **Bluetooth tags** (like AirTags) slipped into bags or cars, **websites** using cookies and browser fingerprinting, and **mobile cell towers** recording which SIM is near which antenna. Limiting location permissions, disabling ad IDs, watching for unknown tracker alerts, and leaving your personal phone behind when movement secrecy matters each close different layers.

## Why it matters

Location data is among the most revealing information anyone can collect about you. Even "anonymised" location datasets easily identify where you sleep at night, where you work, which doctor or clinic you visit, who you meet, and whether you attended a protest. In personal safety cases, hidden Bluetooth trackers have also been abused to stalk people's cars and belongings.

## What to do

### 1. Cut app and advertising location tracking

- **Audit app location permissions**: Set almost all apps to **Ask Next Time** or **While Using the App** instead of **Always**, and turn off **Precise Location** for apps that only need your city (weather, news, shopping).
- **Turn off or reset Ad Tracking**: Disable **Allow Apps to Request to Track** (iOS) and **Delete Advertising ID** (Android). Turn off "Location History / Timeline" in Google Maps unless you genuinely want it saved.
- **Strip location from photos** before sharing them online (see [photo metadata](photo-metadata.md)).

### 2. Limit web trackers and fingerprinting

- Use a browser with built-in tracker and fingerprint protection (**Firefox** with Strict Enhanced Tracking Protection + **uBlock Origin**, **Brave**, or **Mullvad Browser / Tor Browser**).
- Avoid signing into the same Google/Meta account across every site via "Continue with Google/Facebook" buttons, which tie your browsing activity back to your real identity.

### 3. Watch for unwanted Bluetooth trackers

Modern iOS and Android phones share cross-platform **Unknown Tracker Alerts** when an unfamiliar AirTag, Tile, or Find My Device tag travels with you:

- Keep **Bluetooth** and **Unknown Tracker Alerts** enabled if you are concerned about physical stalking so your phone can warn you—and make sure your phone OS is updated ([updates](software-updates.md)).
- If your phone warns that an unfamiliar tag is moving with you, use the built-in **"Play Sound"** / **"Find Nearby"** option to locate it safely (in a public place if needed).

### 4. Know when Airplane Mode is NOT enough

If you are attending a sensitive meeting or protest where cell-tower records matter:

- Turning off GPS does **not** stop your mobile carrier from logging which cell towers your SIM connects to.
- Turning on Airplane Mode stops cellular radios while on, but remember **Wi-Fi and Bluetooth can still be turned back on independently**, and a phone left at home is the only guarantee it emits no radio signal near the venue (see EFF's guide on [attending protests](https://ssd.eff.org/module/attending-protest)).

## What this does not protect against

- **SIM-based cell-tower tracking**: As long as your phone connects to a mobile network, the carrier—and anyone with legal access or a fake cell tower—knows your approximate location.
- **Physical cameras and payment cards**: Automatic licence-plate readers, street CCTV, transit cards, and bank card swipes track physical presence regardless of phone settings.
- **Turning off location does not hide your IP address**: Websites and apps still see your approximate city/ISP from your IP unless you use a VPN or Tor (see [network surveillance](network-surveillance.md)).

## If it already happened

If you find an unknown Bluetooth tracker, discover an abusive partner tracking your location, or suspect an app exposed where you live:

1. **If you find an unknown physical tracker on your belongings or car**: Do not ignore the alert. Photograph it, check the serial number/instructions on your phone screen (on iOS/Android you can read the tag's partial owner info via NFC), disable it safely (removing the battery stops AirTag transmission), and contact police or support services if you feel unsafe—especially before taking it home so it does not reveal your home address.
2. **Check Apple Find My / Google Maps Location Sharing / Family Sharing** immediately and revoke access for anyone you do not trust.
3. **Revoke location permissions** across all third-party apps and change your Apple/Google [passwords](passwords.md) and active sessions if someone else knew them.

## Sources

- [Electronic Frontier Foundation — Attending Protests (Location and Mobile Privacy)](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [Apple Support — What to do if you get an alert that an AirTag or Find My accessory is with you](https://support.apple.com/) (checked 2026-12-08)
- [Google Support — Unknown tracker alerts on Android](https://support.google.com/) (checked 2026-12-08)
- [Privacy Guides — Tracking, Fingerprinting, and Browsers](https://www.privacyguides.org/en/) (checked 2026-12-08)
