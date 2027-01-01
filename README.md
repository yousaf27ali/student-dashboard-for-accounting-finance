# Study Desk

A personal study dashboard for a students in University/College/School: modules, assignments, exams, files and notes, a grade calculator, a formula calculator and a focus timer.

It's a static web app with no build step and no server. Everything you enter is saved in your browser on the device you're using.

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

## Security

- **No server, no accounts, no passwords.** There's nothing to log in to and no database to break into. Your data lives in your browser, and in secret gists on your own GitHub account if you turn on sync.
- **Sync token:** the GitHub token is kept only in the browser on each device and is only ever sent to `api.github.com`. Give it the `gist` scope and nothing else. If a device is lost, delete the token at github.com → Settings → Developer settings → Personal access tokens. It's never included in backups.
- **Calendar link:** the subscription link points at a separate gist that holds only deadlines, exams and classes, never your notes or marks. Anyone with the link can read those dates, so don't post it publicly.
- **Content Security Policy:** the page only runs its own scripts (`app.js`, `theme.js`) and only talks to GitHub's API, so injected code is blocked even if a bug lets it into the page.
- **No third parties:** fonts are served from this site, so opening the app doesn't contact Google or anyone else.

## Files

| File | What it is |
|---|---|
| `index.html` | The page and its styles |
| `app.js` | Everything the app does |
| `theme.js` | Applies your colour theme before the page draws |
| `fonts.css`, `fonts/` | The Manrope and Sora fonts (SIL Open Font License) |
| `manifest.webmanifest` | App name, colours and icons for installing it |
| `sw.js` | Lets it open offline |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
