FIELDKIT v2.1.6 — offline launch reliability and diagnostics

Changes: core HTML-only service worker install; best-effort icons; cached root and index navigation; timeout and offline fallback; retain older shells; diagnostics button under Settings; version constant corrected. No intended user database or catalogue changes.

Testing: export JSON; deploy all files at repo root in one commit; open online and confirm v2.1.6 and Offline ready; inspect Settings > Offline diagnostics; test repeated offline cold launches (including after 30 minutes); reconnect and verify data. A PWA cannot guarantee availability if iOS evicts storage or fails to start the service worker.
