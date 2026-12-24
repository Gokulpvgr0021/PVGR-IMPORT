# GOKUL HUB — GitHub APK build

This archive has **no enclosing project folder**. Its files are at the ZIP root.

## GitHub mobile workflow
1. Create a GitHub repository named `GOKUL-HUB`.
2. Upload this ZIP as one file named `GOKUL-HUB-APK-READY.zip` (do not extract it on your phone).
3. In the repository, create `.github/workflows/build-apk.yml`.
4. Copy the workflow from the separate `build-apk.yml` file supplied with this package.
5. Commit. Open **Actions** and wait for **Build GOKUL HUB APK** to finish.
6. Open the successful run, scroll to **Artifacts**, and download `GOKUL-HUB-Android-APK`.

The workflow extracts this ZIP in GitHub Actions, prepares Capacitor/Android, builds a debug APK, and uploads the APK artifact.

## Important
- The APK build is not performed on this device; GitHub Actions builds it after you push the workflow.
- Firebase access requires correct Realtime Database security rules. Do not make the database publicly writable.
- Existing legacy attendance and the new `gokulHubV2` records are separate datasets.
- The included legacy app is under `legacy/`.
