/**
 * ALLISON BETETA — SITE DATA
 * ============================================================
 * This is the single file you edit to update site content.
 * Change text, swap audio files, add bookings — all here.
 *
 * To update with Claude Code, just say something like:
 *   "Add a new booking for Cartoon Network, Spanish Dubbing"
 *   "Change my commercial reel to the new file commercial-2025.mp3"
 *   "Update my bio to mention my new Netflix series"
 *
 * Claude will edit this file and you can preview changes locally.
 * ============================================================
 */

const SITE_DATA = {

  // ── PERSONAL INFO ──────────────────────────────────────────
  name: "Allison Beteta",
  title: "Voice Over Actress",
  tagline: "Spunky / Bright / Versatile",
  email: "allisonbeteta1@gmail.com",
  location: "Los Angeles, CA",
  languages: ["English", "Spanish"],

  // ── AGENT INFO ─────────────────────────────────────────────
  agents: [
    {
      type: "Voice Over & Commercial",
      name: "DPN Talent",
      agency: "DPN",
      email: "", // Add DPN contact email
      phone: "", // Add DPN phone
      website: "" // Add DPN website URL
    }
  ],

  // ── SOCIAL LINKS ───────────────────────────────────────────
  social: {
    instagram: "https://www.instagram.com/allisonbeteta",
    tiktok: "",    // Add TikTok URL
    youtube: "",   // Add YouTube URL
    imdb: "",      // Add IMDb URL
  },

  // ── HERO SECTION ───────────────────────────────────────────
  hero: {
    image: "assets/images/hero/hero-main.jpg",
    // If using video instead, uncomment below:
    // video: "assets/video/hero-loop.mp4",
    ctaPrimary: { text: "Listen to Reels", link: "#voice-over" },
    ctaSecondary: { text: "Get in Touch", link: "#contact" }
  },

  // ── PHOTO GRID (4 images below hero) ───────────────────────
  photoGrid: [
    { src: "assets/images/grid/grid-1.jpg", alt: "Allison Beteta in the recording studio" },
    { src: "assets/images/grid/grid-2.jpg", alt: "Allison Beteta behind the scenes" },
    { src: "assets/images/grid/grid-3.jpg", alt: "Allison Beteta headshot" },
    { src: "assets/images/grid/grid-4.jpg", alt: "Allison Beteta lifestyle photo" }
  ],

  // ── VOICE OVER REELS ───────────────────────────────────────
  // To update: replace the file in assets/audio/reels/ and
  // change the src path and duration below.
  reels: [
    {
      title: "Commercial Reel",
      src: "assets/audio/reels/commercial-reel.mp3",
      duration: "0:53",
      category: "commercial"
    },
    {
      title: "Spanish Commercial",
      src: "assets/audio/reels/spanish-commercial.mp3",
      duration: "0:56",
      category: "commercial"
    },
    {
      title: "Animation Reel",
      src: "assets/audio/reels/animation-reel.mp3",
      duration: "0:52",
      category: "animation"
    },
    {
      title: "Natural Realistic",
      src: "assets/audio/reels/natural-realistic.mp3",
      duration: "1:19",
      category: "commercial"
    },
    {
      title: "Spanish Singing",
      src: "assets/audio/reels/spanish-singing.mp3",
      duration: "0:24",
      category: "singing"
    },
    {
      title: "Dubbing Reel",
      src: "assets/audio/reels/dubbing-reel.mp3",
      duration: "1:30",
      category: "dubbing"
    }
  ],

  // ── SOUND BITES ────────────────────────────────────────────
  // 7 confirmed styles (Authoritative was unchecked)
  soundBites: [
    { label: "Energetic", src: "assets/audio/soundbites/energetic.mp3", color: "pink" },
    { label: "Warm & Friendly", src: "assets/audio/soundbites/warm-friendly.mp3", color: "persimmon" },
    { label: "Conversational", src: "assets/audio/soundbites/conversational.mp3", color: "green" },
    { label: "Character Voices", src: "assets/audio/soundbites/character-voices.mp3", color: "pink" },
    { label: "Spanish Native", src: "assets/audio/soundbites/spanish-native.mp3", color: "persimmon" },
    { label: "Sassy", src: "assets/audio/soundbites/sassy.mp3", color: "green" },
    { label: "Youthful", src: "assets/audio/soundbites/youthful.mp3", color: "pink" }
  ],

  // ── FEATURED WORK ──────────────────────────────────────────
  // Videos hosted on YouTube (unlisted) or Vimeo.
  // Replace videoId with the YouTube video ID.
  featuredWork: [
    {
      title: "Noggin's Big Hearts Belong",
      role: "Marisol",
      videoId: "", // YouTube video ID
      thumbnail: "assets/images/thumbnails/noggin.jpg"
    },
    {
      title: "University of Southern CA",
      role: "Educational Gamelet",
      videoId: "",
      thumbnail: "assets/images/thumbnails/usc.jpg"
    },
    {
      title: "Giorgio Armani",
      role: "Spanish Parfum Campaign",
      videoId: "",
      thumbnail: "assets/images/thumbnails/armani.jpg"
    },
    {
      title: "Campbell's Well Yes! Soups",
      role: "National Campaign",
      videoId: "",
      thumbnail: "assets/images/thumbnails/campbells.jpg"
    },
    {
      title: "Dubbing Reel",
      role: "Various Characters",
      videoId: "",
      thumbnail: "assets/images/thumbnails/dubbing.jpg"
    },
    {
      title: "Animation Reel",
      role: "Character Voices",
      videoId: "",
      thumbnail: "assets/images/thumbnails/animation.jpg"
    }
  ],

  // ── RECENT BOOKINGS ────────────────────────────────────────
  // To add a booking, copy any entry and change the values.
  bookings: [
    { title: "Nickelodeon Noggin's", type: "English Animation Series" },
    { title: "Blue Cross", type: "Spanish Radio Spot" },
    { title: "Disney+ 4ever", type: "English Dubbing" },
    { title: "Nickelodeon's Spongebob", type: "Spanish Promo" },
    { title: "Netflix's Machos Alfa", type: "English Dubbing" },
    { title: "MTV's Ex on the Beach", type: "English Promo" },
    { title: "HBO MAX", type: "English Animation Dubbing" },
    { title: "The FDA's Real Cost", type: "English Radio Spot" }
  ],

  // ── BRAND LOGOS (trust signals) ────────────────────────────
  brandLogos: [
    { name: "Nickelodeon", src: "assets/images/logos/nickelodeon.svg" },
    { name: "Disney+", src: "assets/images/logos/disney-plus.svg" },
    { name: "Netflix", src: "assets/images/logos/netflix.svg" },
    { name: "HBO MAX", src: "assets/images/logos/hbo-max.svg" },
    { name: "Giorgio Armani", src: "assets/images/logos/armani.svg" },
    { name: "Campbell's", src: "assets/images/logos/campbells.svg" },
    { name: "MTV", src: "assets/images/logos/mtv.svg" },
    { name: "FDA", src: "assets/images/logos/fda.svg" }
  ],

  // ── ABOUT SECTION ──────────────────────────────────────────
  about: {
    image: "assets/images/about/about-photo.jpg",
    bio: [
      "Allison Beteta is a first generation Latina with roots in Nicaragua and Mexico. Currently based in Los Angeles and fluent in Spanish, Allison earned her BFA in Musical Theatre from AMDA College and Conservatory of the Performing Arts in 2018.",
      "Allison has worked on Marvel's \"Runaways\", \"Medusa\", a new musical by the Tony Nominated Deaf West Theater and various theaters and film productions around Los Angeles.",
      "She has worked in voiceover projects for Campbell's Soup, Blue Cross, MTV, Nickelodeon, Noggin, Giorgio Armani, Netflix, Disney, the FDA, and more."
    ]
  },

  // ── CONTACT FORM FIELDS ────────────────────────────────────
  contactForm: {
    fields: ["Name", "Email", "Phone", "Message"],
    submitText: "Send Message",
    thankYouMessage: "Thanks for reaching out! I will get back to you soon."
  },

  // ── TESTIMONIALS (new section from questionnaire) ──────────
  testimonials: [
    // Add testimonials as they come in:
    // { quote: "Allison was incredible to work with.", author: "Director Name", company: "Production Co" }
  ],

  // ── FAQ (new section from questionnaire) ────────────────────
  faq: [
    {
      question: "What languages do you record in?",
      answer: "English and Spanish. I am a native bilingual speaker and can deliver in both languages with authentic accent and tone."
    },
    {
      question: "Can you record remotely?",
      answer: "Yes. I have a professional home studio in Los Angeles and can record remotely via Source-Connect, Zoom, and other platforms. Available for sessions worldwide."
    },
    {
      question: "What types of voice over do you do?",
      answer: "Animation, commercials, dubbing, promo, e-learning, audiobooks, and singing. I work across genres in both English and Spanish."
    },
    {
      question: "How quickly can you turn around a project?",
      answer: "Same-day turnaround is available for most projects. Larger projects with multiple deliverables are typically completed within 48 hours."
    }
  ],

  // ── RESUME ─────────────────────────────────────────────────
  resume: {
    downloadFile: "assets/resume/allison-beteta-resume.pdf",
    downloadText: "Download Resume (PDF)"
  },

  // ── CALENDLY (optional booking integration) ─────────────────
  calendly: {
    enabled: false,
    url: "" // Add Calendly URL when ready, e.g. "https://calendly.com/allisonbeteta"
  }
};

// Make data available to other scripts
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_DATA;
}
