---
title: Photo metadata
description: What EXIF and GPS tags hide inside digital photos and videos, how to strip them before sharing, and what visual clues still remain.
lastChecked: 2026-12-08
---

## In short

Every photo or video shot on a phone or camera can silently carry **metadata (EXIF)** inside the file: the exact **GPS coordinates** where you stood, the **date and time**, your **phone model**, and camera settings. Before sharing sensitive files directly, email attachments, or blog uploads, **turn off camera location saving** or **strip metadata**—and remember that big social platforms strip EXIF publicly while still reading it when you upload.

## Why it matters

Posting a single uncleaned photo from home, a safe house, or a protest can give harassers, [doxxers](doxxing.md), or surveillance agencies your exact street address or daily routine. Even if a site like Instagram strips EXIF from the public version other users download, the platform's own servers receive the raw file first—and sending an image as an "uncompressed file / document" on Telegram, email, or cloud links passes the full GPS coordinates straight to the recipient.

## What to do

### 1. Stop embedding GPS into new photos

- **iPhone**: Go to **Settings → Privacy & Security → Location Services → Camera** and set it to **Never** (or strip location explicitly in the Share sheet under **Options → Location off** before sending).
- **Android**: Open the **Camera app settings** and turn off **Save location / Location tags**.
- Remember that turning off camera location only affects *future* photos—existing photos in your gallery still contain their old EXIF data.

### 2. Strip metadata before uploading or sending files

- **Built-in Share options**: On iOS, tap **Options** in the Share sheet and disable **Location** and **All Photos Data**. On Windows, right-click an image → **Properties → Details → Remove Properties and Personal Information**.
- **Dedicated local tools**: Use open-source metadata strippers such as **Scrambled Exif** (Android), **ImageOptim** (macOS), or **MAT2 / ExifTool** (Linux/desktop) before sending documents, PDFs, audio, or raw images.
- **Messaging apps**: Apps like **Signal** automatically re-encode and strip EXIF metadata from normal photo messages (note: if you send a photo *as a File / Document*, metadata may remain unless stripped beforehand!).

### 3. Check documents and screenshots too

Word documents, PDFs, and audio files also store metadata such as **author name, organisation, edit timestamps, and software version**. Check document properties or run them through a local metadata cleaner before publishing anonymous reports.

## What this does not protect against

- **Visual clues inside the image itself**: Stripping EXIF removes hidden tags, not street signs, landmarks, shadows, car plates, window reflections, or prescription labels visible in the photo (see [sharing safely](sharing-safely.md)).
- **Platform retention upon upload**: If you upload an uncleaned photo directly to Google Photos, Facebook, or X, the platform already reads the EXIF data before stripping it for public viewers—clean the file *before* uploading.
- **Blurring or cropping poorly**: Cheap mosaic/swirl blurs can sometimes be reversed, and thumbnails embedded inside old EXIF headers occasionally keep the *uncropped* original image unless metadata is stripped properly. Always use solid black boxes and strip EXIF after editing.

## If it already happened

If you accidentally shared an unstripped photo or document that exposes your location or author name:

1. **Delete the post, attachment, or shared link immediately** (and ask recipients or group admins to delete copies if sent in [group chats](group-chats.md)).
2. **Download or recreate a clean, stripped copy** before reposting, and check that any sensitive background details are covered with a solid opaque box (not semi-transparent marker or weak blur).
3. **If your home address or workplace was exposed** and you face targeted harassment or [doxxing](doxxing.md), tighten account privacy, alert trusted people nearby, and document threats safely.

## Sources

- [PEN America — Online Harassment Field Manual (Photo Metadata & Privacy)](https://onlineharassmentfieldmanual.pen.org/) (checked 2026-12-08)
- [Electronic Frontier Foundation — Attending Protests (Photo and Video Safety)](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
- [Apple Support — Control location information you share on iPhone](https://support.apple.com/) (checked 2026-12-08)
- [Google Support — Manage location settings for Camera and Photos](https://support.google.com/) (checked 2026-12-08)
