---
title: Malicious apps and files
description: How fake VPN apps, APKs shared in chats, macro-laden Office files, fake CAPTCHAs, and search-ad installers infect devices—and how to open files safely.
lastChecked: 2026-12-08
---

## In short

Attackers often hide malware inside things people actively want, such as VPN apps or software advertised in search results. Install apps **only from official stores or the developer's own site**, keep **system updates and built-in malware defences on**, never install random chat-group APKs, and treat unexpected documents or scripts with suspicion.

## Why it matters

Once malicious software runs on your phone or computer, it can read your files, contacts and messages, track your location, switch on the microphone and camera, or encrypt everything for ransom. People looking for circumvention tools are a target: in 2025 Lookout reported Android spyware disguised as VPN apps and promoted through Telegram channels to English- and Farsi-speaking users, with themes opposed to the Iranian government.

## What to do

### 1. Stick to verified sources for apps and tools

- **Mobile**: Install from the official **Apple App Store** or **Google Play Store**. On Android, keep **Google Play Protect** on: it scans apps from Play and from other sources and can turn off or remove harmful ones. Its limit: it can be switched off, and no scanner catches everything. Avoid APK files shared on Telegram channels, WhatsApp forwards, or random download blogs.
- **Avoid cracked/pirated installers and "modded" messengers**: you cannot check who changed them or what they added.
- **Desktop**: Download from the developer's official domain (typed or bookmarked, not from search ads—criminals buy ads that lead to lookalike download sites). For high-risk tools like Tor Browser, verify the developer's signature, which confirms the download was not modified by an attacker.

### 2. Beware common file traps

- **Double extensions & hidden executables**: MITRE ATT&CK describes files such as `invoice.pdf.exe` that Windows shows as `invoice.pdf` because it hides known file extensions by default; the real ending is often `.exe`, `.lnk`, `.hta` or `.scr`, behind a first extension that looks like a document or picture. In Windows File Explorer, turn on **View > Show > File name extensions** so you see the real ending.
- **Macro-enabled Office files**: Never click **"Enable Content / Enable Macros"** on a Word or Excel file received from an unknown sender—or even a friend's email if you were not expecting it. Office on Windows now blocks macros in files from the internet by default; do not work around that block.
- **Fake CAPTCHAs telling you to paste commands**: Never open the Windows Run dialog (`Win + R`), Terminal or PowerShell to paste a command a webpage tells you to run "to prove you are human". Microsoft reports this trick ("ClickFix") hitting thousands of devices every day.

### 3. Open risky files safely

- If you must look at a suspicious document, consider opening it in a cloud viewer such as Google Drive instead of on your own device. Its limit: Google then has a copy of the file.
- If you are a journalist or researcher handling untrusted attachments from strangers, open them on a separate device that holds none of your other data—never on your main work laptop.
- **Do not over-trust online file scanners**: A file you upload to a scanner such as VirusTotal may be visible to people who work for the service—never upload sensitive personal or confidential files there.

## What this does not protect against

- **Malicious apps that sneak into official stores**: Store checks and scanners like Play Protect do not catch everything—check the developer name and the permissions an app asks for.
- **Zero-day document exploits**: Even a standard PDF or image can carry an exploit against an unpatched device, which is why automatic [updates](software-updates.md) matter. Apple's Lockdown Mode is an extra option meant for the very few people who might be personally targeted by sophisticated attacks.

## If it already happened

If you installed a sketchy app, clicked "Enable Macros", or ran an untrusted installer:

1. **Disconnect from Wi-Fi and mobile data / Ethernet immediately** to stop data theft or remote commands.
2. **On a phone**: Uninstall the suspicious app. On Android, keep Google Play Protect on, since it can turn off or remove harmful apps. On iPhone, open Settings > General > VPN & Device Management: Apple says a configuration profile you did not install can manage settings and may give access to data or location, so delete any you do not recognise (unless the phone belongs to your work or school) and restart. If in doubt, save your personal photos and contacts and factory-reset the phone: the Coalition Against Stalkerware calls a reset almost as effective as getting a new phone. **If someone close to you may have installed it**, the Coalition warns that removing it may alert them and deletes evidence, so remove it only if you believe it is safe, ideally with help from a support organisation.
3. **On a computer**: Run a full scan with Windows Security or your OS security tools—and if you think malware ran, consider **wiping and reinstalling the OS cleanly** from trusted installation media.
4. **From a separate clean device**, change every important [password](passwords.md) (especially any saved in the browser or unlocked during the infection) and revoke all active sessions.

## Sources

- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware? (Surveillance Self-Defense)](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-08)
- [Electronic Frontier Foundation — How to: Avoid Phishing Attacks (Surveillance Self-Defense)](https://ssd.eff.org/module/how-avoid-phishing-attacks) (checked 2026-12-08)
- [Lookout — Lookout Discovers Iranian APT MuddyWater Leveraging DCHSpy During Israel-Iran Conflict](https://security.lookout.com/threat-intelligence/article/lookout-discovers-iranian-dchsy-surveillanceware) (checked 2026-12-08)
- [Google Play Help — Use Google Play Protect to help keep your apps safe & your data private](https://support.google.com/googleplay/answer/2812853) (checked 2026-12-08)
- [FBI Internet Crime Complaint Center (IC3) — Cyber Criminals Impersonating Brands Using Search Engine Advertisement Services to Defraud Users](https://www.ic3.gov/PSA/2022/PSA221221) (checked 2026-12-08)
- [Tor Project Support — Verify Tor Browser's signature](https://support.torproject.org/tbb/how-to-verify-signature/) (checked 2026-12-08)
- [Microsoft Support — Common file name extensions in Windows](https://support.microsoft.com/en-gb/help/4479981/windows-10-common-file-name-extensions) (checked 2026-12-08)
- [Microsoft Learn — Macros from the internet are blocked by default in Office](https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked) (checked 2026-12-08)
- [Microsoft Security Blog — Think before you Click(Fix): Analyzing the ClickFix social engineering technique](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/) (checked 2026-12-08)
- [Apple Support — About Lockdown Mode](https://support.apple.com/en-us/105120) (checked 2026-12-08)
- [UK National Cyber Security Centre — Mitigating malware and ransomware attacks](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks) (checked 2026-12-08)
- [MITRE ATT&CK — Masquerading: Double File Extension (T1036.007)](https://attack.mitre.org/techniques/T1036/007/) (checked 2026-12-08)
- [Apple Support — Review and delete configuration profiles (Personal Safety User Guide)](https://support.apple.com/guide/personal-safety/review-and-delete-configuration-profiles-ips327569a75/web) (checked 2026-12-08)
- [Coalition Against Stalkerware — Stalkerware detection, removal and prevention](https://stopstalkerware.org/stalkerware-detection-removal-and-prevention/) (checked 2026-12-08)
