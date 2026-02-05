# Voice Over Reels (Audio)

Your demo reels that play in the audio player cards.

## Naming

Lowercase, hyphens, .mp3:

| File Name                | Reel Card Title      |
| ------------------------ | -------------------- |
| `commercial-reel.mp3`    | Commercial Reel      |
| `spanish-commercial.mp3` | Spanish Commercial   |
| `animation-reel.mp3`     | Animation Reel       |
| `natural-realistic.mp3`  | Natural Realistic    |
| `spanish-singing.mp3`    | Spanish Singing      |
| `dubbing-reel.mp3`       | Dubbing Reel         |

## Adding a New Reel

1. Save the MP3 here with a descriptive name (e.g. `promo-reel.mp3`)
2. Ask Claude: "Add a new reel called Promo Reel, file is promo-reel.mp3, duration 1:05"
3. Claude will add it to site-data.js

## Replacing an Existing Reel

1. Save the new file with the SAME name as the old one (e.g. replace `commercial-reel.mp3`)
2. The site will automatically use the new file
3. If the duration changed, ask Claude: "Update the commercial reel duration to 1:12"

## Specs

- **Format:** .mp3 (most compatible across browsers)
- **Quality:** 128kbps or higher
- **Tips:** Keep reels under 2 minutes. The player shows the duration you set in site-data.js, but updates to the real duration once the file loads.
