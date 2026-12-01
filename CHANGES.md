# CHANGES — Ultimate Edition

## Preserved
- Existing app files, Firebase/auth behavior, attendance and staff data paths, localStorage records, finance/EMI workflows, and PWA entry points retained.
- No destructive data migration or reset introduced.

## PDF
- Added reusable PDF finishing utility with branded header/footer, generated timestamp, page numbering, and profile avatar embedding when user profile contains an image data URL or valid image path.
- Profile image is center-cropped to circular shape (no face/image distortion).
- Existing jsPDF-based report exports now preview before save.
- Savings Ledger moved from HTML-to-PDF to jsPDF/AutoTable for better page splitting and repeated table headers.
- Preview includes Download, Share/Save, and Print controls.

## New Smart Center modules
- Expense tracking with date/category/note.
- Monthly category budget setup and progress.
- Reminder records by payment/EMI/attendance/personal category.
- Local document vault (images/PDF; 4MB/file limit).
- Six-month expense bars, summary totals, quick actions.
- Search helper across new records and selected existing local data keys.
- Smart Center JSON backup and merge import.
- Storage/basic-validation screen.

## Runtime
- Added `ultimate.js`, `ultimate-pdf.js`, `ultimate.css`.
- Service worker cache bumped to v9 and new module files added to app shell.
- Existing workflow unchanged; verified configuration indicates it creates Capacitor Android project, debug APK, and validates APK contents before artifact upload.

## Limitations
- Native Android save/share and actual printing require device test.
- Tamil font embedding not included.
- Smart Center is local-only and doesn't sync with Firebase.
- Notifications are permission prompt only; background scheduled notification delivery not implemented.
- Profile photo is embedded only when profile avatar is a supported image URL/data source; no fake avatar is substituted.


## Dashboard launcher and productivity add-ons
- Moved OS/AI/Tasks/Calendar/Notes/Files shortcuts below the main dashboard tiles in a compact dock. Smart Center shortcut continues to be appended by the existing Ultimate module.
- Added Habit Tracker with daily check-ins, current streak display, history count, and deletion confirmation.
- Added Focus Timer with 15/25/45/60-minute presets, start/pause/reset, persisted remaining time, and completed-session count.
- New data is stored additively in the existing namespaced `gokulOS_v1` record (`habits`, `focus`); no legacy keys are modified.
- Service worker cache version bumped to v10.
- Increased dashboard card contrast over custom photo wallpapers so savings/work text remains readable.
