---
title: Photo metadata
description: What EXIF and GPS tags hide inside digital photos and videos, how to strip them before sharing, and what visual clues still remain.
lastChecked: 2026-12-19
---

## In short

A photo or video from a phone or camera can carry **metadata** inside the file, often called **EXIF**: hidden notes such as the **GPS location** where you stood, the **date and time** and your **phone model**. Anyone who gets the original file may be able to read them. Before sharing anything sensitive, **stop the camera saving location** and **strip the metadata**. Some social networks strip it, but they may change their policies, so clean the file yourself.

## Why it matters

One uncleaned photo from home, a safe house or a protest can give harassers, [doxxers](doxxing.md) or the authorities your address or daily routine. Apple warns that people you share a photo with may be able to read where it was taken. A site may remove metadata from the public copy, but the service itself still receives the file you upload. Sending the original by email, as a document attachment or through a cloud link can pass the metadata straight to the other person.

## What to do

### 1. Stop saving location in new photos

**iPhone**

1. Open **Settings → Privacy & Security → Location Services → Camera**.
2. Choose **Never**.

**Android**

1. Open your **camera app's settings**.
2. Turn off the location option. The name depends on the maker: for example **Save location** (Google), **Location tags** (Samsung) or **Save location info** (Xiaomi).

This only changes **future** photos. Older ones keep what they already have.

### 2. Remove location from photos you already have

- **iPhone**: open **Photos → Albums**, open the photo, tap the info (ⓘ) button, then **Adjust Info → Adjust Location → No Location**.
- **Share without location (iPhone)**: tap **Share → Options** and turn off **Location**. "Location Not Included" then appears.
- **Mac**: in Photos, choose **Image → Location → Hide Location**.

These steps remove **location only**. Date, device and other fields may stay.

### 3. Strip the other metadata

- **Tools**: Privacy Guides recommends **ExifEraser** (Android), a **Shortcuts** shortcut (iPhone and Mac), **MAT2** (computers; it also handles documents and audio), **Metadata Cleaner** (Linux, built on MAT2) and **ExifTool** (command line). Limit: no tool removes what is visible in the picture.
- **Windows** has a built-in remover, but Privacy Guides warns that it misses many kinds of data, including small preview images (thumbnails).
- **Screenshot**: EFF suggests taking a screenshot of the photo and posting that. The quality may be lower.
- **Signal**: send the photo to yourself (the "Note to Self" chat), then save the received copy. EFF says Signal strips metadata from images it sends. Do not assume other apps, or files sent **as documents**, do the same.
- **iPhone Lockdown Mode** also strips location from photos you share, according to EFF.

Then check the copy: open its info panel and see that no place is listed.

### 4. Check documents, audio and video too

Documents and recordings carry metadata too. Office documents can hold **author names, comments, tracked changes and editing history**. Run them through a cleaner such as MAT2 before publishing anything that must stay anonymous, and send the cleaned copy, not the original. Privacy Guides lists no cleaner for **video**, so do not assume a video's metadata is gone unless you have checked it.

> [!warning] Keep evidence before you clean it
> If a photo or video records violence or a crime, the untouched original may help prove it is real. WITNESS advises keeping an unmodified copy of the file in a secure place, so share only a cleaned copy. If your phone may be searched, think about whether keeping it there is safe. See [device searches and borders](device-searches-and-borders.md).

## What this does not protect against

- **Clues in the picture itself**: cleaning metadata leaves street signs, landmarks, number plates, reflections and papers on a desk (see [sharing safely](sharing-safely.md)).
- **What a service already received**: if you upload the original, the service gets the whole file even if it hides the data from other users. Clean it **before** uploading.
- **Weak blurring or cropping**: blurring can sometimes be reversed. Never blur text; cover it with a solid box. A thumbnail stored in the metadata may still show parts you cropped or covered, so strip metadata **after** editing.
- **Other records**: your phone company and apps may still know where you were (see [trackers and location](trackers-and-location.md)).

## If it already happened

If you shared a photo or document that exposes your location or name:

1. **Delete the post, attachment or link now.** Ask recipients and [group chat](group-chats.md) admins to delete copies. Assume someone may already have saved it.
2. **Make a clean copy** before posting again, and cover sensitive details with a solid box.
3. **If your home or workplace was exposed**, tell the people who live or work there, tighten your accounts, keep a record of any threats and follow [doxxing](doxxing.md). If someone is in danger, moving to a safe place comes before fixing the post.

## Sources

- [Apple Personal Safety User Guide — Manage location metadata in Photos](https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web) (checked 2026-12-19)
- [Google Photos Help — Change your camera location settings](https://support.google.com/photos/answer/9921876?hl=en) (checked 2026-12-19)
- [Privacy Guides — Remove PII with Metadata Scrubbers and Data Redaction Tools](https://www.privacyguides.org/en/data-redaction/) (checked 2026-12-19)
- [EFF Surveillance Self-Defense — Attending a Protest](https://ssd.eff.org/module/attending-protest) (checked 2026-12-19)
- [WITNESS — You captured police abuse on video. Now what?](https://lab.witness.org/you-captured-police-abuse-on-video-now-what/) (checked 2026-12-19)
