# GOKUL HUB ULTIMATE — merged package

## What is included
- `index.html`: the new React-based Red Wolf / premium model, with a Firebase Realtime Database records adapter and a Staff/Admin login gate.
- `legacy/`: the complete previous GOKUL HUB application, including its original attendance/authentication, OS tools, Smart Center, PDF helpers, and supporting assets. Open `legacy/index.html` for the original full application.
- New-model data is stored separately under `gokulHubV2/` in the same Firebase Realtime Database. Existing `magnum_settings/*` and `magnum_attendance/*` data are not overwritten.

## First run
1. Host this folder on HTTPS (Firebase Hosting, Netlify, or another static host). Do not rely on opening `index.html` as a `file://` URL.
2. Confirm the Firebase Realtime Database for project `magnum-clothing-attendance` is enabled and that its security rules permit the app's intended reads/writes. The browser app uses the same legacy client-side credential checks as the old project; this is not Firebase Authentication and should not be treated as production-grade server-side authorization.
3. Open the new app. Choose Staff or Admin and use existing credentials. If no admin password exists, the first Admin login sets one (minimum 6 characters), matching the previous app behavior.
4. The new model opens its profile step with the authenticated user's name and role. Use the shared workspace code `GOKUL-HUB-2026`.
5. Use `LOG OUT` to return to the login screen.
6. To access previous modules that have not been redesigned into the new model, open `legacy/index.html` from the `legacy` folder.

## Data safety / architecture
- Old attendance and staff credentials remain in their existing Firebase paths.
- New-model collections (`gokul_v2_*`) are stored below `gokulHubV2/` and remain workspace-filtered by the model.
- The original legacy application is included unchanged in `legacy/`; its own login and Firebase integration continue to use its historic paths.
- New-model CRUD uses a compatibility adapter for `records.list/create/replace/delete`; this replaces the hosted artifact `actions` endpoint with Firebase RTDB operations.
- Firebase web config is client-visible by design. Database rules are the real security boundary. Do not use permissive public write rules.

## Important limitations to verify before production
- Firebase RTDB security rules and database URL must match the live project. The adapter currently uses the project's standard default RTDB URL. If the project uses a regional/non-default database instance, update `databaseURL` in the bridge inside `index.html`.
- The old credential system stores legacy staff/admin passwords in the RTDB in its existing format (including plaintext legacy records). This package preserves compatibility; it does not upgrade the backend to Firebase Authentication.
- New app attendance and old app attendance remain separate datasets. The legacy attendance screen remains available under `legacy/`; no destructive or speculative migration is performed.
- Test login, profile creation, CRUD, sync, backup/restore, PDF export, and mobile behavior on the deployed HTTPS host before relying on it for real records.
- The new model's PDF/file features may depend on hosted artifact assets and should be verified on the target host.

## Validation performed
- Source HTML parsed successfully.
- New React bundle retained; only onboarding defaults and the API adapter/auth wrapper were changed.
- Original legacy project copied intact.
- Static JS syntax and HTML checks are included in the accompanying QA report.
