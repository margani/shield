---
title: Internet shutdowns
description: How to prepare for an internet shutdown or heavy throttling, stay in touch with the people who matter, and what does and does not work when the network goes dark.
lastChecked: 2026-12-19
---

## In short

Governments sometimes cut the internet completely, slow it to a crawl, or block particular apps, often around protests, unrest and elections. **Prepare before it happens:** write down key phone numbers and addresses on paper, download offline maps, agree with family on where to meet and when to check in, and keep important files on a device or paper copy. **A VPN or Tor can help when only some sites are blocked or the connection is slow, but nothing that uses the internet works in a full blackout.** SMS and normal calls may still work, but they are not private.

## Why it matters

- **Shutdowns are common.** Access Now's #KeepItOn coalition counted at least 313 shutdowns in 52 countries in 2025.
- **They come in different forms.** Access Now describes full network disruption, throttling (slowing the connection until it is barely usable) and blocking of specific platforms, and its taxonomy lists eight types. What helps depends on which one you face.
- **A full shutdown can take phones down too.** The Committee to Protect Journalists (CPJ) notes that a total shutdown may also cut landlines and mobile networks.
- **They are often predictable.** CPJ advises expecting them around unrest, protests and elections, so you can prepare in calm times.
- **During a shutdown, people turn to less secure options.** Access Now warns you may have to weigh using an insecure tool against not communicating at all.

## What to do

### Before: prepare while the internet works

1. **Write down important contacts on paper**: family, a doctor, a lawyer, a friend outside the area. Phone contact lists in the cloud may not load.
2. **Agree a plan with your family or group.** CPJ advises deciding in advance where and when you will meet in person if you cannot reach each other. Agree a regular check-in time and what to do if someone misses it.
3. **Download offline maps.**
   - **Android (Google Maps):** search for a place, then tap More > Download offline map. Google says offline maps expire and must be updated before they do; when one expires in 15 days or less and you are on Wi-Fi, the app tries to update it automatically; offline you get driving directions but no transit, walking or cycling directions and no traffic. Offline maps are not available in some countries.
   - **iPhone (Apple Maps):** tap your picture or initials > Offline Maps > Add Offline Map. Apple says offline maps are not available in all countries or regions.
4. **Save what you need offline.** CPJ and Access Now suggest printing key documents and guides, and keeping copies on a USB drive. Encrypt the drive if it holds anything sensitive (Access Now mentions VeraCrypt).
5. **Install circumvention tools now.** Access Now warns that governments often block VPN providers during a shutdown, which makes a tool hard to install once the block is in place, and recommends downloading several VPNs in advance. CPJ also advises having more than one messaging app, in case one is blocked. See [censorship and circumvention](censorship-and-circumvention.md). CPJ warns that some governments outlaw VPNs; check the risk where you live.
6. **Consider an offline messenger** (see below), and add contacts while you can meet them.

### During a slowdown or partial block

- **Try your VPN or Tor.** CPJ and Access Now say a VPN can help when specific services are blocked. Keep more than one, because some may be blocked too.
- **Use the lightest option.** Text works better than photos or video on a throttled connection.
- **Be careful sharing apps.** On Android you can share app files (APKs) with others or use F-Droid, but CPJ warns these are not vetted the way app stores are; only take them from people you trust.

### During a full blackout

- **Internet tools stop.** CPJ: "A VPN will not help you during a complete internet shutdown." The same is true of Tor and any app that needs the internet.
- **SMS and calls may work but are not private.** CPJ advises avoiding them for sensitive information, because they can be intercepted through the telephone company. Keep messages short and assume they are read.
- **Offline messaging over Bluetooth or Wi-Fi:**
  - **Briar** (Android) can send messages directly between nearby phones over Bluetooth or Wi-Fi when the internet is down, and over Tor when it is up. Messages are end-to-end encrypted. A 2017 audit by Cure53 found issues that were fixed before release and described a good level of privacy and security. Limits: the range is short, you must add contacts, ideally in person by scanning each other's QR codes, and messages only arrive when both phones are in range and on.
  - **Bridgefy** is often mentioned for messaging over longer distances; CPJ says it has fewer security features than Briar. In 2020 and again in 2021, researchers at Royal Holloway, University of London found serious flaws, including a way to impersonate other users and an attack that could read about half of encrypted one-to-one messages. The developers fixed that main flaw in August 2021, but the researchers recommended avoiding Bridgefy until its developers commit to regular public security audits by respected outside auditors. Do not use it for anything sensitive.
  - CPJ also warns that Bluetooth, Wi-Fi Direct and NFC sharing are not secure in themselves; turn them off after use.
