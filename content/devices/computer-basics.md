---
title: Computer basics
description: Core habits for laptops and desktops—standard user accounts, browser protection, disk encryption, and safe software sources.
lastChecked: 2026-12-08
---

## In short

Computers are often attacked through browsers, downloaded files, and everyday administrator privileges. Use a **standard (non-admin) user account** for daily work, turn on **full-disk encryption** and the built-in **firewall**, install software only from official sources or verified repositories, and harden your browser against trackers and malicious ads.

## Why it matters

Laptops and desktops usually hold more files, full browser sessions, [backups](backups.md), and tax or work archives than phones do. On many operating systems, clicking a single deceptive installer or infected attachment while logged in as an administrator gives that program complete control over the whole machine. Separating daily browsing from administrative access, keeping software patched, and limiting what can run in the browser dramatically reduces the damage any single mistake can cause.

## What to do

### 1. Harden the operating system basics

- **Use a standard user account for daily work**: Keep a separate administrator account with a strong password only for installing system-wide software or changing system settings.
- **Enable full-disk encryption**: Use **FileVault** on macOS, **BitLocker** (or device encryption) on Windows, or **LUKS** on Linux, paired with a strong login password (see [screen lock and encryption](screen-lock-and-encryption.md)).
- **Keep the built-in firewall and malware protection on**: Enable the macOS Firewall, Windows Security (Defender + Controlled Folder Access if needed), or `ufw`/firewalld on Linux. Avoid sketchy "free cleaner" or "registry booster" utilities—many are adware or scams.
- **Cover the camera physically if you want peace of mind**, and set the screen to lock automatically after a short idle period (for example, 2–5 minutes).

### 2. Install software safely

- **Prefer official OS stores, verified vendor websites, or signed OS package managers** (`apt`, `dnf`, `winget`, `brew` from trusted formulas).
- **Never trust search ads for software downloads**: Attackers frequently buy ads for "OBS", "Notepad++", "Brave", or "PDF editor" pointing to trojanised lookalike sites (see [malicious apps and files](malicious-apps-and-files.md)). Bookmark official project URLs or verify signatures/checksums for sensitive tools.
- **Remove software you no longer use**, especially old browser extensions and remote-access tools.

### 3. Protect your browser

The web browser is where most everyday threats arrive:

- **Use a privacy-respecting browser** such as **Firefox** (configured to block trackers and enable HTTPS-Only Mode) or **Brave**, or **Tor Browser** when you need anonymity from websites and local networks.
- **Install a trusted content blocker** like **uBlock Origin** (on Firefox or supported browsers) to block malicious ad networks ("malvertising") and third-party tracking scripts. Keep extensions to an absolute minimum—every extension can see data on the pages you visit.
- **Disable automatic opening of downloads** and keep JavaScript or PDF viewers up to date.

### 4. Use separate browser profiles or VMs for risky work

If you open unknown files, research sensitive topics, or manage both personal and activist/work accounts on the same computer, use **separate browser profiles** (or Firefox Multi-Account Containers) so cookies and trackers cannot follow you across roles. High-risk users can go further with dedicated virtual machines or security-focused OSes like Qubes OS or Tails.

## What this does not protect against

- **Running malware knowingly**: Standard user accounts slow down system-wide persistence, but a malicious program running under your user account can still read your personal documents, browser cookies, and password-manager cache while unlocked.
- **Unpatched software**: Turning on a firewall does not fix a vulnerable browser or PDF reader if you ignore [updates](software-updates.md).
- **Network surveillance**: Your browser settings do not stop your ISP or workplace Wi-Fi from seeing which domains you connect to unless you use Tor or a trustworthy VPN (see [network surveillance](network-surveillance.md)).

## If it already happened

If your computer suddenly slows down, opens random tabs, shows unfamiliar browser extensions, or warns of ransomware:

1. **Disconnect from Wi-Fi and unplug Ethernet** immediately to stop data exfiltration or network spread.
2. **Do not pay ransom demands** and do not reboot repeatedly if files are still being encrypted or if you need forensic help.
3. **From a separate clean device**, change critical [passwords](passwords.md), revoke active sessions, and verify your [account recovery](account-recovery.md) settings.
4. **Restore clean files from an offline backup** ([backups](backups.md)) only after wiping and reinstalling the operating system from clean installation media.

## Sources

- [Electronic Frontier Foundation — Keeping Your Data Safe](https://ssd.eff.org/module/keeping-your-data-safe) (checked 2026-12-08)
- [Privacy Guides — Desktop Browsers and OS Guidance](https://www.privacyguides.org/en/) (checked 2026-12-08)
- [UK National Cyber Security Centre — Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online) (checked 2026-12-08)
- [Cybersecurity and Infrastructure Security Agency (CISA) — Cybersecurity Best Practices](https://www.cisa.gov/) (checked 2026-12-08)
