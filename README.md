# Allison Beteta — Voice Over Actress Website

Personal website for voice over actress Allison Beteta. Built with HTML, CSS, and JavaScript. Deployed via GitHub Pages.

## Quick Start

### Preview Locally
Open `index.html` in your browser. That is it — no install, no build, no servers.

### Make Content Changes
All content lives in one file: `js/site-data.js`. Open it, change text, save, refresh browser.

### Using Claude Code for Updates
Open your terminal in this project folder and use Claude Code:

```
claude "Add a new booking for Cartoon Network, Spanish Dubbing"
claude "Update my bio to mention the new Netflix series"
claude "Change the commercial reel duration to 1:05"
```

Claude will edit `js/site-data.js` automatically. Preview changes by refreshing your browser.

### Deploy Changes
```bash
git add .
git commit -m "Updated bookings"
git push
```
Changes go live on GitHub Pages within a few minutes.

## Adding Media Files

### Audio Reels
1. Export as MP3 (320kbps, 44.1kHz)
2. Name clearly: `commercial-reel-2025.mp3`
3. Drop in `assets/audio/reels/`
4. Update the path in `js/site-data.js`

### Sound Bite Clips
1. Export as MP3, 10-20 seconds
2. Drop in `assets/audio/soundbites/`
3. Update the path in `js/site-data.js`

### Photos
1. Export as JPG or WebP, under 500KB each
2. Drop in the matching `assets/images/` subfolder
3. Update the path in `js/site-data.js`

## Project by
Tiana Liss Growth Strategy — [tianaliss.work](https://tianaliss.work)
