# CLAUDE.md — Allison Beteta Voice Over Website

## Project Overview
This is a static website for voice over actress Allison Beteta. It is built with plain HTML, CSS, and JavaScript — no frameworks, no build tools, no package managers.

## Architecture
All site content is stored in one file: `js/site-data.js`. The HTML structure is in `index.html`, styles in `css/main.css`, and behavior in `js/main.js`. Content renders dynamically from the data file.

## How to Update Content
**When Allison asks to change content (reels, bookings, bio, photos, etc.), edit `js/site-data.js` only.** Do not edit `index.html` or `main.js` for content changes.

### Common Tasks
- **Add a booking**: Add an object to the `bookings` array in `js/site-data.js`
- **Change a reel**: Update the `src` and `duration` in the `reels` array
- **Update bio**: Edit the strings in the `about.bio` array
- **Add a testimonial**: Add an object to the `testimonials` array
- **Change photos**: Update the `src` path in `photoGrid`, `hero`, `about`, or `bookings`
- **Add an FAQ**: Add a `{question, answer}` object to the `faq` array
- **Update agent info**: Edit the `agents` array
- **Enable Calendly**: Set `calendly.enabled` to `true` and add the URL

### Adding New Audio/Video Files
1. Place audio files in `assets/audio/reels/` or `assets/audio/soundbites/`
2. Place video thumbnails in `assets/images/thumbnails/`
3. Update the corresponding array in `js/site-data.js`

## File Structure
```
allison-beteta-vo/
├── index.html              # Main page (rarely needs editing)
├── css/main.css            # All styles
├── js/
│   ├── site-data.js        # ★ CONTENT LIVES HERE — edit this file
│   └── main.js             # Rendering logic and interactions
├── assets/
│   ├── audio/reels/        # Voice over demo reels (MP3)
│   ├── audio/soundbites/   # Short vocal style clips (MP3)
│   ├── video/              # Video files if self-hosting
│   ├── images/
│   │   ├── hero/           # Hero section image
│   │   ├── grid/           # Photo grid images (4)
│   │   ├── about/          # About section photo
│   │   ├── bookings/       # Bookings section photo
│   │   ├── thumbnails/     # Video thumbnail images
│   │   └── logos/          # Brand logo SVGs
│   └── resume/             # Downloadable resume PDF
├── pages/                  # Future interior pages
├── schema/                 # JSON-LD structured data
├── blog/                   # Blog posts (Phase 2)
├── CLAUDE.md               # This file
└── README.md               # Setup instructions
```

## Design System
- **Colors**: Green Tea #C4C651, Lace #E8E4D4, Pink #E85A8F, Persimmon #F26522
- **Fonts**: Fraunces (headings), DM Sans (body) — loaded from Google Fonts
- **Vibe**: Bold, funky, professional

## Deployment
This site deploys to GitHub Pages from the `main` branch. Push to `main` and it goes live.

## Technical Notes
- No build step required — files serve as-is
- Audio is self-hosted MP3, video is YouTube embeds (lite-youtube for performance)
- Contact form needs a backend endpoint (Formspree recommended for static sites)
- All special characters in JS use HTML entities or Unicode escapes
- No inline event handlers — all listeners attached in main.js
