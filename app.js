/* ============================================================
   UTSAV — Interactive Wedding Invitation Controller
   Features: Gate Reveal, Web Audio Tanpura/Bansuri Synth,
             Bilingual Toggle (EN/HI), Reveal-the-Date Slots,
             Countdown, .ics Calendar Exports, WhatsApp RSVP
   ============================================================ */

(function () {
  const D = window.INVITE_DATA;
  let lang = "en";
  let dateRevealed = false;
  let audioEngine = null;

  const $ = (id) => document.getElementById(id);
  const t = (val) => (val && typeof val === "object" ? val[lang] || val.en : val);

  /* ----------------------------------------------------------
     Bespoke Full-Color Ceremony Medallions (No AI Slop)
     Also supports custom PNG drop-in at assets/ceremony-<id>.png
     ---------------------------------------------------------- */
  const ICONS = {
    haldi: `<div class="ceremony-art-badge" aria-hidden="true">
      <svg class="ceremony-art-svg" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="36" fill="#FDF3DC"/>
        <!-- Soft Marigold Petals Halo -->
        <circle cx="40" cy="18" r="6" fill="#E89D24"/>
        <circle cx="24" cy="23" r="5.5" fill="#F0B429"/>
        <circle cx="56" cy="23" r="5.5" fill="#F0B429"/>
        <circle cx="17" cy="36" r="4.5" fill="#D97724"/>
        <circle cx="63" cy="36" r="4.5" fill="#D97724"/>
        <!-- Brass Haldi Bowl -->
        <path d="M20 42C20 55 29 61 40 61C51 61 60 55 60 42H20Z" fill="#B08D4F" stroke="#6E4E1F" stroke-width="1.3"/>
        <ellipse cx="40" cy="42" rx="20" ry="6" fill="#F4C430" stroke="#6E4E1F" stroke-width="1.2"/>
        <path d="M26 40C30 35 50 35 54 40" fill="#E69E14"/>
        <!-- Spoon -->
        <path d="M47 39L60 22" stroke="#6E4E1F" stroke-width="2" stroke-linecap="round"/>
        <circle cx="60.5" cy="21.5" r="2" fill="#D4B475"/>
        <!-- Mango leaves -->
        <path d="M18 46C12 43 10 51 16 54C20 56 22 50 18 46Z" fill="#4F6F52"/>
        <path d="M62 46C68 43 70 51 64 54C60 56 58 50 62 46Z" fill="#4F6F52"/>
      </svg>
    </div>`,
    mehendi: `<div class="ceremony-art-badge" aria-hidden="true">
      <svg class="ceremony-art-svg" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="36" fill="#EEF3EC"/>
        <!-- Subtle Floral Arch -->
        <circle cx="22" cy="22" r="4" fill="#D98E73" opacity="0.8"/>
        <circle cx="58" cy="22" r="4" fill="#D98E73" opacity="0.8"/>
        <circle cx="40" cy="14" r="3.5" fill="#4F6F52" opacity="0.7"/>
        <!-- Henna Paisley & Lotus Hand Motif -->
        <path d="M40 19C27 32 23 44 29 55C34 64 46 64 51 55C57 44 53 32 40 19Z" fill="#8C3B2B" stroke="#521022" stroke-width="1.3"/>
        <path d="M40 26C33 35 31 44 35 51C38 56 42 56 45 51C49 44 47 35 40 26Z" fill="#B55A3E" opacity="0.9"/>
        <circle cx="40" cy="42" r="5" fill="#F7EFE1" stroke="#521022" stroke-width="1"/>
        <circle cx="40" cy="42" r="2" fill="#521022"/>
        <!-- Decorative dots -->
        <circle cx="40" cy="31" r="1.4" fill="#F7EFE1"/>
        <circle cx="33" cy="46" r="1.3" fill="#F7EFE1"/>
        <circle cx="47" cy="46" r="1.3" fill="#F7EFE1"/>
        <!-- Leaves base -->
        <path d="M22 57C26 52 33 56 35 62" stroke="#4F6F52" stroke-width="2" stroke-linecap="round"/>
        <path d="M58 57C54 52 47 56 45 62" stroke="#4F6F52" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>`,
    sangeet: `<div class="ceremony-art-badge" aria-hidden="true">
      <svg class="ceremony-art-svg" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="36" fill="#2B1422"/>
        <!-- Twinkling stars -->
        <circle cx="22" cy="24" r="1.5" fill="#E8D5AD"/>
        <circle cx="58" cy="22" r="1.8" fill="#E8D5AD"/>
        <circle cx="28" cy="16" r="1.2" fill="#D4B475"/>
        <circle cx="52" cy="16" r="1.1" fill="#D4B475"/>
        <!-- Traditional Dholak -->
        <path d="M20 44C28 36 52 36 60 44C52 54 28 54 20 44Z" fill="#B06D3B" stroke="#D4B475" stroke-width="1.3"/>
        <ellipse cx="20" cy="44" rx="5" ry="10" fill="#F5E9D6" stroke="#8E6A30" stroke-width="1.2"/>
        <ellipse cx="60" cy="44" rx="5" ry="10" fill="#F5E9D6" stroke="#8E6A30" stroke-width="1.2"/>
        <path d="M26 39L32 50M34 38L40 51M42 38L48 51M50 39L55 49" stroke="#521022" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Floating musical note -->
        <path d="M40 31V19L50 17V27" stroke="#E8D5AD" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="38" cy="31" r="2.6" fill="#E8D5AD"/>
        <circle cx="48" cy="27" r="2.6" fill="#E8D5AD"/>
      </svg>
    </div>`,
    vivaah: `<div class="ceremony-art-badge" aria-hidden="true">
      <svg class="ceremony-art-svg" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="36" fill="#FAF0E4"/>
        <!-- Sacred Flame Halo -->
        <circle cx="40" cy="34" r="17" fill="#F4C430" opacity="0.22"/>
        <!-- Sacred Havan Flame -->
        <path d="M40 16C48 27 52 36 46 46C43 50 37 50 34 46C28 36 32 27 40 16Z" fill="#D95B26"/>
        <path d="M40 25C44 32 46 38 42 44C40 46 38 46 36 44C34 38 36 32 40 25Z" fill="#F7C948"/>
        <!-- Havan Kund Base -->
        <path d="M20 48H60L55 60H25L20 48Z" fill="#8E3B2E" stroke="#521022" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M17 48H63" stroke="#B08D4F" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M27 54H53" stroke="#D4B475" stroke-width="1.3"/>
      </svg>
    </div>`,
    reception: `<div class="ceremony-art-badge" aria-hidden="true">
      <svg class="ceremony-art-svg" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="36" fill="#23131A"/>
        <!-- Palace Arch Glow -->
        <path d="M20 62V36C20 25 29 18 40 18C51 18 60 25 60 36V62H20Z" fill="#521022" stroke="#D4B475" stroke-width="1.3"/>
        <!-- Golden Chandelier -->
        <path d="M40 18V29" stroke="#E8D5AD" stroke-width="1.4"/>
        <path d="M28 36C32 42 48 42 52 36" stroke="#E8D5AD" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M32 31C35 35 45 35 48 31" stroke="#D4B475" stroke-width="1.2" stroke-linecap="round"/>
        <circle cx="28" cy="35" r="2" fill="#F7E7B4"/>
        <circle cx="40" cy="31" r="2.2" fill="#F7E7B4"/>
        <circle cx="52" cy="35" r="2" fill="#F7E7B4"/>
        <circle cx="40" cy="42" r="2" fill="#E8D5AD"/>
        <!-- Hanging Lanterns -->
        <circle cx="29" cy="54" r="3.5" fill="#F0B429" opacity="0.85"/>
        <circle cx="40" cy="54" r="4" fill="#F7E7B4"/>
        <circle cx="51" cy="54" r="3.5" fill="#F0B429" opacity="0.85"/>
      </svg>
    </div>`,
  };

  /* ----------------------------------------------------------
     Background Music Controller
     Plays real MP3 from assets/music.mp3 when present!
     Falls back automatically to soft Tanpura + Raag Yaman synth.
     ---------------------------------------------------------- */
  function createAmbientMusic() {
    const mp3 = $("bgAudio");
    let useMp3 = false;
    let mp3Checked = false;
    let ctx = null;
    let masterGain = null;
    let isPlaying = false;
    let melodyTimer = null;

    // Lush Raag Yaman wedding melody (Santoor / Flute-like warm phrasing)
    const notes = {
      Sa: 261.63, Re: 293.66, Ga: 329.63, MaT: 369.99, Pa: 392.0,
      Dha: 440.0, Ni: 493.88, Sa2: 523.25, Re2: 587.33, Ga2: 659.25,
    };
    const phrase = [
      "Ni", "Re", "Ga", "MaT", "Pa", "Dha", "Ni", "Sa2",
      "Ni", "Dha", "Pa", "MaT", "Ga", "Re", "Sa", "Ga",
      "Pa", "Dha", "Sa2", "Re2", "Ga2", "Re2", "Sa2", "Ni",
      "Dha", "Pa", "MaT", "Ga", "Re", "Ga", "Re", "Sa",
    ];
    let step = 0;

    function initSynth() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0;
      masterGain.connect(ctx.destination);

      // Warm harmonic Tanpura bed (Sa - Pa - Sa)
      [130.81, 196.0, 261.63].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = i === 0 ? "sawtooth" : "triangle";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = i === 0 ? 320 : 480;
        g.gain.value = i === 0 ? 0.09 : 0.06;
        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start();
      });
    }

    function playPluck() {
      if (!ctx || !isPlaying || useMp3) return;
      const now = ctx.currentTime;
      const key = phrase[step % phrase.length];
      const noteFreq = notes[key] || 261.63;
      step++;

      // Dual-voice warm Santoor/Flute tone (fundamental + soft octave harmonic)
      [1, 2].forEach((mult, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(noteFreq * mult, now);
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(i === 0 ? 1800 : 1200, now);

        const peak = i === 0 ? 0.28 : 0.08;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(peak, now + 0.045);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

        osc.connect(lp);
        lp.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + 1.45);
      });
    }

    function playSynth() {
      if (!ctx) initSynth();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      isPlaying = true;
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.92, ctx.currentTime, 0.35);
      if (!melodyTimer) {
        playPluck();
        melodyTimer = setInterval(playPluck, 620);
      }
      updateAudioUI(true);
    }

    return {
      play() {
        // Try playing real MP3 synchronously inside the tap gesture
        if (mp3 && !mp3Checked) {
          mp3Checked = true;
          mp3.volume = 1.0;
          const p = mp3.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              useMp3 = true;
              isPlaying = true;
              updateAudioUI(true);
            }).catch(() => {
              useMp3 = false;
              playSynth();
            });
            return;
          }
        }
        if (useMp3 && mp3) {
          mp3.play().catch(() => {});
          isPlaying = true;
          updateAudioUI(true);
          return;
        }
        playSynth();
      },
      pause() {
        isPlaying = false;
        if (useMp3 && mp3) {
          mp3.pause();
        }
        if (ctx && masterGain) {
          masterGain.gain.cancelScheduledValues(ctx.currentTime);
          masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
        }
        if (melodyTimer) {
          clearInterval(melodyTimer);
          melodyTimer = null;
        }
        updateAudioUI(false);
      },
      toggle() {
        if (isPlaying) this.pause();
        else this.play();
      },
    };
  }

  function updateAudioUI(playing) {
    const btn = $("audioToggleBtn");
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
  }

  /* ----------------------------------------------------------
     Render All Content (Reactive to Language Switch EN <-> HI)
     ---------------------------------------------------------- */
  function renderContent() {
    document.body.dataset.lang = lang;

    // Gate cover removed (guard safely)
    if ($("gateInvocation")) {
      $("gateInvocation").textContent = D.opening.invocation;
      $("gateTagline").textContent = t(D.opening.tagline);
      $("gateBride").textContent = t(D.couple.brideFirst);
      $("gateGroom").textContent = t(D.couple.groomFirst);
      $("gateMeta").textContent = `${t(D.couple.dateRange)} · ${t(D.couple.city)}`;
      $("openBtnLabel").textContent = t(D.opening.tapLabel);
    }
    document.querySelectorAll(".lang-chip").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.setLang === lang);
    });

    // HUD
    if ($("hudMonogram")) $("hudMonogram").textContent = t(D.couple.monogram);
    $("langToggleText").textContent = lang === "en" ? "हिं" : "EN";

    // Hero
    $("heroInvocation").textContent = D.opening.invocation;
    $("heroBride").textContent = t(D.couple.brideFirst);
    $("heroGroom").textContent = t(D.couple.groomFirst);
    $("heroDateRange").textContent = t(D.couple.dateRange);
    $("heroCity").textContent = t(D.couple.city);
    $("scrollHintText").textContent = t(D.ui.scrollHint);

    // Lineage Scroll
    $("lineageHeading").textContent = t(D.lineage.heading);
    $("lineageShloka").textContent = t(D.opening.shloka);
    $("lineageSub").textContent = t(D.lineage.sub);
    $("groomHonorific").textContent = t(D.lineage.groom.honorific);
    $("groomName").textContent = t(D.lineage.groom.name);
    $("groomParents").textContent = t(D.lineage.groom.parents);
    $("groomGrandparents").textContent = t(D.lineage.groom.grandparents);
    $("groomCity").textContent = t(D.lineage.groom.city);
    $("brideHonorific").textContent = t(D.lineage.bride.honorific);
    $("brideName").textContent = t(D.lineage.bride.name);
    $("brideParents").textContent = t(D.lineage.bride.parents);
    $("brideGrandparents").textContent = t(D.lineage.bride.grandparents);
    $("brideCity").textContent = t(D.lineage.bride.city);

    // Reveal the Date + Countdown labels
    $("revealHeading").textContent = t(D.ui.revealHeading);
    $("revealBtnLabel").textContent = t(D.ui.revealButton);
    const pLabels = document.querySelectorAll(".plaque-label");
    if (pLabels.length === 3) {
      pLabels[0].textContent = lang === "hi" ? "दिन" : "DAY";
      pLabels[1].textContent = lang === "hi" ? "माह" : "MONTH";
      pLabels[2].textContent = lang === "hi" ? "वर्ष" : "YEAR";
    }
    if (dateRevealed) {
      $("plaqueDay").textContent = D.revealDate.day;
      $("plaqueMonth").textContent = t(D.revealDate.month);
      $("plaqueYear").textContent = D.revealDate.year;
      $("revealedNote").textContent = t(D.ui.revealedNote);
      $("revealedNote").hidden = false;
    }
    $("cdDaysLabel").textContent = t(D.ui.days);
    $("cdHoursLabel").textContent = t(D.ui.hours);
    $("cdMinsLabel").textContent = t(D.ui.mins);
    $("cdSecsLabel").textContent = t(D.ui.secs);

    // Story Gallery (Auto-playing Slideshow with Dots, Swipe & Lightbox)
    $("storyHeading").textContent = t(D.story.heading);
    $("storyBlurb").textContent = t(D.story.blurb);
    renderStorySlideshow();
    renderStoryTimeline();

    // Ceremonies (Jharokha Arch Cards)
    $("ceremoniesHeading").textContent = t(D.ui.ceremoniesHeading);
    $("ceremoniesSub").textContent = t(D.ui.ceremoniesSub);
    // Direct fast JPEG render (no extra HEAD requests per card on mobile!)
    $("eventsList").innerHTML = D.events
      .map((ev) => {
        const swatches = ev.dressCode.swatches
          .map((hex) => `<i style="background:${hex}"></i>`)
          .join("");
        return `
        <article class="jharokha-card">
          <div class="ceremony-slot" data-ceremony-id="${ev.id}">
            <div class="ceremony-png-wrap"><img class="ceremony-png-img" src="assets/ceremony-${ev.id}.jpg" alt="${ev.id} illustration" loading="lazy" decoding="async" /></div>
          </div>
          <h3 class="jharokha-title">${t(ev.title)}</h3>
          <p class="jharokha-date">${t(ev.date)}</p>
          <p class="jharokha-time">${t(ev.time)}</p>
          <div class="jharokha-divider"></div>
          <p class="jharokha-venue">${t(ev.venue)}</p>
          <p class="jharokha-address">${ev.address}</p>
          <div class="dresscode-row">
            <span class="swatch-dots">${swatches}</span>
            <span>${t(D.ui.dressCode)}: ${t(ev.dressCode.label)}</span>
          </div>
          <div class="jharokha-actions">
            <a class="btn-chip" href="${ev.mapUrl}" target="_blank" rel="noopener">${t(D.ui.viewMap)} ↗</a>
            <button type="button" class="btn-chip" data-ics-id="${ev.id}">+ ${t(D.ui.addCal)}</button>
          </div>
        </article>`;
      })
      .join("");

    document.querySelectorAll("[data-ics-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = D.events.find((e) => e.id === btn.dataset.icsId);
        if (ev) downloadICS([ev], `${ev.id}-wedding.ics`);
      });
    });

    // Hospitality
    $("hospitalityHeading").textContent = t(D.hospitality.heading);
    $("travelTitle").textContent = t(D.hospitality.travel.title);
    $("travelText").textContent = t(D.hospitality.travel.text);
    $("stayTitle").textContent = t(D.hospitality.stay.title);
    $("stayText").textContent = t(D.hospitality.stay.text);

    // Gifts / Blessing Envelope (Heartfelt message card, no UPI)
    if (D.gifts && $("giftsHeading")) {
      $("giftsHeading").textContent = t(D.gifts.heading);
      $("giftsSub").textContent = t(D.gifts.subheading);
      $("giftsMessage").textContent = t(D.gifts.message);
      if ($("giftTapHint")) $("giftTapHint").textContent = t(D.gifts.tapPrompt);
      if ($("giftCardTitle")) $("giftCardTitle").textContent = t(D.gifts.cardTitle);
      if ($("giftCardMsg")) $("giftCardMsg").textContent = t(D.gifts.cardMessage);
      if ($("giftCardSign")) $("giftCardSign").textContent = t(D.gifts.cardSign);
    }

    // Aashirvaad / Wishes Wall
    renderWishesWall();

    // Compliments & Note
    $("complimentsHeading").textContent = t(D.compliments.heading);
    $("complimentsList").innerHTML = D.compliments.groups
      .map((g) => `<li>${t(g)}</li>`)
      .join("");
    $("noteHeading").textContent = t(D.compliments.noteHeading);
    $("noteText").textContent = t(D.compliments.note);
    $("noteSign").textContent = `— ${t(D.couple.brideFirst)} & ${t(D.couple.groomFirst)}`;

    if ($("locationsBtnLabel")) $("locationsBtnLabel").textContent = t(D.ui.locationsBtn);
    if ($("calendarBtnLabel")) $("calendarBtnLabel").textContent = t(D.ui.calendarBtn);
    if ($("rsvpBtnLabel")) $("rsvpBtnLabel").textContent = t(D.ui.rsvpBtn);

    // Closing
    if ($("closingCouple")) {
      $("closingCouple").textContent = `${t(D.couple.brideFirst)} & ${t(D.couple.groomFirst)}`;
    }
    if ($("closingHashtag")) $("closingHashtag").textContent = D.couple.hashtag;
    if ($("closingSong")) $("closingSong").textContent = `♪ ${t(D.couple.songLabel)}`;
    $("footerCredit").textContent = t(D.ui.footerCredit);

    // Modals text
    $("locModalTitle").textContent = t(D.ui.locationsBtn);
    $("calModalTitle").textContent = t(D.ui.calendarBtn);
    $("downloadAllIcsBtn").textContent = t(D.ui.addAllCal);
    if ($("rsvpModalTitle")) $("rsvpModalTitle").textContent = t(D.ui.rsvpTitle);
    if ($("rsvpModalSub")) $("rsvpModalSub").textContent = t(D.ui.rsvpSub);

    renderModals();
  }

  function renderModals() {
    const primary = D.events[0];
    $("locationsModalBody").innerHTML = `
      <div class="modal-row">
        <div>
          <strong>${t(primary.venue)}</strong>
          <span>${primary.address}</span>
        </div>
        <a class="btn-chip" href="${primary.mapUrl}" target="_blank" rel="noopener">${t(D.ui.viewMap)} ↗</a>
      </div>`;

    $("calendarModalBody").innerHTML = D.events
      .map(
        (ev) => `
      <div class="modal-row">
        <div>
          <strong>${t(ev.title)}</strong>
          <span>${t(ev.date)} · ${t(ev.time)}</span>
        </div>
        <button type="button" class="btn-chip" data-modal-ics="${ev.id}">+ ${t(D.ui.addCal)}</button>
      </div>`
      )
      .join("");

    document.querySelectorAll("[data-modal-ics]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = D.events.find((e) => e.id === btn.dataset.modalIcs);
        if (ev) downloadICS([ev], `${ev.id}-wedding.ics`);
      });
    });
  }

  let storySlideIndex = 0;
  let storySlideTimer = null;

  function renderStorySlideshow() {
    const photos = D.story.photos;
    const container = $("storyGallery");
    if (!container || !photos.length) return;

    if (storySlideTimer) {
      clearInterval(storySlideTimer);
      storySlideTimer = null;
    }

    storySlideIndex = storySlideIndex % photos.length;
    const cardsHtml = photos
      .map(
        (p, idx) => `
      <figure class="story-carousel-item ${idx === storySlideIndex ? "is-active" : ""}" data-cidx="${idx}">
        <div class="story-carousel-img-box">
          <img src="${p.src}" alt="${t(p.caption)}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />
        </div>
        <div class="story-carousel-divider" aria-hidden="true"><span></span><em>✦</em><span></span></div>
        <figcaption class="story-carousel-meta">
          <span class="story-tag">${t(p.tag)}</span>
          <span class="story-caption-text">${t(p.caption)}</span>
        </figcaption>
      </figure>`
      )
      .join("");

    const dotsHtml = photos
      .map(
        (_, idx) =>
          `<button type="button" class="story-dot ${idx === storySlideIndex ? "is-active" : ""}" data-dot-idx="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join("");

    container.innerHTML = `
      <div class="story-carousel-wrap">
        <button type="button" class="story-carousel-nav story-carousel-nav--prev" id="storyPrevBtn" aria-label="Previous photo">‹</button>
        <div class="story-carousel-track" id="storyTrack">
          ${cardsHtml}
        </div>
        <button type="button" class="story-carousel-nav story-carousel-nav--next" id="storyNextBtn" aria-label="Next photo">›</button>
        <div class="story-dots">${dotsHtml}</div>
      </div>`;

    const track = $("storyTrack");
    const items = Array.from(track.querySelectorAll(".story-carousel-item"));
    const dots = Array.from(container.querySelectorAll(".story-dot"));

    const setActiveVisual = (idx) => {
      storySlideIndex = idx;
      items.forEach((it, i) => it.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    const scrollToIdx = (idx) => {
      const clamped = (idx + photos.length) % photos.length;
      const target = items[clamped];
      if (target) {
        const left = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
        track.scrollTo({ left, behavior: "smooth" });
      }
      setActiveVisual(clamped);
    };

    // Sync active dot & card scale natively during finger swipe (throttled with rAF)
    let scrollRaf = null;
    track.addEventListener(
      "scroll",
      () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = null;
          const center = track.scrollLeft + track.clientWidth / 2;
          let bestIdx = 0;
          let bestDist = Infinity;
          items.forEach((it, i) => {
            const ic = it.offsetLeft + it.clientWidth / 2;
            const dist = Math.abs(ic - center);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = i;
            }
          });
          setActiveVisual(bestIdx);
        });
      },
      { passive: true }
    );

    $("storyPrevBtn").addEventListener("click", () => scrollToIdx(storySlideIndex - 1));
    $("storyNextBtn").addEventListener("click", () => scrollToIdx(storySlideIndex + 1));
    dots.forEach((dot) => {
      dot.addEventListener("click", () => scrollToIdx(Number(dot.dataset.dotIdx)));
    });

    // Tap photo to open fullscreen lightbox
    items.forEach((it, idx) => {
      const img = it.querySelector("img");
      if (img) img.addEventListener("click", () => openLightbox(idx));
    });
  }

  /* ----------------------------------------------------------
     Our Story Milestone Timeline
     ---------------------------------------------------------- */
  function renderStoryTimeline() {
    const host = $("storyTimeline");
    if (!host || !D.story.milestones) return;
    host.innerHTML = D.story.milestones
      .map(
        (m) => `
      <div class="timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <span class="timeline-year">${m.year}</span>
        <h4 class="timeline-title">${t(m.title)}</h4>
        <p class="timeline-text">${t(m.text)}</p>
      </div>`
      )
      .join("");
  }

  /* ----------------------------------------------------------
     Fullscreen Photo Lightbox
     ---------------------------------------------------------- */
  let lightboxIdx = 0;

  function openLightbox(idx) {
    const lb = $("photoLightbox");
    const photos = D.story.photos;
    if (!lb || !photos.length) return;
    lightboxIdx = (idx + photos.length) % photos.length;
    $("lightboxImg").src = photos[lightboxIdx].src;
    $("lightboxImg").alt = t(photos[lightboxIdx].caption);
    $("lightboxCaption").textContent = `${t(photos[lightboxIdx].tag)} · ${t(photos[lightboxIdx].caption)}`;
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = $("photoLightbox");
    if (lb) lb.hidden = true;
  }

  /* ----------------------------------------------------------
     Aashirvaad / Wishes Wall (localStorage guestbook)
     ---------------------------------------------------------- */
  const WISHES_KEY = "ananya_devansh_wishes_v1";

  function loadSavedWishes() {
    try {
      return JSON.parse(localStorage.getItem(WISHES_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderWishesWall() {
    if (!D.wishes || !$("wishesWall")) return;
    $("wishesHeading").textContent = t(D.wishes.heading);
    $("wishesSub").textContent = t(D.wishes.subheading);
    $("wishNameInput").placeholder = t(D.wishes.namePlaceholder);
    $("wishMsgInput").placeholder = t(D.wishes.msgPlaceholder);
    $("wishSubmitBtn").textContent = t(D.wishes.submitBtn);

    const saved = loadSavedWishes();
    const samples = D.wishes.samples.map((s) => ({
      name: t(s.name),
      msg: t(s.msg),
    }));
    const all = [...saved, ...samples];

    $("wishesWall").innerHTML = all
      .map(
        (w) => `
      <article class="wish-card">
        <p class="wish-msg">“${escapeHtml(w.msg)}”</p>
        <p class="wish-author">— ${escapeHtml(w.name)}</p>
      </article>`
      )
      .join("");
  }
  function downloadICS(events, filename) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Personal Wedding Invite//EN",
      "CALSCALE:GREGORIAN",
    ];
    events.forEach((ev) => {
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${ev.id}@ananyadevansh.wedding`);
      lines.push(`SUMMARY:${ev.title.en} — Ananya & Devansh`);
      lines.push(`DTSTART:${ev.startISO}`);
      lines.push(`DTEND:${ev.endISO}`);
      lines.push(`LOCATION:${ev.venue.en}, ${ev.address}`);
      lines.push(`DESCRIPTION:Wedding celebration of Ananya & Devansh. Map: ${ev.mapUrl}`);
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");

    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* ----------------------------------------------------------
     "Reveal the Date" Slot Animation
     ---------------------------------------------------------- */
  function runDateReveal() {
    if (dateRevealed) return;
    const plaques = document.querySelectorAll(".date-plaque");
    const dayEl = $("plaqueDay");
    const monthEl = $("plaqueMonth");
    const yearEl = $("plaqueYear");

    const days = ["03", "09", "11", "21", "28", "14"];
    const months = ["NOV", "DEC", "JAN", "MAR", "APR", t(D.revealDate.month)];
    const years = ["2026", "2028", "2025", "2027"];

    plaques.forEach((p) => p.classList.add("is-spinning"));
    let ticks = 0;
    const spin = setInterval(() => {
      ticks++;
      if (ticks < 10) {
        dayEl.textContent = days[ticks % days.length];
      } else if (ticks === 10) {
        dayEl.textContent = D.revealDate.day;
        plaques[0].classList.remove("is-spinning");
        plaques[0].classList.add("is-locked");
      }

      if (ticks < 15) {
        monthEl.textContent = months[ticks % months.length];
      } else if (ticks === 15) {
        monthEl.textContent = t(D.revealDate.month);
        plaques[1].classList.remove("is-spinning");
        plaques[1].classList.add("is-locked");
      }

      if (ticks < 20) {
        yearEl.textContent = years[ticks % years.length];
      } else {
        clearInterval(spin);
        yearEl.textContent = D.revealDate.year;
        plaques[2].classList.remove("is-spinning");
        plaques[2].classList.add("is-locked");
        dateRevealed = true;
        $("revealedNote").textContent = t(D.ui.revealedNote);
        $("revealedNote").hidden = false;
        $("revealDateBtn").style.display = "none";
      }
    }, 90);
  }

  /* ----------------------------------------------------------
     Live Countdown Timer
     ---------------------------------------------------------- */
  function updateCountdown() {
    const target = new Date(D.weddingDateISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    $("cdDays").textContent = String(days).padStart(2, "0");
    $("cdHours").textContent = String(hours).padStart(2, "0");
    $("cdMins").textContent = String(mins).padStart(2, "0");
    $("cdSecs").textContent = String(secs).padStart(2, "0");
  }

  /* ----------------------------------------------------------
     Living Hero Atmosphere (Petals + Golden Motes + Video Slot)
     ---------------------------------------------------------- */
  function initHeroMotion() {
    // 1. Optional real video background (drop assets/hero-video.mp4 to activate)
    const video = $("heroVideo");
    if (video) {
      fetch("assets/hero-video.mp4", { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            video.src = "assets/hero-video.mp4";
            video.addEventListener("canplay", () => {
              video.classList.add("is-ready");
              video.play().catch(() => {});
            });
          }
        })
        .catch(() => {});
    }

    // Particles removed per user request (clean mandap scene with live havan/diya flames)
    return;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = Math.max(1, rect.width);
      height = canvas.height = Math.max(1, rect.height);
    }

    function spawn(randomY) {
      const isPetal = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : isPetal ? -12 : height + 8,
        size: isPetal ? 3.5 + Math.random() * 4.5 : 1 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * (isPetal ? 0.45 : 0.22),
        vy: isPetal ? 0.35 + Math.random() * 0.45 : -(0.18 + Math.random() * 0.28),
        alpha: isPetal ? 0.28 + Math.random() * 0.32 : 0.2 + Math.random() * 0.45,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        wobble: Math.random() * Math.PI * 2,
        isPetal,
        color: isPetal
          ? Math.random() < 0.55
            ? "232, 168, 124" // soft marigold/peach
            : "220, 148, 152" // soft rose
          : "245, 222, 168", // warm diya gold mote
      };
    }

    function initParticles() {
      resize();
      particles = Array.from({ length: 28 }, () => spawn(true));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += 0.012;
        p.x += p.vx + Math.sin(p.wobble) * (p.isPetal ? 0.28 : 0.08);
        p.y += p.vy;
        p.angle += p.spin;

        if (p.isPetal && p.y > height + 18) particles[i] = spawn(false);
        if (!p.isPetal && p.y < -12) particles[i] = spawn(false);
        if (p.x < -20) p.x = width + 18;
        if (p.x > width + 20) p.x = -18;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        if (p.isPetal) {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    initParticles();
    requestAnimationFrame(tick);
  }

  /* ----------------------------------------------------------
     Scroll Reveal Observer
     ---------------------------------------------------------- */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );
    els.forEach((el) => observer.observe(el));

    // Also reveal anything already above or near the viewport on fast jumps
    const revealPassed = () => {
      const vh = window.innerHeight || 800;
      els.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < vh + 100) {
          el.classList.add("is-visible");
        }
      });
    };
    window.addEventListener("scroll", revealPassed, { passive: true });
    revealPassed();
  }

  /* ----------------------------------------------------------
     Modal Helpers
     ---------------------------------------------------------- */
  function openModal(id) {
    $(id).hidden = false;
  }
  function closeModal(id) {
    $(id).hidden = true;
  }

  /* ----------------------------------------------------------
     Cinematic Intro Video -> Lands on Hero Image -> Reveals Details
     Drop assets/intro-video.mp4 anytime to use a real video!
     ---------------------------------------------------------- */
  let introTimer = null;
  let introProgressTimer = null;

  function finishIntro() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (introProgressTimer) {
      clearInterval(introProgressTimer);
      introProgressTimer = null;
    }

    const stage = $("introStage");
    const vid = $("introVideo");
    if (vid) {
      vid.pause();
      vid.classList.remove("is-active");
    }

    // Unlock details right as the video/reel fades out onto hero-palace.jpg
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-revealed");

    if (stage && !stage.hidden) {
      stage.classList.add("is-fading-out");
      setTimeout(() => {
        stage.hidden = true;
        stage.classList.remove("is-playing", "is-fading-out");
      }, 950);
    }
  }

  /* ----------------------------------------------------------
     Sun Down -> Sunset -> Moon Up Mandap Choreography
     ---------------------------------------------------------- */
  let mandapTimer1 = null;
  let mandapTimer2 = null;
  let mandapTimer3 = null;

  function populateStars() {
    const host = $("skyStars");
    if (!host || host.childElementCount > 0) return;
    const count = 42;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sky-star";
      const size = 1.2 + Math.random() * 2.1;
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${4 + Math.random() * 92}%`;
      s.style.top = `${4 + Math.random() * 72}%`;
      s.style.setProperty("--dur", `${2.2 + Math.random() * 2.8}s`);
      s.style.setProperty("--delay", `${Math.random() * 2.5}s`);
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }

  function clearMandapTimers() {
    if (mandapTimer1) { clearTimeout(mandapTimer1); mandapTimer1 = null; }
    if (mandapTimer2) { clearTimeout(mandapTimer2); mandapTimer2 = null; }
    if (mandapTimer3) { clearTimeout(mandapTimer3); mandapTimer3 = null; }
  }

  function prepareIntroTapScreen() {
    mandapStarted = false;
    clearMandapTimers();
    populateStars();

    const hero = $("top");
    if (hero) {
      hero.classList.remove("is-sunset", "is-night");
      hero.classList.add("is-day");
    }

    document.body.classList.remove("is-revealed");
    document.body.classList.add("is-locked");

    const tapPrompt = $("tapPromptText");
    if (tapPrompt) {
      tapPrompt.textContent =
        lang === "hi"
          ? "शुरू करने के लिए कहीं भी टैप करें"
          : "Tap anywhere to begin";
    }
  }

  let mandapStarted = false;

  function startMandapTransition() {
    const hero = $("top");
    if (!hero || mandapStarted || !hero.classList.contains("is-day")) return;
    mandapStarted = true;

    clearMandapTimers();
    populateStars();

    // Start ambient music synchronously inside the tap gesture
    if (audioEngine) audioEngine.play();

    const vid = $("mandapVideo");
    if (vid) {
      // Call vid.play() SYNCHRONOUSLY inside the user tap gesture (no async HEAD fetch!)
      hero.classList.remove("is-day");
      hero.classList.add("is-video-mode");
      vid.muted = true;
      vid.playsInline = true;
      vid.currentTime = 0;
      vid.classList.add("is-playing");
      vid.onended = () => {
        unlockScrollWithLenis();
      };
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          hero.classList.remove("is-video-mode");
          runCssTransition();
        });
      }
      // Safety fallback in case video stalls on very slow networks
      mandapTimer3 = setTimeout(() => {
        if (document.body.classList.contains("is-locked")) {
          unlockScrollWithLenis();
        }
      }, 6500);
    } else {
      runCssTransition();
    }

    function runCssTransition() {
      hero.classList.remove("is-day");
      hero.classList.add("is-sunset");
      mandapTimer1 = setTimeout(() => {
        hero.classList.add("is-night");
      }, 1150);
      mandapTimer2 = setTimeout(() => {
        unlockScrollWithLenis();
      }, 4200);
    }
  }

  function finishIntro() {
    clearMandapTimers();
    const hero = $("top");
    if (hero) {
      hero.classList.remove("is-day");
      hero.classList.add("is-sunset", "is-night");
    }
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-revealed");
  }

  /* ----------------------------------------------------------
     Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
     Follows official Lenis + GSAP ticker sync (zero jitter)
     ---------------------------------------------------------- */
  let lenisInstance = null;
  let scrollAnimationsArmed = false;

  function initLenisAndGsap() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const isDesktopPointer = window.matchMedia("(pointer: fine)").matches;

    // 1. Initialize Lenis smooth scrolling ONLY on desktop mouse/trackpad
    // Phones keep native hardware-accelerated touch scrolling for zero lag!
    if (isDesktopPointer && typeof window.Lenis !== "undefined") {
      lenisInstance = new window.Lenis({
        duration: 0.9,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      lenisInstance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        if (!document.body.classList.contains("is-locked")) {
          lenisInstance.raf(time * 1000);
        }
      });
      gsap.ticker.lagSmoothing(0);
      lenisInstance.stop();
    }

    // Parallax only on desktop (prevents heavy repaints on mobile GPUs)
    if (isDesktopPointer) {
      const damask = document.querySelector(".damask-bg");
      if (damask) {
        gsap.to(damask, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: "#ceremonies", start: "top bottom", end: "bottom top", scrub: true },
        });
      }
      const closingArt = document.querySelector(".closing-art");
      if (closingArt) {
        gsap.fromTo(
          closingArt,
          { y: -24, scale: 1.08 },
          {
            y: 24,
            scale: 1.08,
            ease: "none",
            scrollTrigger: { trigger: ".closing-section", start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }

    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  // Armed ONLY after the intro video finishes so NO animation ever plays early off-screen!
  function armScrollAnimations() {
    if (scrollAnimationsArmed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    scrollAnimationsArmed = true;

    const isMobileTouch = !window.matchMedia("(pointer: fine)").matches;

    // Armed on ALL devices for buttery 60fps ceremony card & inner cascade!
    document.querySelectorAll(".jharokha-card").forEach((card) => {
      card.classList.add("m-anim");
    });

    // ---------------------------------------------------------
    // MOBILE 60FPS PATH: Pure GPU CSS transitions + single IO
    // Zero GSAP main-thread frame drops on Android & iPhone!
    // ---------------------------------------------------------
    if (isMobileTouch || typeof window.gsap === "undefined") {
      const addAnim = (selector, cls, staggerSec) => {
        document.querySelectorAll(selector).forEach((el) => {
          if (el.closest(".hero-section")) return;
          el.classList.add(cls);
          if (staggerSec && el.parentElement) {
            const sibIdx = Array.from(el.parentElement.children).indexOf(el);
            el.style.setProperty("--m-delay", `${Math.min(sibIdx * staggerSec, 0.28).toFixed(2)}s`);
          }
        });
      };

      addAnim(".gold-rule, .lotus-divider", "m-anim--rule", 0);
      addAnim(".section-header .section-eyebrow, .section-header .gifts-sub, .section-header .section-sub-light, .section-header .story-blurb, .section-header .gifts-message", "m-anim", 0.06);
      addAnim(".royal-scroll, .date-plaque, .story-slideshow, .hosp-card, #giftEnvStage, .compliments-card", "m-anim", 0);
      addAnim(".lineage-card > *, .lineage-shloka, .lineage-intro", "m-anim", 0.05);
      addAnim(".countdown-strip .cd-item", "m-anim", 0.05);
      addAnim("#storyTimeline .timeline-item", "m-anim--slide-x", 0.08);
      addAnim(".closing-caption > *", "m-anim", 0.08);

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
      );
      document.querySelectorAll(".m-anim, .m-anim--rule, .m-anim--slide-x").forEach((el) => io.observe(el));
      return;
    }

    // ---------------------------------------------------------
    // DESKTOP PATH: Full GSAP staggered timelines + pure GPU ceremony cascade
    // ---------------------------------------------------------
    const gsap = window.gsap;
    const cardIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            cardIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".jharokha-card").forEach((c) => cardIo.observe(c));

    // Fires ONLY when element is genuinely visible inside the screen (-10% bottom margin)
    function onEnterScreen(el, callback) {
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              io.unobserve(el);
              callback(el);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    }

    // Decorative Gold Rules & Lotus Dividers — expand from center as they enter screen
    document.querySelectorAll(".gold-rule, .lotus-divider").forEach((rule) => {
      if (rule.closest(".hero-section")) return;
      gsap.set(rule, { scaleX: 0, opacity: 0, transformOrigin: "center center" });
      onEnterScreen(rule, (el) => {
        gsap.to(el, { scaleX: 1, opacity: 1, duration: 0.85, ease: "power3.out", clearProps: "transform" });
      });
    });

    // Section Headers & Subtitles (including Gifts header!)
    document.querySelectorAll(".section-header").forEach((hdr) => {
      const items = hdr.querySelectorAll(".section-eyebrow, .gifts-sub, .section-sub-light, .story-blurb, .gifts-message");
      gsap.set(items, { y: 18, opacity: 0 });
      onEnterScreen(hdr, () => {
        gsap.to(items, { y: 0, opacity: 1, duration: 0.78, stagger: 0.1, ease: "power3.out", clearProps: "transform" });
      });
    });

    // Family Lineage Arch Card
    const scrollCard = document.querySelector(".royal-scroll");
    if (scrollCard) {
      const innerItems = scrollCard.querySelectorAll(".lineage-card > *, .lineage-shloka, .lineage-intro");
      gsap.set(scrollCard, { y: 28, opacity: 0 });
      gsap.set(innerItems, { y: 16, opacity: 0 });
      onEnterScreen(scrollCard, (el) => {
        gsap.to(el, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", clearProps: "transform" });
        gsap.to(innerItems, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, delay: 0.15, ease: "power2.out", clearProps: "transform" });
      });
    }

    // Save the Date Plaques + Elephants + Countdown
    const saveDate = document.querySelector("#save-date");
    if (saveDate) {
      const plaques = saveDate.querySelectorAll(".date-plaque");
      const elephants = saveDate.querySelectorAll(".royal-elephant-slot");
      const cdItems = saveDate.querySelectorAll(".countdown-strip .cd-item, .countdown-strip .cd-sep");
      gsap.set(plaques, { y: 24, opacity: 0, scale: 0.94 });
      gsap.set(elephants, { y: 18, opacity: 0 });
      gsap.set(cdItems, { y: 14, opacity: 0 });
      onEnterScreen(saveDate, () => {
        gsap.to(plaques, { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.09, ease: "power3.out", clearProps: "transform" });
        gsap.to(elephants, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "y" });
        gsap.to(cdItems, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.25, ease: "power2.out", clearProps: "transform" });
      });
    }

    // Our Story Slideshow
    const storyBox = document.querySelector("#storyGallery");
    if (storyBox) {
      gsap.set(storyBox, { scale: 0.95, y: 26, opacity: 0 });
      onEnterScreen(storyBox, (el) => {
        gsap.to(el, { scale: 1, y: 0, opacity: 1, duration: 0.88, ease: "power3.out", clearProps: "transform" });
      });
    }

    // Our Story Milestone Timeline
    const timeline = document.querySelector("#storyTimeline");
    if (timeline) {
      const items = timeline.querySelectorAll(".timeline-item");
      gsap.set(items, { x: -16, opacity: 0 });
      onEnterScreen(timeline, () => {
        gsap.to(items, { x: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: "power2.out", clearProps: "transform,opacity" });
      });
    }

    // Aashirvaad / Wishes Wall
    const wishesForm = document.querySelector("#wishesForm");
    if (wishesForm) {
      gsap.set(wishesForm, { y: 22, opacity: 0 });
      onEnterScreen(wishesForm, (el) => {
        gsap.to(el, { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity" });
      });
    }

    // Ceremony cards handled by silky pure-GPU .jharokha-card.m-anim cascade above!

    // Hospitality Cards (Travel & Stay)
    document.querySelectorAll(".hosp-card").forEach((hc, idx) => {
      const texts = hc.querySelectorAll("h3, p");
      gsap.set(hc, { y: 28, opacity: 0 });
      gsap.set(texts, { y: 12, opacity: 0 });
      onEnterScreen(hc, (el) => {
        gsap.to(el, { y: 0, opacity: 1, duration: 0.75, delay: idx * 0.08, ease: "power3.out", clearProps: "transform,opacity" });
        gsap.to(texts, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, delay: 0.16 + idx * 0.08, ease: "power2.out", clearProps: "transform,opacity" });
      });
    });

    // Gifts Wax-Seal Envelope entrance
    const envStage = document.querySelector("#giftEnvStage");
    if (envStage) {
      gsap.set(envStage, { y: 28, opacity: 0, scale: 0.95 });
      onEnterScreen(envStage, (el) => {
        gsap.to(el, { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out", clearProps: "transform" });
      });
    }

    // Compliments Card + Note + Buttons
    const comp = document.querySelector(".compliments-card");
    if (comp) {
      const lines = comp.querySelectorAll(".section-eyebrow, .compliments-list li, .note-label, .note-text, .note-sign, .quick-actions-row button");
      gsap.set(comp, { y: 28, opacity: 0 });
      gsap.set(lines, { y: 14, opacity: 0 });
      onEnterScreen(comp, (el) => {
        gsap.to(el, { y: 0, opacity: 1, duration: 0.82, ease: "power3.out", clearProps: "transform" });
        gsap.to(lines, { y: 0, opacity: 1, duration: 0.58, stagger: 0.07, delay: 0.15, ease: "power2.out", clearProps: "transform" });
      });
    }

    // Closing Skyline Farewell Caption
    const closingCap = document.querySelector(".closing-caption");
    if (closingCap) {
      gsap.set(closingCap.children, { y: 16, opacity: 0 });
      onEnterScreen(closingCap, (el) => {
        gsap.to(el.children, { y: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: "power2.out", clearProps: "transform" });
      });
    }
  }

  function unlockScrollWithLenis() {
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-revealed");

    // Staggered editorial reveal for Hero text elements right after video ends
    if (typeof window.gsap !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const heroTl = window.gsap.timeline();
      heroTl
        .fromTo(
          ".hero-invocation, .hero-names span, .hero-subtitle, .hero-city",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: "power3.out" }
        )
        .fromTo(
          ".hero-content .gold-rule",
          { scaleX: 0, opacity: 0, transformOrigin: "center center" },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: "power3.out" },
          "-=0.48"
        );
    }

    if (lenisInstance) {
      lenisInstance.start();
    }
    // Arm all scroll animations NOW that the user can actually scroll!
    armScrollAnimations();
    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 220);
    }
  }

  /* ----------------------------------------------------------
     Wire Up All Events
     ---------------------------------------------------------- */
  function jumpToTopInstant() {
    if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true });
    document.documentElement.style.scrollBehavior = "auto";
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = "";
    });
  }

  function init() {
    // Always snap instantaneously to the top (Slide 1 / daytime mandap) with zero scroll-up animation
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    jumpToTopInstant();
    window.addEventListener("pageshow", jumpToTopInstant);
    window.addEventListener("beforeunload", () => {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
    });

    audioEngine = createAmbientMusic();
    renderContent();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    initScrollReveal();
    initHeroMotion();
    initLenisAndGsap();

    // Wait for tap on the clean daytime wedding mandap screen
    prepareIntroTapScreen();

    const tapOverlay = $("heroTapPrompt");
    if (tapOverlay) {
      tapOverlay.addEventListener("click", startMandapTransition);
      tapOverlay.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          startMandapTransition();
        }
      });
    }

    // Monogram pill removed (guard safely)
    if ($("replayGateBtn")) {
      $("replayGateBtn").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(prepareIntroTapScreen, 250);
      });
    }

    // Audio toggle
    $("audioToggleBtn").addEventListener("click", () => audioEngine.toggle());

    // Language switchers
    $("langToggleBtn").addEventListener("click", () => {
      lang = lang === "en" ? "hi" : "en";
      renderContent();
    });

    document.querySelectorAll(".lang-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        lang = chip.dataset.setLang;
        renderContent();
      });
    });

    // Interactive Wax-Seal Blessing Envelope (Rock-solid single-tap toggle on envelope, seal & hint!)
    const env = $("shagunEnvelope");
    const envStage = $("giftEnvStage");
    const tapHint = $("giftTapHint");
    if (env) {
      let lastEnvToggle = 0;
      const toggleEnv = (e) => {
        if (e) e.stopPropagation();
        const now = Date.now();
        if (now - lastEnvToggle < 420) return;
        lastEnvToggle = now;
        const isOpen = env.classList.toggle("is-open");
        env.setAttribute("aria-expanded", String(isOpen));
        if (envStage) envStage.classList.toggle("is-open", isOpen);
        if (tapHint) tapHint.classList.toggle("is-hidden", isOpen);
      };
      env.addEventListener("click", toggleEnv);
      if (tapHint) tapHint.addEventListener("click", toggleEnv);
      env.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleEnv();
        }
      });
    }

    // Fullscreen Lightbox controls
    if ($("lightboxClose")) $("lightboxClose").addEventListener("click", closeLightbox);
    if ($("lightboxPrev")) $("lightboxPrev").addEventListener("click", () => openLightbox(lightboxIdx - 1));
    if ($("lightboxNext")) $("lightboxNext").addEventListener("click", () => openLightbox(lightboxIdx + 1));
    if ($("photoLightbox")) {
      $("photoLightbox").addEventListener("click", (e) => {
        if (e.target.id === "photoLightbox") closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      const lb = $("photoLightbox");
      if (!lb || lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
      if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
    });

    // Aashirvaad / Wishes Wall form submit
    if ($("wishesForm")) {
      $("wishesForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("wishNameInput").value.trim();
        const msg = $("wishMsgInput").value.trim();
        if (!name || !msg) return;
        const saved = loadSavedWishes();
        saved.unshift({ name, msg });
        try {
          localStorage.setItem(WISHES_KEY, JSON.stringify(saved.slice(0, 30)));
        } catch {}
        $("wishNameInput").value = "";
        $("wishMsgInput").value = "";
        renderWishesWall();
      });
    }

    // Reveal date
    $("revealDateBtn").addEventListener("click", runDateReveal);

    // Modals (guarded safely since quick-actions row was removed)
    if ($("openLocationsBtn")) $("openLocationsBtn").addEventListener("click", () => openModal("locationsModal"));
    if ($("openCalendarBtn")) $("openCalendarBtn").addEventListener("click", () => openModal("calendarModal"));
    if ($("openRsvpBtn")) $("openRsvpBtn").addEventListener("click", () => openModal("rsvpModal"));
    $("downloadAllIcsBtn").addEventListener("click", () =>
      downloadICS(D.events, "ananya-devansh-wedding-all-events.ics")
    );

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });

    // RSVP Form removed (guard safely)
    if ($("rsvpForm")) $("rsvpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("rsvpName").value.trim();
      const attend = $("rsvpAttend").value;
      const guests = $("rsvpGuests").value;
      const msg = $("rsvpMessage").value.trim();

      const text = [
        `Namaste! Wedding RSVP for Ananya & Devansh:`,
        `• Name: ${name}`,
        `• Status: ${attend}`,
        `• Guests: ${guests}`,
        msg ? `• Blessing: ${msg}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${D.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener");

      const fb = $("rsvpFeedback");
      fb.textContent =
        lang === "hi"
          ? "धन्यवाद! WhatsApp संदेश तैयार है।"
          : "Thank you! Your WhatsApp RSVP message is ready to send.";
      fb.hidden = false;
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
