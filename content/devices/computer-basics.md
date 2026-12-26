---
title: Computer basics
description: Core habits for laptops and desktops—standard user accounts, browser protection, disk encryption, and safe software sources.
lastChecked: 2026-12-19
---

## In short

Computers are often attacked through browsers, downloaded files, and everyday administrator privileges. Use a **standard (non-admin) user account** for daily work, turn on **full-disk encryption**, keep the operating system's built-in protections on, install software only from official sources, and harden your browser against trackers and malicious ads.

## Why it matters

Laptops and desktops usually hold more files, full browser sessions, [backups](backups.md), and tax or work archives than phones do. On many operating systems, clicking a single deceptive installer or infected attachment while logged in as an administrator gives that program complete control over the whole machine. Separating daily browsing from administrative access, keeping software patched, and limiting what can run in the browser dramatically reduces the damage any single mistake can cause.

## What to do

### 1. Harden the operating system basics

- **Use a standard user account for daily work**: Keep a separate administrator account with a strong password only for installing system-wide software or changing system settings.
- **Enable full-disk encryption**: Use **FileVault** on macOS, **BitLocker** (Windows Pro, Enterprise or Education) or **Device Encryption** (also on Windows Home) on Windows, or **LUKS**, the default full-disk encryption on Linux, paired with a strong login password (see [screen lock and encryption](screen-lock-and-encryption.md)).
- **Keep the security protections built into your operating system turned on**, and be wary of programs that offer to "clean" or "protect" your computer: EFF warns that malware may disguise itself as a program designed to help secure your computer.
- **Cover the camera physically if you want peace of mind**, and set the screen to lock automatically after a short idle period.

- **Stay on a supported system.** Windows 10 support ended on 14 October 2025; see [software updates](software-updates.md) for the paid or free extended option and what to do next.

### 2. Install software safely

- **Prefer official app stores and the vendor's own website.** The UK NCSC advises installing apps, software, browser extensions and plug-ins only from official app stores or trusted sources, such as the developer's own website.
- **Never trust search ads for software downloads**: The FBI warns that criminals buy search-engine ads that imitate real brands, and for software the fake download page delivers malware under the program's name (see [malicious apps and files](malicious-apps-and-files.md)). Type the vendor's address yourself or use a bookmark instead of clicking an ad.
- **Remove software you no longer use**, especially old browser extensions and remote-access tools.

### 3. Protect your browser

The web browser is where most everyday threats arrive (for tracking and private windows, see [web browsing and online tracking](web-tracking.md)):

