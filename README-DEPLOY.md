# وردي في الصلاة — Offline v1.4.1

This is a focused offline-ready update of the existing GitHub Pages HTML application.
No new backend, data synchronization, account, or database.

## Upload
Upload all these files and icons to the root of the EXISTING `hisham2h-max/surah` repository, branch `main`:
- index.html
- service-worker.js
- manifest.webmanifest
- quran-data.json
- icon-192.png
- icon-512.png
- apple-touch-icon.png
- QURAN-SOURCE-NOTICE.txt (attribution)

Preserve paths and do not put them in a nested version folder on GitHub.
Do not upload the zip as a single GitHub file; upload its contents.

## Before switching domains
1. Open the OLD live URL in the existing browser and export JSON backup.
2. Upload the offline release to the EXISTING public repository.
3. Visit the site online and give it one complete load; install using Add to Home Screen.
4. Turn on airplane mode, fully close the app, reopen from Home Screen and test a checkbox and a section opening.
5. After approval, configure the custom domain and verify HTTPS.
6. Since browser storage is origin-specific, import the old JSON backup into the NEW domain separately. If installing the home-screen app, verify storage there too; on some Apple versions it is isolated from Safari.

Do not delete the old app/backup until you have verified data and offline reload in the installed version.

## Behavior and compatibility
- Data stays in localStorage under the original key `wirdi-prayer-local-v1`; backup schema remains `wirdi-prayer-backup` version 1.
- Existing saved surahs, verse ranges, current-cycle order and checkmarks are not reset by publishing.
- Opening words and verse separator markers are sourced exclusively from bundled quran-data.json. These Quran previews are read-only. Editing existing surahs or sections is disabled. Adding and deleting entries remain available. Manual changes to Quran words are not accepted in the UI.
- No cross-device sync; local browser/site-app data is not shared automatically.

## Quran source attribution
See QURAN-SOURCE-NOTICE.txt. Text is derived from the Quran LaTeX package (qurantext-simple.def), distributed under LPPL 1.3c-or-later with mechanical normalization. Quran verse numbering was validated for all 6,236 verses and 114 surahs against the application's catalog.

## Owner scope restriction
- No Edit buttons for existing surahs or sections (including verse ranges).
- Delete remains available with confirmation, and Add remains available.
- Do not upload user backup JSON files to the public repository.
