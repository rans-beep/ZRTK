# ZRTK — Social Video UI

A mobile-first TikTok-style demo frontend. Static files, ready for GitHub Pages.

## Deploy to GitHub Pages
1. Create a GitHub repository named `ZRTK` (or any name).
2. Upload `index.html`, `style.css`, `script.js`.
3. Open **Settings → Pages**.
4. Under Build and deployment choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for Pages to publish. Your URL is `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Demo features
- Full-screen snap-scroll video feed
- Auto play/pause for visible videos (muted by default)
- Like/unlike, comments, repost, copy link, follow
- Upload videos directly from Android media picker or drag/drop on desktop (stored locally in IndexedDB)
- Add post via direct public MP4 URL
- Search posts, profile stats, edit username
- Local browser storage for demo data

## Important
This is a frontend demo, not a production social network. Login/authentication, cross-device syncing, true follower counts, video uploads/storage, and moderation require a backend. `localStorage` data is device/browser-local. Uploaded video files are stored in IndexedDB on that same browser/device; they do not sync to other users or devices without a backend.

## Android APK
Use a WebView wrapper or Capacitor after the website is deployed. This repo is the web frontend.
