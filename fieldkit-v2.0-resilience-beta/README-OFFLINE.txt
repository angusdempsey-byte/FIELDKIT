FIELDKIT v1.8 — MOBILE OFFLINE INSTALLATION

IMPORTANT: Opening index.html from a ZIP or phone Files app is not a reliable install method. Service workers require HTTPS (or localhost).

1. Export your existing FIELDKIT data as JSON from the current app.
2. Upload the contents of this ZIP (not the ZIP itself) to an HTTPS static host such as GitHub Pages, Netlify or Cloudflare Pages. Keep all files and the icons/ directory together.
3. Open the HTTPS URL on the phone while online.
4. iPhone: Safari > Share > Add to Home Screen. Android: Chrome > menu > Install app / Add to Home screen.
5. Launch FIELDKIT from the home-screen icon, then Import your exported JSON backup.
6. Close it, turn on aeroplane mode, and launch it again. Test saving/editing a trip, loadout, menu and packing list.

LIMITATIONS:
- Data uses browser localStorage, not cloud sync. Import/export is needed to move devices or website origins. Clearing site data can delete trips.
- Offline shell caches on first successful online installation. An online visit after deploying an update may be needed before it appears.
- External navigation links still depend on external apps and their own offline map support.
- Browser-specific PWA behavior and actual mobile devices have not yet been end-to-end tested.
- Treat as a beta: export backups frequently.
- HTTPS host must serve .webmanifest and .js normally; static hosting is sufficient. No server/database needed for local functionality.
