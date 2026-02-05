/**
 * ALLISON BETETA — MAIN SITE JAVASCRIPT
 * ============================================================
 * Reads content from SITE_DATA (js/site-data.js) and renders
 * all dynamic sections. Handles audio playback, FAQ toggle,
 * mobile navigation, contact form, and scroll animations.
 * ============================================================
 */

document.addEventListener("DOMContentLoaded", function () {
  var data = window.SITE_DATA || SITE_DATA;
  if (!data) {
    console.error("SITE_DATA not found. Make sure js/site-data.js loads first.");
    return;
  }

  // ── SVG ICONS ──────────────────────────────────────────────

  var ICONS = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" class="faq-chevron"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" fill="currentColor"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>',
    instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
    tiktok: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>',
    youtube: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>',
    imdb: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14.31 9.588v.005c-.077-.048-.227-.07-.42-.07v4.815c.27 0 .44-.06.5-.165.062-.104.095-.405.095-.91v-2.953c0-.331-.022-.55-.063-.66-.04-.11-.135-.168-.283-.168l.17.106zm-3.532.01c-.055-.04-.135-.06-.24-.06-.106 0-.183.017-.236.05-.052.033-.09.095-.113.186-.023.09-.035.333-.035.73v2.653c0 .42.015.68.043.77.028.09.073.15.135.18.062.03.16.045.293.045.093 0 .168-.016.224-.05.056-.033.1-.09.13-.165.03-.08.045-.32.045-.725v-2.75c0-.38-.018-.62-.055-.72-.037-.1-.1-.155-.19-.155l-.002.01zm-5.478-2.598h2.17v9h-2.17zm12.34 0h-2.11c-.69 0-1.25.2-1.69.6-.43.4-.65.94-.65 1.64v4.43c0 .84.22 1.48.66 1.91.44.43 1.08.64 1.91.64h.06c.62 0 1.13-.15 1.55-.44.41-.3.7-.72.86-1.28l.02-.08h-.06c-.26 0-.45-.14-.57-.43-.13-.28-.19-.77-.19-1.47v-4.43c0-.55.08-.96.24-1.24.16-.28.4-.42.72-.42h.08c.36 0 .63.14.8.42.17.28.25.67.25 1.17v4.43c0 .6-.06 1.04-.19 1.32-.12.28-.31.42-.58.42l.03.13.02.06c.28-.02.54-.1.79-.26.24-.16.42-.38.55-.66.13-.28.19-.74.19-1.38v-4.5c0-.6-.1-1.1-.3-1.47-.2-.37-.48-.62-.84-.76-.36-.14-.77-.21-1.25-.21zm-8.62 0h-2.24l-.78 3.51-.82-3.51h-2.31l1.68 5.17v3.83h2.1v-3.72l1.42-5.28h-.05z"/></svg>'
  };

  // ── AUDIO STATE ────────────────────────────────────────────

  var currentAudio = null;
  var currentPlayBtn = null;

  function stopCurrentAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      if (currentPlayBtn) {
        currentPlayBtn.innerHTML = ICONS.play;
        currentPlayBtn.classList.remove("playing");
      }
      document.querySelectorAll(".soundbite-card.playing").forEach(function (c) {
        c.classList.remove("playing");
      });
      currentAudio = null;
      currentPlayBtn = null;
    }
  }

  // ── RENDER: Social Icons ───────────────────────────────────

  function renderSocialIcons(container) {
    var html = "";
    if (data.social.instagram) {
      html += '<a href="' + data.social.instagram + '" target="_blank" rel="noopener noreferrer" title="Instagram">' + ICONS.instagram + "</a>";
    }
    if (data.social.tiktok) {
      html += '<a href="' + data.social.tiktok + '" target="_blank" rel="noopener noreferrer" title="TikTok">' + ICONS.tiktok + "</a>";
    }
    if (data.social.youtube) {
      html += '<a href="' + data.social.youtube + '" target="_blank" rel="noopener noreferrer" title="YouTube">' + ICONS.youtube + "</a>";
    }
    if (data.social.imdb) {
      html += '<a href="' + data.social.imdb + '" target="_blank" rel="noopener noreferrer" title="IMDb">' + ICONS.imdb + "</a>";
    }
    container.innerHTML = html;
  }

  var navSocial = document.querySelector(".nav-bar .social-icons");
  if (navSocial) renderSocialIcons(navSocial);

  var footerSocial = document.getElementById("social-links-footer");
  if (footerSocial) {
    var fHtml = "";
    if (data.social.instagram) fHtml += '<a href="' + data.social.instagram + '" class="social-link" target="_blank" rel="noopener noreferrer" title="Instagram">' + ICONS.instagram + "</a>";
    if (data.social.tiktok) fHtml += '<a href="' + data.social.tiktok + '" class="social-link" target="_blank" rel="noopener noreferrer" title="TikTok">' + ICONS.tiktok + "</a>";
    if (data.social.youtube) fHtml += '<a href="' + data.social.youtube + '" class="social-link" target="_blank" rel="noopener noreferrer" title="YouTube">' + ICONS.youtube + "</a>";
    if (data.social.imdb) fHtml += '<a href="' + data.social.imdb + '" class="social-link" target="_blank" rel="noopener noreferrer" title="IMDb">' + ICONS.imdb + "</a>";
    footerSocial.innerHTML = fHtml;
  }

  // ── RENDER: Hero Background ───────────────────────────────

  var heroBg = document.getElementById("hero-bg");
  if (heroBg && data.hero && data.hero.image) {
    heroBg.innerHTML = '<img src="' + data.hero.image + '" alt="' + data.name + '">';
  }

  // ── RENDER: About Image ───────────────────────────────────

  var aboutImage = document.getElementById("about-image");
  if (aboutImage && data.about && data.about.image) {
    aboutImage.innerHTML = '<img src="' + data.about.image + '" alt="About ' + data.name + '">';
  }

  // ── RENDER: Photo Grid ─────────────────────────────────────

  var photoGrid = document.getElementById("photo-grid");
  if (photoGrid && data.photoGrid) {
    var colors = ["c1", "c2", "c3", "c4"];
    var gHtml = "";
    data.photoGrid.forEach(function (photo, i) {
      gHtml += '<div class="photo-grid-item">';
      gHtml += '<img src="' + photo.src + '" alt="' + photo.alt + '" loading="lazy" onerror="this.parentElement.innerHTML=\'<div class=&quot;photo-placeholder ' + colors[i] + '&quot;>Photo ' + (i + 1) + '</div>\'">';
      gHtml += "</div>";
    });
    photoGrid.innerHTML = gHtml;
  }

  // ── RENDER: Voice Over Reels ───────────────────────────────

  var reelsGrid = document.getElementById("reels-grid");
  if (reelsGrid && data.reels) {
    reelsGrid.classList.add("reveal-stagger");
    var rHtml = "";
    data.reels.forEach(function (reel, i) {
      rHtml += '<div class="reel-card reveal">';
      rHtml += '<h3 class="reel-title">' + reel.title + "</h3>";
      rHtml += '<div class="audio-player">';
      rHtml += '<button class="play-btn" data-reel-index="' + i + '" aria-label="Play ' + reel.title + '">' + ICONS.play + "</button>";
      rHtml += '<div class="progress-bar" data-reel-index="' + i + '"><div class="progress-fill"></div></div>';
      rHtml += '<span class="duration">' + reel.duration + "</span>";
      rHtml += "</div></div>";
    });
    reelsGrid.innerHTML = rHtml;

    reelsGrid.querySelectorAll(".play-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var index = parseInt(this.getAttribute("data-reel-index"), 10);
        var reel = data.reels[index];
        var progressBar = reelsGrid.querySelector('.progress-bar[data-reel-index="' + index + '"]');
        var progressFill = progressBar.querySelector(".progress-fill");
        var durationEl = this.closest(".audio-player").querySelector(".duration");

        if (currentAudio && currentPlayBtn === this) {
          if (currentAudio.paused) {
            currentAudio.play();
            this.innerHTML = ICONS.pause;
            this.classList.add("playing");
          } else {
            currentAudio.pause();
            this.innerHTML = ICONS.play;
            this.classList.remove("playing");
          }
          return;
        }

        stopCurrentAudio();

        var audio = new Audio(reel.src);
        currentAudio = audio;
        currentPlayBtn = this;

        audio.addEventListener("loadedmetadata", function () {
          var m = Math.floor(audio.duration / 60);
          var s = Math.floor(audio.duration % 60);
          durationEl.textContent = m + ":" + (s < 10 ? "0" : "") + s;
        });

        audio.addEventListener("timeupdate", function () {
          if (audio.duration) {
            progressFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
          }
        });

        audio.addEventListener("ended", function () {
          btn.innerHTML = ICONS.play;
          btn.classList.remove("playing");
          progressFill.style.width = "0%";
          currentAudio = null;
          currentPlayBtn = null;
        });

        audio.addEventListener("error", function () {
          durationEl.textContent = "--:--";
        });

        progressBar.addEventListener("click", function (e) {
          if (currentAudio && currentAudio.duration) {
            var rect = progressBar.getBoundingClientRect();
            currentAudio.currentTime = ((e.clientX - rect.left) / rect.width) * currentAudio.duration;
          }
        });

        audio.play();
        this.innerHTML = ICONS.pause;
        this.classList.add("playing");
      });
    });
  }

  // ── RENDER: Featured Work ──────────────────────────────────

  var workGrid = document.getElementById("work-grid");
  if (workGrid && data.featuredWork) {
    workGrid.classList.add("reveal-stagger");
    var wHtml = "";
    data.featuredWork.forEach(function (work) {
      wHtml += '<div class="work-card reveal">';
      wHtml += '<div class="work-thumbnail">';
      wHtml += '<img src="' + work.thumbnail + '" alt="' + work.title + '" loading="lazy" onerror="this.style.display=\'none\'">';
      wHtml += '<div class="work-play-overlay"><div class="work-play-btn">' + ICONS.play + "</div></div>";
      wHtml += "</div>";
      wHtml += '<div class="work-info">';
      wHtml += '<h4 class="work-title">' + work.title + "</h4>";
      wHtml += '<p class="work-role">' + work.role + "</p>";
      wHtml += "</div></div>";
    });
    workGrid.innerHTML = wHtml;
  }

  // ── RENDER: Sound Bites ────────────────────────────────────

  var soundbitesGrid = document.getElementById("soundbites-grid");
  if (soundbitesGrid && data.soundBites) {
    soundbitesGrid.classList.add("reveal-stagger");
    var sbHtml = "";
    data.soundBites.forEach(function (bite, i) {
      sbHtml += '<div class="soundbite-card reveal" data-bite-index="' + i + '">';
      sbHtml += '<div class="soundbite-icon color-' + bite.color + '">' + ICONS.mic + "</div>";
      sbHtml += '<span class="soundbite-label">' + bite.label + "</span>";
      sbHtml += "</div>";
    });
    soundbitesGrid.innerHTML = sbHtml;

    soundbitesGrid.querySelectorAll(".soundbite-card").forEach(function (card) {
      card.addEventListener("click", function () {
        var index = parseInt(this.getAttribute("data-bite-index"), 10);
        var bite = data.soundBites[index];

        if (currentAudio && this.classList.contains("playing")) {
          stopCurrentAudio();
          return;
        }
        stopCurrentAudio();

        var audio = new Audio(bite.src);
        currentAudio = audio;
        this.classList.add("playing");

        audio.addEventListener("ended", function () {
          card.classList.remove("playing");
          currentAudio = null;
        });

        audio.addEventListener("error", function () {
          card.classList.remove("playing");
        });

        audio.play();
      });
    });
  }

  // ── RENDER: Brand Logos ────────────────────────────────────

  var logosTrack = document.getElementById("logos-track");
  if (logosTrack && data.brandLogos && data.brandLogos.length > 0) {
    var lHtml = "";
    data.brandLogos.forEach(function (logo) {
      lHtml += '<img src="' + logo.src + '" alt="' + logo.name + '" loading="lazy">';
    });
    logosTrack.innerHTML = lHtml;
  }

  // ── RENDER: Bookings ───────────────────────────────────────

  var bookingsList = document.getElementById("bookings-list");
  if (bookingsList && data.bookings) {
    bookingsList.classList.add("reveal-stagger");
    var bHtml = "";
    data.bookings.forEach(function (booking) {
      bHtml += '<div class="booking-item reveal">';
      bHtml += '<h4 class="booking-title">' + booking.title + "</h4>";
      bHtml += '<p class="booking-type">' + booking.type + "</p>";
      bHtml += "</div>";
    });
    bookingsList.innerHTML = bHtml;
  }

  var resumeDownload = document.getElementById("resume-download");
  if (resumeDownload && data.resume && data.resume.downloadFile) {
    resumeDownload.innerHTML = '<a href="' + data.resume.downloadFile + '" download class="reveal">' + ICONS.download + " " + data.resume.downloadText + "</a>";
  }

  // ── RENDER: About ──────────────────────────────────────────

  var aboutText = document.getElementById("about-text");
  if (aboutText && data.about && data.about.bio) {
    var aHtml = "";
    data.about.bio.forEach(function (p) {
      aHtml += "<p>" + p + "</p>";
    });
    aboutText.innerHTML = aHtml;
  }

  // ── RENDER: FAQ ────────────────────────────────────────────

  var faqContainer = document.getElementById("faq-container");
  if (faqContainer && data.faq && data.faq.length > 0) {
    var faqHtml = "";
    data.faq.forEach(function (item, i) {
      faqHtml += '<div class="faq-item reveal" data-faq-index="' + i + '">';
      faqHtml += '<button class="faq-question" aria-expanded="false">';
      faqHtml += "<span>" + item.question + "</span>";
      faqHtml += ICONS.chevron;
      faqHtml += "</button>";
      faqHtml += '<div class="faq-answer"><div class="faq-answer-inner">' + item.answer + "</div></div>";
      faqHtml += "</div>";
    });
    faqContainer.innerHTML = faqHtml;

    faqContainer.querySelectorAll(".faq-question").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = this.closest(".faq-item");
        var isOpen = item.classList.contains("open");

        faqContainer.querySelectorAll(".faq-item.open").forEach(function (o) {
          o.classList.remove("open");
          o.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("open");
          this.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // ── RENDER: Testimonials ───────────────────────────────────

  var testimonialsSection = document.getElementById("testimonials");
  var testimonialsGrid = document.getElementById("testimonials-grid");
  if (testimonialsGrid && data.testimonials && data.testimonials.length > 0) {
    testimonialsSection.style.display = "block";
    testimonialsGrid.classList.add("reveal-stagger");
    var tHtml = "";
    data.testimonials.forEach(function (t) {
      tHtml += '<div class="testimonial-card reveal">';
      tHtml += '<p class="testimonial-quote">\u201C' + t.quote + '\u201D</p>';
      tHtml += '<p class="testimonial-author">' + t.author + "</p>";
      if (t.company) tHtml += '<p class="testimonial-company">' + t.company + "</p>";
      tHtml += "</div>";
    });
    testimonialsGrid.innerHTML = tHtml;
  }

  // ── RENDER: Contact Agents ─────────────────────────────────

  var contactAgents = document.getElementById("contact-agents");
  if (contactAgents && data.agents) {
    var agHtml = "";
    data.agents.forEach(function (agent) {
      agHtml += '<div class="contact-card reveal">';
      agHtml += "<div>";
      agHtml += '<p class="contact-label">' + agent.type + "</p>";
      agHtml += '<p class="contact-value">' + agent.name + "</p>";
      agHtml += "</div>";
      if (agent.email) agHtml += '<p class="contact-value"><a href="mailto:' + agent.email + '">' + agent.email + "</a></p>";
      agHtml += "</div>";
    });

    if (data.email) {
      agHtml += '<div class="contact-card reveal">';
      agHtml += "<div>";
      agHtml += '<p class="contact-label">Direct Contact</p>';
      agHtml += '<p class="contact-value">' + data.name + "</p>";
      agHtml += "</div>";
      agHtml += '<p class="contact-value"><a href="mailto:' + data.email + '">' + data.email + "</a></p>";
      agHtml += "</div>";
    }
    contactAgents.innerHTML = agHtml;
  }

  // ── RENDER: Calendly ───────────────────────────────────────

  var calendlyContainer = document.getElementById("calendly-container");
  if (calendlyContainer && data.calendly && data.calendly.enabled && data.calendly.url) {
    calendlyContainer.style.display = "block";
    calendlyContainer.innerHTML = '<div style="text-align:center;margin-top:20px"><a href="' + data.calendly.url + '" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-block">Schedule a Session</a></div>';
  }

  // ── MOBILE NAV ─────────────────────────────────────────────

  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ── CONTACT FORM ───────────────────────────────────────────

  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var honeypot = contactForm.querySelector('input[name="website"]');
      if (honeypot && honeypot.value) return;

      var name = contactForm.querySelector("#contact-name").value.trim();
      var email = contactForm.querySelector("#contact-email").value.trim();
      var message = contactForm.querySelector("#contact-message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all required fields.";
        formStatus.className = "form-status error";
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      formStatus.textContent = data.contactForm.thankYouMessage;
      formStatus.className = "form-status success";
      contactForm.reset();

      setTimeout(function () {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }, 5000);
    });
  }

  // ── SCROLL: Navbar ─────────────────────────────────────────

  var navbar = document.querySelector(".nav-bar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // ── SCROLL ANIMATIONS (Intersection Observer) ──────────────

  var revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });

    // Also observe section headers and other static reveal elements
    document.querySelectorAll(".section-header, .about-container, .bookings-image, .resume-download a, .contact-form").forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  } else {
    // Fallback: show everything if IntersectionObserver not supported
    revealElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }
});
