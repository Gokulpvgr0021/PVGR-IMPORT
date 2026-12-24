# TESTING — Ultimate Edition

## Automated/static checks performed
- ZIP structure inspected and source extracted.
- JavaScript syntax checks are intended to be run with `node --check` on all scripts.
- Existing app entry scripts and new modules checked for script inclusion.
- Service worker app-shell list updated to include the new assets.
- Existing Android workflow inspected: Capacitor 7 setup, Gradle debug build, APK content verification, and APK/source artifacts upload.

## Manual checks required on real device / GitHub
- Sign in as admin/staff; test attendance punch/edit, daily and monthly reports.
- Confirm Firebase staff/admin records and attendance data load and remain unchanged.
- Exercise all existing finance/EMI/savings/backup/restore screens.
- Generate each PDF and inspect multi-page table pagination, profile-image framing, page number/date footer, preview, download, share, and print.
- Test APK save/share permissions and target Documents location.
- Test offline PWA after one successful online load; check cache refresh and queued attendance sync.
- Add/edit/delete expenses; budgets; reminders; upload/preview/delete document; Smart Center export/import merge.
- Test mobile viewport, Android back navigation, buttons, and navigation tabs.
- Check browser console and GitHub Actions build output.

## Not executed here
No live Firebase credentials/backend tests, Android hardware tests, physical printer tests, or final GitHub Actions APK build were run. Results must not be represented as passing until executed.

## Checks run on the delivered source in this workspace
- Node syntax check: passed for all 9 JavaScript files.
- New script/style inclusion in index: passed.
- New assets in service-worker app-shell cache: passed.
- Duplicate static HTML IDs: none found.
- Firebase/Android device/printing tests: not run.


## Added launcher / habit / focus checks
- [ ] Verify launcher is below the dashboard tile grid, not above the profile header.
- [ ] Verify shortcut buttons navigate to OS, AI, Tasks, Calendar, Notes, Files, Habits, Focus, and Smart Center.
- [ ] Add a habit, check it off, uncheck it, and verify today's progress and streak.
- [ ] Delete a habit and confirm its history removal prompt.
- [ ] Focus timer presets set the correct duration; start/pause/reset work; background elapsed time is based on wall-clock.
- [ ] Reload during a running focus session and verify remaining time resumes accurately.
- [ ] Confirm old `gokulOS_v1` tasks/events/notes/docs and existing finance/attendance keys remain.
