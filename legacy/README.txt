GOKUL HUB PREMIUM — ULTIMATE EDITION
==================================

This project is an additive upgrade of the existing PVGR-IMPORT app. The original app is retained; this is not a rebuild.

New smart modules:
- Smart Center: local expenses, category budgets, reminders, document vault, trends, JSON backup/merge and basic data health.
- PDF export finishing: premium branded report header, profile-photo circular crop where a real stored profile image is present, generated timestamp, page numbering, preview, print and save/share controls.
- Savings ledger is now jsPDF/AutoTable-based for A4 pagination.

Important storage:
- New data uses localStorage key gokulUltimate_v1.
- Existing finance/auth/attendance keys and Firebase logic are not migrated or reset.
- Document uploads are limited to 4 MB per file due to local browser storage limits.
- Back up Smart Center separately through its Export JSON action.

Build:
- GitHub Actions workflow: .github/workflows/gokulhub-artifact.yml
- Push to main or run workflow manually; it creates and verifies a debug APK artifact.

Please read README.md, CHANGES.md and TESTING.md for implementation notes, limitations and the device QA checklist.
