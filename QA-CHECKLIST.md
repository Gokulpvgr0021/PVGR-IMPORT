# QA / integration notes

## New model features detected
Home dashboard; income/expense ledger; savings goal; attendance punch in/out; loan/EMI calculator; budgets; reminders; document list (name/note only, no file uploads); tasks; calendar events; notes; habit tracker; focus timer; Tamil Nadu holidays/custom holidays; history filters and summary; global search; workspace sync; theme/font-size settings; backup export/import text; workspace reset.

## Previous model features retained in `legacy/`
Original Staff/Admin authentication; staff management; attendance history and punch queue; admin tools; profile/settings; OS tools (tasks/calendar/notes/docs/finance); Smart Center local expenses/budgets/reminders/document vault; PDF helpers and export; service worker/PWA assets; holiday support.

## Manual test checklist
- [ ] Deploy over HTTPS and confirm Firebase RTDB rules allow only intended access.
- [ ] Staff login with a known existing Staff ID/password.
- [ ] Admin login with existing password; first-time password setup only if no password exists.
- [ ] New-model profile is prefilled with authenticated staff/admin name and role.
- [ ] Create income, expense, task, reminder, loan, note, habit and calendar event; refresh and verify persistence.
- [ ] Open on second device, use workspace code `GOKUL-HUB-2026`, sync and verify shared records.
- [ ] Export and import a backup in a test workspace.
- [ ] Logout and confirm protected app is hidden.
- [ ] Open `legacy/index.html`; verify original attendance and legacy modules.
- [ ] Confirm old `magnum_attendance` records remain unchanged.

Automated validation cannot prove live Firebase credentials/rules or hosted artifact asset availability.