- **Carry information by hand.** Access Now suggests sending encrypted USB drives with someone who is leaving the area ("sneakernet").

### Satellite internet and foreign SIM cards

Access Now and CPJ mention satellite connections and roaming SIM cards from neighbouring countries as ways to get online during a blackout, but both warn of serious risks:

- **Satellite equipment can reveal your location**, and Access Now says it is easy for authorities to monitor satellite communications. In some countries owning a satellite handset is a crime.
- **Iran:** according to RFE/RL and Iran International, Iran passed a law in 2025 making the use, possession, purchase, sale or import of unlicensed satellite internet equipment such as Starlink a crime, punishable by six months to two years in prison and confiscation of the equipment, and by death if the authorities say it was done for "espionage" or against the state. Al-Monitor reported that the Guardian Council approved it in October 2025, and that activists and lawyers warn its vague terms can be used against ordinary activity such as posting online.
- **A roaming SIM** can still reveal your location. CPJ advises checking the law before using either.

## What this does not protect against

- **No tool works without any network.** Offline messengers need the other phone nearby; a VPN needs some internet.
- **SMS, calls and roaming SIMs are not private** and can reveal where you are.
- **Offline maps and files do not update**, so road closures or new dangers will not show.
- **Being found with tools or files.** A phone full of VPNs, satellite gear or documents can put you at risk if you are stopped and searched. See [device searches and borders](device-searches-and-borders.md). CPJ advises keeping sensitive information off your devices.
- **Measuring and reporting shutdowns** has risks of its own. Access Now warns that running censorship-testing apps such as OONI Probe can help authorities identify you in some countries, and CPJ notes that documenting blocked sites can put you at risk. In Iran, RFE/RL reports that the 2025 espionage bill also criminalises sharing images or videos with foreign media, with penalties up to execution.

## If it already happened

1. Use your offline plan: check-in times, meeting places, paper contacts.
2. Save battery. Text instead of calling, and keep sensitive things out of SMS.
3. If only some apps are blocked, try your VPNs and Tor. If nothing loads, stop trying online tools and use offline options.
4. If you are a journalist, activist or human rights defender, **Access Now's Digital Security Helpline** answers around the clock once you can get online, and CPJ offers advice for journalists.
5. Afterwards, check your apps and phone for updates, and remove anything you would not want found if searched.

## Sources

- [Access Now — #KeepItOn: fighting internet shutdowns around the world](https://www.accessnow.org/campaign/keepiton/) (checked 2026-12-19)
- [Access Now — Internet shutdown types and taxonomy](https://www.accessnow.org/publication/internet-shutdown-types/) (checked 2026-12-19)
- [Access Now — #KeepItOn: Internet shutdowns and elections handbook (PDF)](https://www.accessnow.org/wp-content/uploads/2021/04/KeepItOn-Internet-shutdowns-and-elections-handbook-1.pdf) (checked 2026-12-19)
- [CPJ — Digital Safety: Internet shutdowns](https://cpj.org/2021/04/digital-safety-internet-shutdowns/) (checked 2026-12-19)
- [Briar Project — How it works](https://briarproject.org/how-it-works/) (checked 2026-12-19)
- [Briar Project — Briar user manual](https://briarproject.org/manual/) (checked 2026-12-19)
- [Briar Project — Briar releases beta, passes security audit](https://briarproject.org/news/2017-beta-released-security-audit/) (checked 2026-12-19)
- [Royal Holloway, University of London — Royal Holloway cryptographers urge caution over use of secure messaging app](https://royalholloway.ac.uk/about-us/news/royal-holloway-cryptographers-urge-caution-over-use-of-secure-messaging-app) (checked 2026-12-19)
- [Google Maps Help — Download areas and navigate offline in Google Maps](https://support.google.com/maps/answer/6291838?hl=en) (checked 2026-12-19)
- [Apple — iPhone User Guide: Download offline maps on iPhone](https://support.apple.com/guide/iphone/iphcfb5f5bc6/ios) (checked 2026-12-19)
- [RFE/RL — Fears of more executions as Iran's new espionage bill raises alarm](https://www.rferl.org/a/farda-briefing-iran-spying-israel/33462902.html) (checked 2026-12-19)
- [Iran International — New Iran law to up Starlink punishments, use for spying will carry death](https://www.iranintl.com/en/202510093488) (checked 2026-12-19)
- [Al-Monitor — Reeling from Israel war, Iran expands espionage law, bans Starlink use](https://www.al-monitor.com/originals/2025/10/reeling-israel-war-iran-expands-espionage-law-bans-starlink-use) (checked 2026-12-19)
