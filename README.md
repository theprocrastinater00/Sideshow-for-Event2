# Sponsor Poster Player

A simple Windows desktop app for displaying sponsor posters at events, on projectors, TVs and LED screens.

## Display format
- Stage ratio: **16:9 landscape**
- Print-equivalent size: **304.8 mm × 171.45 mm** (12 × 6.75 in)
- The uploaded `For Gold.webp` artwork is included as the sample poster.
- Default display mode is **Fit entire poster**, so the complete artwork remains visible without cropping.

## Features
- Add multiple PNG, JPG, JPEG, WEBP, BMP and GIF posters.
- Playlist with selection, remove and clear controls.
- Automatic slideshow, pause/resume, next/previous and optional loop.
- Adjustable display time (2–30 seconds).
- 20 transition effects, plus random mode.
- Full-screen preview for event screens.
- Keyboard shortcuts: Space = play/pause, ←/→ = previous/next, F = fullscreen.

## Run from source
Install Node.js (LTS), then open a terminal in this folder:

```bash
npm install
npm start
```

## Build the Windows app
On Windows, run:

```bash
npm install
npm run dist
```

The installer and portable Windows executable will be placed in the `release` folder. To build only the portable version:

```bash
npm run dist:portable
```

## Publish to GitHub
Create an empty GitHub repository, then run these commands in this folder:

```bash
git init
git add .
git commit -m "Initial Sponsor Poster Player"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sponsor-poster-player.git
git push -u origin main
```

Replace the URL with your repository URL. Do not commit `node_modules` or `release` build output.


### Uploading posters from your PC

Click **Add posters** or **Choose poster images** and select one or more PNG, JPG/JPEG, WEBP, BMP, or GIF files. You can also drag image files directly onto the preview area. In the installed Electron desktop app, the native Windows file picker is used; when running the project in a regular browser or on GitHub Pages, a browser file picker is used instead.
