---
title: Photo metadata
description: What EXIF and GPS tags hide inside digital photos and videos, how to strip them before sharing, and what visual clues still remain.
lastChecked: 2026-12-08
---

## In short

Every photo or video shot on a phone or camera can silently carry **metadata (EXIF)** inside the file: the exact **GPS coordinates** where you stood, the **date and time**, your **phone model**, and camera settings. Before sharing sensitive files directly, email attachments, or blog uploads, **turn off camera location saving** or **strip metadata**. Some social networks strip metadata automatically, but they may change their policies, so clean the file yourself.

## Why it matters

Posting a single uncleaned photo from home, a safe house, or a protest can give harassers, [doxxers](doxxing.md), or surveillance agencies your exact street address or daily routine. When a photo that includes location metadata is shared, the people you share it with may be able to read that location and learn where it was taken. Even if a site removes metadata from the public copy, the platform itself receives whatever file you upload—and sending the original file by email, as a document attachment, or through a cloud link can pass its metadata straight to the recipient.

## What to do

### 1. Stop embedding GPS into new photos

- **iPhone**: Go to **Settings → Privacy & Security → Location Services → Camera** and set it to **Never** (or strip location explicitly in the Share sheet under **Options → Location off** before sending).
- **Android**: Open your **camera app's settings** and turn off the location option. Its name depends on the manufacturer—for example **Save location** on Google Pixel, **Location tags** on Samsung.
- Remember that turning off camera location only affects *future* photos—existing photos in your gallery still contain their old location data. On iPhone you can remove it from a single photo: open it, tap the info button, then **Adjust Info → Adjust Location → No Location**.

### 2. Strip metadata before uploading or sending files

- **Built-in Share options**: On iPhone, tap the Share button, then **Options**, and turn off **Location** ("Location Not Included" then appears). This removes location only, not other metadata. Windows has a built-in metadata remover, but Privacy Guides warns that it misses many kinds of data, including image thumbnails.
- **Dedicated tools**: Privacy Guides recommends **ExifEraser** (Android), a **Shortcuts** shortcut (iPhone and Mac), **MAT2** or **Metadata Cleaner** (desktop; MAT2 also handles documents, audio and video), and **ExifTool** (command line).
- **Quick workarounds**: EFF suggests posting a screenshot of the photo instead of the original (the quality may be lower), or sending the photo to yourself in **Signal**, which strips metadata when sending images, then saving the sent copy. Do not assume other apps, or files sent as documents, do the same.

### 3. Check documents and screenshots too

Documents, PDFs, and audio files also carry metadata—for documents, things like **author names, comments, tracked changes, and revision history**. Run them through a metadata cleaner such as MAT2 before publishing anonymous reports.

## What this does not protect against

- **Visual clues inside the image itself**: Stripping EXIF removes hidden tags, not street signs, landmarks, shadows, car plates, window reflections, or prescription labels visible in the photo (see [sharing safely](sharing-safely.md)).
- **What the platform itself receives**: If you upload an uncleaned photo, the service gets the whole file even if it hides the metadata from other users—clean the file *before* uploading.
- **Blurring or cropping poorly**: Blurring can sometimes be reversed—never use blur to hide text; draw a solid box over it instead. Image thumbnails stored in the metadata can expose details from areas you cropped or erased, so strip metadata after editing.

## If it already happened

If you accidentally shared an unstripped photo or document that exposes your location or author name:

1. **Delete the post, attachment, or shared link immediately** (and ask recipients or group admins to delete copies if sent in [group chats](group-chats.md)).
2. **Download or recreate a clean, stripped copy** before reposting, and check that any sensitive background details are covered with a solid opaque box (not semi-transparent marker or weak blur).
3. **If your home address or workplace was exposed** and you face targeted harassment or [doxxing](doxxing.md), tighten account privacy, alert trusted people nearby, and document threats safely.

## Sources

- [Apple Personal Safety User Guide — Manage location metadata in Photos](https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web) (checked 2026-12-08)
- [Google Photos Help — Change your camera location settings](https://support.google.com/photos/answer/9921876?hl=en) (checked 2026-12-08)
- [Privacy Guides — Remove PII with Metadata Scrubbers and Data Redaction Tools](https://www.privacyguides.org/en/data-redaction/) (checked 2026-12-08)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-08)
