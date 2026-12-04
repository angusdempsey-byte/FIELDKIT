FIELDKIT v2.0 — offline and data-resilience beta

Upload the CONTENTS of this ZIP to the ROOT of your FIELDKIT GitHub Pages repository.

Before updating: export a JSON backup from the installed app and save it in Files/iCloud Drive.
After updating: open the Home Screen app while online; wait for Offline ready. Fully close it, enable aeroplane mode, and launch again. Repeat twice.

Data: IndexedDB is primary; the original localStorage key is retained for rollback.
Recovery: tap Recovery to select a local snapshot. Export saves an independent JSON file.

IMPORTANT: iOS may clear browser/PWA data and caches. Local snapshots are NOT independent backups; they can disappear with site data. No web app can guarantee indefinite offline availability. Reinstalling or clearing site data may erase records. Keep an external JSON export.

Do not rely on this beta as your only source of critical trip/safety information.
