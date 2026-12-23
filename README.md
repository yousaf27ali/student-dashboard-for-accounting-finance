# Study Desk

A personal study dashboard for a students in University/College/School: modules, assignments, exams, files and notes, a grade calculator, a formula calculator and a focus timer.

It's a single web page with no build step and no server. Everything you enter is saved in your browser on the device you're using.

## Open it

Once GitHub Pages is switched on (Settings → Pages → Deploy from a branch → `main` / root), the app lives at:

`https://<your-username>.github.io/<repository-name>/`

## Put it on your phone's Home Screen

- **iPhone:** open the link in Safari → Share → **Add to Home Screen**.
- **Android:** open the link in Chrome → ⋮ menu → **Install app** (or **Add to Home screen**).

It opens full screen with its own icon, and works offline after the first visit.

## Moving or backing up your data

**Sync between phone and Mac:** tap the download icon in the top bar, follow the four steps under "Sync between devices" to make a GitHub token, and paste the same token on each device. Your data is kept in a secret gist on your GitHub account.

Without sync, data stays on the device where you entered it. The same panel lets you:

- **Copy backup** or **Download backup file** to save everything.
- **Restore backup** by pasting the text or choosing the file on another device.

Make a backup now and then. Clearing your browser data deletes what's saved.

## Other design

`ledger/index.html` is Study Ledger, an alternative light "accounting ledger" design with the same features. It's at `/ledger/` on the same site and saves its data separately.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, colours and icons for installing it |
| `sw.js` | Lets it open offline |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
