# Gokul Hub Premium — Ultimate Edition (additive upgrade)

This ZIP upgrades the supplied PVGR-IMPORT-fixed project in place. It retains the existing vanilla JavaScript app, Firebase/auth code, current localStorage keys, and navigation structure.

## Added
- Central PDF decoration/export helpers (`ultimate-pdf.js`): consistent branding, date/time footer, page numbers, profile-image circular crop where a profile data image is available, preview modal, download/save/share/print actions.
- Savings ledger PDF now uses jsPDF + AutoTable, with repeated table headers, A4 layout, totals, and preview.
- Smart Center (`ultimate.js`): local expense ledger, category budgets, reminders, small local document vault, recent-month expense visualization, basic search, JSON merge backup, and data-health screen.
- Responsive styles (`ultimate.css`), service worker cache version bump, and additional QA documentation.

## Data safety
New module data is isolated under `gokulUltimate_v1`. Existing data is not migrated, cleared, or overwritten. Smart Center JSON import merges lists and budget categories after confirmation. Document upload is capped at 4 MB each because browser local storage has a small quota. Export/backup Smart Center data before storing many files.

## PDF usage
Generate a report using the existing app button; the PDF preview opens first. Download, Share/Save, or Print from the preview controls. Android native save/share requires the Capacitor Filesystem and Share plugins present in the APK. Browser/PWA fallback uses browser download.

Tamil font embedding is not bundled in this build: the default jsPDF fonts do not reliably render Tamil glyphs. Existing browser print may use device fonts.

## Build
GitHub Actions workflow `.github/workflows/gokulhub-artifact.yml` builds the debug APK and uploads APK + source ZIP artifacts on main push or manual workflow dispatch.

## Known limits
- Firebase synchronization, Android device behavior, PDF printing, and a production APK were not run in this environment.
- Smart Center is local-first and is not Firebase-synced.
- Reminder notification permission is requested, but scheduled background notifications are not implemented; reminder records are stored and shown in the app.
- Search is a local text-match helper, not a fully indexed record-level navigation engine.
- Documents are local to this browser/device and must be backed up.