- **Use a privacy-respecting browser** such as **Firefox** (with Enhanced Tracking Protection set to Strict and HTTPS-Only Mode on) or **Brave**, or **Tor Browser** when you need to browse anonymously. Privacy Guides notes that Firefox's tracking protection does not block every way of tracking you.
- **Install a trusted content blocker** like **uBlock Origin** (Firefox, Edge, Opera; Privacy Guides notes Chrome now only supports the newer kind of extension, so there use the more limited **uBlock Origin Lite**; Brave's built-in Shields already do this job). The FBI suggests an ad blocker during searches to avoid fake software ads. Keep extensions to an absolute minimum: each one has privileged access to your browser and must be trusted.

### 4. Use separate browser profiles or VMs for risky work

If you open unknown files, research sensitive topics, or manage both personal and activist/work accounts on the same computer, keep those roles apart, for example by using **separate browsers** (Privacy Guides suggests one browser, such as Firefox, for sites you stay logged into) or separate browser profiles, so cookies and trackers are less likely to follow you across roles. Separate profiles do not hide who you are from websites or from your network. High-risk users can go further with **Qubes OS**, which isolates programs in separate virtual machines, or **Tails**, a live system that routes everything through Tor and writes nothing to the disk. Both take learning, and Privacy Guides warns that connecting to Tor directly makes your connection stand out to your internet provider and local network administrators (see [censorship and circumvention](censorship-and-circumvention.md)).

## What this does not protect against

- **Running malware knowingly**: Standard user accounts slow down system-wide persistence, but a malicious program running under your user account can still read your personal documents, browser cookies, and password-manager cache while unlocked.
- **Unpatched software**: Turning on a firewall does not fix a vulnerable browser or PDF reader if you ignore [updates](software-updates.md).
- **Someone with administrator access**: an employer, school, internet café or person at home who controls the computer can see or change what you do. Do not do sensitive work on a computer you do not control.
- **Network surveillance**: Browser settings protect what happens inside the browser; they do not hide your traffic from the network you are on (see [network surveillance](network-surveillance.md)). Secure your home router too (see [Wi-Fi and routers](wifi-and-routers.md)).
- **What stays on a computer you pass on**: before selling, giving away or repairing it, follow [selling or repairing a device](selling-or-repairing-a-device.md).

## If it already happened

If your computer suddenly slows down, opens random tabs, shows unfamiliar browser extensions, or warns of ransomware:

1. **Disconnect from Wi-Fi and unplug Ethernet** immediately and stop using the computer, as EFF and the UK NCSC advise.
2. **Do not pay ransom demands**: the NCSC says paying gives no guarantee you will get your data or computer back, funds criminals, and can make you a more likely target later.
3. **From a separate clean device**, change critical [passwords](passwords.md), revoke active sessions, and verify your [account recovery](account-recovery.md) settings.
4. **Wipe the computer and reinstall the operating system**; EFF notes that removing malware does not guarantee the computer is safe, and that even reinstalling removes most malware but some especially sophisticated malware may survive it. Restore files from a [backup](backups.md) only when you are confident the backup itself is clean.

## Sources

- [Cybersecurity and Infrastructure Security Agency (CISA) — Implement User Account Control to Protect Your Personal Computer](https://www.cisa.gov/resources-tools/training/implement-user-account-control-protect-your-personal-computer) (checked 2026-12-19)
- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-19)
- [Electronic Frontier Foundation — How Do I Protect Myself Against Malware?](https://ssd.eff.org/module/how-do-i-protect-myself-against-malware) (checked 2026-12-19)
- [Microsoft Support — Windows 10 support has ended on October 14, 2025](https://support.microsoft.com/en-us/windows/windows-10-support-has-ended-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281) (checked 2026-12-19)
- [Microsoft Support — Device Encryption in Windows](https://support.microsoft.com/en-us/windows/device-encryption-in-windows-cf7e2b6f-3e70-4882-9532-18633605b7df) (checked 2026-12-19)
- [Privacy Guides — Recommended Encryption Software: VeraCrypt, Cryptomator, and OpenPGP](https://www.privacyguides.org/en/encryption/) (checked 2026-12-19)
- [Privacy Guides — Privacy Respecting Web Browsers for PC and Mac](https://www.privacyguides.org/en/desktop-browsers/) (checked 2026-12-19)
- [Privacy Guides — Browser Extensions](https://www.privacyguides.org/en/browser-extensions/) (checked 2026-12-19)
- [Privacy Guides — Desktop/PC](https://www.privacyguides.org/en/desktop/) (checked 2026-12-19)
- [Privacy Guides — Tor Overview](https://www.privacyguides.org/en/advanced/tor-overview/) (checked 2026-12-19)
- [UK National Cyber Security Centre — Protect your devices](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-devices) (checked 2026-12-19)
- [UK National Cyber Security Centre — Ransomware attack](https://www.ncsc.gov.uk/section/respond-recover/sole-ransomware-attack) (checked 2026-12-19)
- [FBI Internet Crime Complaint Center (IC3) — Cyber Criminals Impersonating Brands Using Search Engine Advertisement Services to Defraud Users](https://www.ic3.gov/PSA/2022/PSA221221) (checked 2026-12-19)
