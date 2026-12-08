---
title: Malicious apps and files
description: How trojanised VPNs, fake APKs, poisoned Office/PDF files, and search-ad installers infect devices—and how to open files safely.
lastChecked: 2026-12-08
---

## In short

Attackers often hide malware inside things people actively want: "free" VPNs, modded messaging apps, pirated software, urgent PDFs, or fake job-test downloads. Install apps **only from official stores or verified project repositories**, keep **system updates and built-in malware defences on**, never run cracked software or random chat-group APKs, and treat unexpected documents or scripts with suspicion.

## Why it matters

Once malicious software runs on your phone or computer, it can read files, capture keystrokes, steal browser cookies and [password](passwords.md) vaults, spy through the microphone, or encrypt everything for ransom. In censored environments, users searching urgently for circumvention tools are frequently targeted with trojanised VPNs, fake Telegram/Signal installers, and poisoned Android APKs shared inside chat channels.

## What to do

### 1. Stick to verified sources for apps and tools

- **Mobile**: Install from the official **Apple App Store** or **Google Play Store** (or **F-Droid** for open-source Android apps if you verify what you install). Avoid APK files shared on Telegram channels, WhatsApp forwards, or random download blogs.
- **Avoid cracked/pirated installers and "modded" messengers**: Cracked software and unofficial "plus/gold" messenger clones are among the most reliable ways infostealer malware spreads.
- **Desktop**: Download from the developer's official domain (typed or bookmarked, not from search ads) or signed OS package managers (`winget`, `brew`, `apt`, `dnf`). Check cryptographic checksums or signatures for high-risk tools like Tor Browser.

### 2. Beware common file traps

- **Double extensions & hidden executables**: Watch out for files named `invoice.pdf.exe`, `.scr`, `.bat`, `.vbs`, `.lnk`, `.dmg`, or `.iso` pretending to be documents or photos. Turn on "Show file extensions" in Windows Explorer / macOS Finder.
- **Macro-enabled Office files**: Never click **"Enable Content / Enable Macros"** on a Word or Excel file received from an unknown sender—or even a friend's email if you were not expecting it.
- **Fake CAPTCHAs telling you to paste commands**: Never press `Win + R` or open Terminal to paste a command a webpage tells you to run "to prove you are human". That is a fast-growing malware delivery trick.

### 3. Open risky files safely

- View suspicious PDFs in a modern, updated browser (like Firefox or Chrome's built-in sandboxed PDF viewer) or a cloud preview rather than an outdated standalone PDF program, and keep JavaScript disabled in PDF viewers where possible.
- If you are a journalist or researcher handling untrusted attachments from strangers, open them inside an isolated virtual machine, Qubes disposable VM, or a dedicated offline machine—never on your main work laptop.
- **Do not over-trust online file scanners**: Uploading a private document to public multi-engine scanners (like VirusTotal) makes that file available to security researchers and paid subscribers—never upload sensitive personal or confidential files there.

## What this does not protect against

- **Malicious apps that sneak into official stores**: Official stores screen out most malware, but sneaky adware, stalkerware, or fake crypto-wallet apps occasionally slip through until reported—always check the developer name, review count, and permissions requested.
- **Zero-day document exploits**: Even a standard PDF or image can carry an exploit against an unpatched device, which is why automatic [updates](software-updates.md) and iOS Lockdown Mode (for high-risk targets) matter.
- **Giving away permissions voluntarily**: If a legitimate-looking app asks for Accessibility Services, Device Administrator, or full-disk access, granting those permissions lets it abuse your device without using an exploit at all.

## If it already happened

If you installed a sketchy app, clicked "Enable Macros", or ran an untrusted installer:

1. **Disconnect from Wi-Fi and mobile data / Ethernet immediately** to stop data theft or remote commands.
2. **On a phone**: Uninstall the suspicious app, then check **Accessibility, Device Admin, VPN, and Configuration Profiles** (iOS) for anything leftover. If in doubt, back up only personal photos/docs (not apps) and factory-reset the phone.
3. **On a computer**: Run a full scan with Windows Security or your OS security tools—and if infostealer malware ran, the safest cure is to **wipe and reinstall the OS cleanly** from trusted installation media.
4. **From a separate clean device**, change every important [password](passwords.md) (especially any saved in the browser or unlocked during the infection) and revoke all active sessions.

## Sources

- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware?](https://ssd.eff.org/) (checked 2026-12-08)
- [Cybersecurity and Infrastructure Security Agency (CISA) — Malware and Ransomware Guidance](https://www.cisa.gov/) (checked 2026-12-08)
- [Google Support — Use Google Play Protect to help keep your apps safe](https://support.google.com/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Protecting against malware](https://www.ncsc.gov.uk/) (checked 2026-12-08)
