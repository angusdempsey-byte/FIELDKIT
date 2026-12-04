FIELDKIT v2.1.1 — Update reliability patch

Deploy the CONTENTS of this directory at the root of the GitHub Pages repository.
Do not delete the installed iPhone Home Screen app or clear website data.

Changes:
- On every online launch and foreground return, check the server for a newer service worker.
- Show a Check updates button and Update ready — restart when a worker is waiting.
- The worker caches and verifies the offline shell before activation.
- Online navigations prefer the newest HTML, offline navigations use the cached shell.
- Old application shell caches and all user data are retained.
- Both header and footer identify v2.1.1.

Important: An already-installed v2.0 service worker must successfully fetch the updated sw.js
before the new update mechanism can take over. Safari and Home Screen apps may use separate
storage. If the installed app remains stuck, do NOT uninstall it; keep the JSON export and
report the exact version and update-button state. iOS may delay worker updates.

Testing: open online; check version; cold launch offline; edit trip offline and reopen;
confirm data persists; deploy another version to test automatic update discovery.
