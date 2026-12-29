# Aabroo home-screen app

The Aabroo Rice Traders app, as a page you can add to an iPhone home screen.

- This repository holds only the app's screens (HTML, CSS, JavaScript) and its icons. No business data is stored here.
- When it opens, it asks for a PIN. The PIN is checked by the business's own Google Apps Script, which also holds all the data.
- The PIN is set in the app from the Google link: Settings › Home-screen app.

| File | What it is |
|---|---|
| `index.html` | the current app, joined from the source files by a build step. Do not edit it by hand |
| `version.json` | the current version number, read by the Update message |
| `v/` | older versions that can be opened from Settings › About |
| `manifest.webmanifest`, `*.png` | name and icons for the home screen |
