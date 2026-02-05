# Media Guide — Allison Beteta VO Site

Everything you need to know about adding images, audio, and video to your site. Each folder has its own README with details, but here is the full map.

---

## Quick Rules

1. **Always lowercase** — `commercial-reel.mp3` not `Commercial Reel.mp3`
2. **Hyphens for spaces** — `warm-friendly.mp3` not `warm friendly.mp3` or `warm_friendly.mp3`
3. **Keep the exact file name** from the table below so the site finds it automatically
4. **To replace a file**, just drop the new one in with the same name
5. **To add something new**, drop the file in the right folder, then tell Claude to add it to the site

---

## Folder Map

```
assets/
├── images/
│   ├── hero/
│   │   └── hero-main.jpg              ← Main hero photo
│   ├── grid/
│   │   ├── grid-1.jpg                 ← Photo grid, left
│   │   ├── grid-2.jpg                 ← Photo grid, center-left
│   │   ├── grid-3.jpg                 ← Photo grid, center-right
│   │   └── grid-4.jpg                 ← Photo grid, right
│   ├── about/
│   │   └── about-photo.jpg            ← Bio section photo
│   ├── bookings/
│   │   └── bookings-photo.jpg         ← Bookings section photo
│   ├── thumbnails/
│   │   ├── noggin.jpg                 ← Video card: Noggin
│   │   ├── usc.jpg                    ← Video card: USC
│   │   ├── armani.jpg                 ← Video card: Armani
│   │   ├── campbells.jpg              ← Video card: Campbell's
│   │   ├── dubbing.jpg                ← Video card: Dubbing Reel
│   │   └── animation.jpg              ← Video card: Animation Reel
│   ├── logos/
│   │   ├── nickelodeon.svg            ← Brand logo
│   │   ├── disney-plus.svg            ← Brand logo
│   │   ├── netflix.svg                ← Brand logo
│   │   ├── hbo-max.svg               ← Brand logo
│   │   ├── armani.svg                 ← Brand logo
│   │   ├── campbells.svg              ← Brand logo
│   │   ├── mtv.svg                    ← Brand logo
│   │   └── fda.svg                    ← Brand logo
│   └── favicon.svg                    ← Browser tab icon
├── audio/
│   ├── reels/
│   │   ├── commercial-reel.mp3        ← Demo reel
│   │   ├── spanish-commercial.mp3     ← Demo reel
│   │   ├── animation-reel.mp3         ← Demo reel
│   │   ├── natural-realistic.mp3      ← Demo reel
│   │   ├── spanish-singing.mp3        ← Demo reel
│   │   └── dubbing-reel.mp3           ← Demo reel
│   └── soundbites/
│       ├── energetic.mp3              ← Sound bite
│       ├── warm-friendly.mp3          ← Sound bite
│       ├── conversational.mp3         ← Sound bite
│       ├── character-voices.mp3       ← Sound bite
│       ├── spanish-native.mp3         ← Sound bite
│       ├── sassy.mp3                  ← Sound bite
│       └── youthful.mp3              ← Sound bite
├── video/
│   └── hero-loop.mp4                  ← Optional hero background video
└── resume/
    └── allison-beteta-resume.pdf      ← Downloadable resume
```

---

## Image Sizes

| Location        | Recommended Size    | Ratio    | Format        |
| --------------- | ------------------- | -------- | ------------- |
| Hero            | 640 x 800px min     | Portrait | .jpg or .png  |
| Photo Grid      | 600 x 600px min     | Square   | .jpg or .png  |
| About           | 640 x 800px min     | 4:5      | .jpg or .png  |
| Bookings        | 600 x 800px min     | 3:4      | .jpg or .png  |
| Video Thumbnail | 640 x 400px min     | 16:10    | .jpg or .png  |
| Brand Logo      | 200px wide min      | Any      | .svg or .png  |

---

## How to Update with Claude

After dropping files in the right folders:

**Replace an existing file** — Just use the same file name. Done. No code changes needed.

**Add something new** — Drop the file in the folder, then open Claude Code and say:

- "Add a new reel called Promo Reel, file is promo-reel.mp3, duration 1:05"
- "Add a new featured work card for Cartoon Network, thumbnail is cartoon-network.jpg"
- "Add a brand logo for Hulu, file is hulu.svg"
- "Add a 5th photo to the grid, file is grid-5.jpg"

**Remove something** — Tell Claude:

- "Remove the Spanish Singing reel"
- "Remove the FDA logo"

**Change text or details** — Tell Claude:

- "Update the commercial reel duration to 1:12"
- "Change the Noggin card title to Big Hearts Belong"
- "Update my bio to mention my new Netflix series"

Then push changes live:

```bash
git add .
git commit -m "Updated media files"
git push
```
