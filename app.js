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

    let sfxCtx = null;
    function ensureSfxCtx() {
      if (ctx) return ctx;
      if (!sfxCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) sfxCtx = new AudioCtx();
      }
      if (sfxCtx && sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
      return sfxCtx;
    }

    // Reusable noise buffer for realistic fireworks SFX (launch whoosh, boom & crackle)
    let noiseBuffer = null;
    function getNoiseBuffer(ac) {
      if (noiseBuffer && noiseBuffer.sampleRate === ac.sampleRate) return noiseBuffer;
      const len = Math.floor(ac.sampleRate * 1.4);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseBuffer = buf;
      return buf;
    }

    function playFwSfx(type) {
      if (!isPlaying) return;
      const ac = ensureSfxCtx();
      if (!ac) return;
      if (ac.state === "suspended") ac.resume().catch(() => {});
      const now = ac.currentTime;

      if (type === "launch") {
        const src = ac.createBufferSource();
        src.buffer = getNoiseBuffer(ac);
        const bp = ac.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(340, now);
        bp.frequency.exponentialRampToValueAtTime(1450, now + 0.55);
        bp.Q.value = 2.4;
        const g = ac.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.22, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        src.connect(bp);
        bp.connect(g);
        g.connect(ac.destination);
        src.start(now);
        src.stop(now + 0.6);
      } else if (type === "burst") {
        // Warm punchy sky boom
        const osc = ac.createOscillator();
        const og = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.38);
        og.gain.setValueAtTime(0.001, now);
        og.gain.exponentialRampToValueAtTime(0.45, now + 0.015);
        og.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
        osc.connect(og);
        og.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.48);

        // Full air-burst noise tail
        const src = ac.createBufferSource();
        src.buffer = getNoiseBuffer(ac);
        const lp = ac.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(1850, now);
        lp.frequency.exponentialRampToValueAtTime(280, now + 0.78);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.36, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
        src.connect(lp);
        lp.connect(g);
        g.connect(ac.destination);
        src.start(now);
        src.stop(now + 0.88);
      } else if (type === "crackle") {
        // Crisp distant sparkle pops
        for (let k = 0; k < 4; k++) {
          const t0 = now + k * 0.08 + Math.random() * 0.07;
          const src = ac.createBufferSource();
          src.buffer = getNoiseBuffer(ac);
          const hp = ac.createBiquadFilter();
          hp.type = "bandpass";
          hp.frequency.value = 2400 + Math.random() * 1800;
          hp.Q.value = 1.6;
          const g = ac.createGain();
          g.gain.setValueAtTime(0.001, t0);
          g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.008);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);
          src.connect(hp);
          hp.connect(g);
          g.connect(ac.destination);
          src.start(t0);
          src.stop(t0 + 0.085);
        }
      }
    }

    return {
      playSfx(type) {
        playFwSfx(type);
      },
      play() {
        // Always unlock Web Audio SFX context synchronously inside the user tap gesture!
        ensureSfxCtx();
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
    if ($("langToggleText")) $("langToggleText").textContent = lang === "en" ? "हिं" : "EN";

    // Hero
    $("heroInvocation").textContent = D.opening.invocation;
    $("heroBride").textContent = t(D.couple.brideFirst);
    $("heroGroom").textContent = t(D.couple.groomFirst);
    $("heroDateRange").textContent = t(D.couple.dateRange);
    $("heroCity").textContent = t(D.couple.city);
    if ($("scrollHintText")) $("scrollHintText").textContent = t(D.ui.scrollHint);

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
    const iconPin = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s6.5-5.6 6.5-10.2A6.5 6.5 0 1 0 5.5 10.8C5.5 15.4 12 21 12 21Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10.5" r="2.2" stroke="currentColor" stroke-width="1.4"/></svg>`;
    const iconCal = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.2" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 9.8h17M8 3.2v3.4M16 3.2v3.4M12 13v4.4M9.8 15.2h4.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    const iconClock = `<svg class="meta-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const iconCalSm = `<svg class="meta-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M4 10h16M8.5 3.5v3M15.5 3.5v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    const iconVenueSm = `<svg class="meta-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20.5s5.8-5 5.8-9.2a5.8 5.8 0 1 0-11.6 0c0 4.2 5.8 9.2 5.8 9.2Z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="11" r="1.9" stroke="currentColor" stroke-width="1.4"/></svg>`;

    $("eventsList").innerHTML = D.events
      .map((ev) => {
        const swatches = ev.dressCode.swatches
          .map((hex) => `<i style="background:${hex}" title="${t(ev.dressCode.label)}"></i>`)
          .join("");
        return `
        <article class="jharokha-card">
          <div class="ceremony-slot" data-ceremony-id="${ev.id}">
            <div class="ceremony-png-wrap"><img class="ceremony-png-img" src="assets/ceremony-${ev.id}.jpg" alt="${ev.id} illustration" loading="lazy" decoding="async" /></div>
          </div>
          <h3 class="jharokha-title">${t(ev.title)}</h3>
          <p class="jharokha-date jharokha-meta-line">${iconCalSm}<span>${t(ev.date)}</span></p>
          <p class="jharokha-time jharokha-meta-line">${iconClock}<span>${t(ev.time)}</span></p>
          <div class="jharokha-divider"></div>
          <a class="jharokha-venue jharokha-meta-line jharokha-venue-link" href="${ev.mapUrl}" target="_blank" rel="noopener" aria-label="${t(ev.venue)} — ${t(D.ui.viewMap)}" title="${t(D.ui.viewMap)}">${iconVenueSm}<span>${t(ev.venue)}</span></a>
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

    const total = photos.length;
    storySlideIndex = ((storySlideIndex % total) + total) % total;

    // Cloned belt: 2 leading clones + real items + 2 trailing clones
    // So both left & right peeks are always filled and no card ever crosses behind another.
    const padCount = Math.min(2, total);
    const beltEntries = [];
    for (let k = total - padCount; k < total; k++) {
      beltEntries.push({ p: photos[k], realIdx: k, isClone: true });
    }
    for (let k = 0; k < total; k++) {
      beltEntries.push({ p: photos[k], realIdx: k, isClone: false });
    }
    for (let k = 0; k < padCount; k++) {
      beltEntries.push({ p: photos[k], realIdx: k, isClone: true });
    }

    const cardsHtml = beltEntries
      .map(
        (entry, vIdx) => `
      <figure class="story-carousel-item" data-vidx="${vIdx}" data-ridx="${entry.realIdx}">
        <div class="story-carousel-img-box">
          <img src="${entry.p.src}" alt="${t(entry.p.caption)}" loading="eager" decoding="async" draggable="false" />
        </div>
        <div class="story-carousel-divider" aria-hidden="true"><span></span><em>✦</em><span></span></div>
        <figcaption class="story-carousel-meta">
          <span class="story-tag">${t(entry.p.tag)}</span>
          <span class="story-caption-text">${t(entry.p.caption)}</span>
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
        <div class="story-carousel-viewport" id="storyViewport">
          <div class="story-carousel-belt" id="storyTrack">
            ${cardsHtml}
          </div>
        </div>
        <button type="button" class="story-carousel-nav story-carousel-nav--next" id="storyNextBtn" aria-label="Next photo">›</button>
        <div class="story-dots">${dotsHtml}</div>
      </div>`;

    const viewport = $("storyViewport");
    const belt = $("storyTrack");
    const items = Array.from(belt.querySelectorAll(".story-carousel-item"));
    const dots = Array.from(container.querySelectorAll(".story-dot"));

    let virtualIdx = padCount + storySlideIndex;
    let isSnapping = false;

    const getStep = () => {
      if (!items[0]) return 280;
      const style = window.getComputedStyle(belt);
      const gap = parseFloat(style.columnGap || style.gap) || 14;
      return items[0].offsetWidth + gap;
    };

    const updateClasses = (vIdx) => {
      items.forEach((it, i) => {
        it.classList.toggle("is-active", i === vIdx);
      });
      const realIdx = ((vIdx - padCount) % total + total) % total;
      storySlideIndex = realIdx;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === realIdx));
    };

    const renderBelt = (vIdx, animate = true, dragPx = 0) => {
      const cardW = items[0] ? items[0].offsetWidth : 280;
      const style = window.getComputedStyle(belt);
      const gap = parseFloat(style.columnGap || style.gap) || 14;
      const step = cardW + gap;
      const centerOffset = (viewport.clientWidth - cardW) / 2;
      const tx = centerOffset - vIdx * step + dragPx;
      belt.style.transition = animate
        ? "transform 0.44s cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      items.forEach((it) => {
        it.style.transition = animate
          ? "transform 0.44s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.44s ease"
          : "none";
      });
      belt.style.transform = `translate3d(${tx}px, 0, 0)`;
      updateClasses(vIdx);
    };

    const goToVirtual = (vIdx) => {
      if (isSnapping) return;
      virtualIdx = vIdx;
      renderBelt(virtualIdx, true, 0);
    };

    const goToReal = (realIdx) => {
      const targetReal = ((realIdx % total) + total) % total;
      goToVirtual(padCount + targetReal);
    };

    // Invisible instant teleport after sliding onto a clone
    belt.addEventListener("transitionend", (e) => {
      if (e.target !== belt) return;
      if (virtualIdx >= padCount + total) {
        isSnapping = true;
        virtualIdx -= total;
        renderBelt(virtualIdx, false, 0);
        // Force reflow before re-enabling transitions
        void belt.offsetWidth;
        isSnapping = false;
      } else if (virtualIdx < padCount) {
        isSnapping = true;
        virtualIdx += total;
        renderBelt(virtualIdx, false, 0);
        void belt.offsetWidth;
        isSnapping = false;
      }
    });

    // Initial position (no transition) & keep centered on resize
    renderBelt(virtualIdx, false, 0);
    requestAnimationFrame(() => renderBelt(virtualIdx, false, 0));
    window.addEventListener("resize", () => renderBelt(virtualIdx, false, 0), { passive: true });

    // Smooth 1:1 finger swipe support
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let isSwiping = false;
    let lockChecked = false;
    let suppressClick = false;

    viewport.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || isSnapping) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        deltaX = 0;
        isSwiping = false;
        lockChecked = false;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || isSnapping) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!lockChecked) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          lockChecked = true;
          isSwiping = Math.abs(dx) > Math.abs(dy);
        }
        if (!isSwiping) return;
        deltaX = dx;
        renderBelt(virtualIdx, false, deltaX);
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      () => {
        if (isSwiping) {
          suppressClick = true;
          setTimeout(() => { suppressClick = false; }, 240);
          const threshold = Math.min(54, getStep() * 0.18);
          if (deltaX <= -threshold) goToVirtual(virtualIdx + 1);
          else if (deltaX >= threshold) goToVirtual(virtualIdx - 1);
          else renderBelt(virtualIdx, true, 0);
        }
        isSwiping = false;
        lockChecked = false;
        deltaX = 0;
      },
      { passive: true }
    );

    $("storyPrevBtn").addEventListener("click", () => goToVirtual(virtualIdx - 1));
    $("storyNextBtn").addEventListener("click", () => goToVirtual(virtualIdx + 1));
    dots.forEach((dot) => {
      dot.addEventListener("click", () => goToReal(Number(dot.dataset.dotIdx)));
    });

    // Tap active photo -> fullscreen lightbox; tap side peek -> slide smoothly to center
    items.forEach((it, vIdx) => {
      it.addEventListener("click", () => {
        if (suppressClick) return;
        if (vIdx === virtualIdx) openLightbox(Number(it.dataset.ridx));
        else goToVirtual(vIdx);
      });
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
      hero.classList.remove("is-sunset", "is-night", "is-fireworks-on");
      hero.classList.add("is-day");
    }
    if (fireworksController) fireworksController.stop();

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
      // Trigger fireworks right when the fire ignites in the video (~1.1s mark)!
      let fwStartedForVideo = false;
      const triggerFireworks = () => {
        if (fwStartedForVideo) return;
        fwStartedForVideo = true;
        hero.classList.add("is-fireworks-on");
        const fw = initNightFireworks();
        if (fw) fw.start();
      };
      vid.ontimeupdate = () => {
        if (vid.currentTime >= 1.1) triggerFireworks();
      };
      vid.onended = () => {
        triggerFireworks();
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
        hero.classList.add("is-night", "is-fireworks-on");
        const fw = initNightFireworks();
        if (fw) fw.start();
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

  /* ----------------------------------------------------------
     Cinema-Grade Royal Wedding Fireworks (60fps Canvas)
     Pre-baked glow sprites + 3 authentic shell types:
       1. Kamuro / Golden Weeping Willow (with end-of-life glitter strobe)
       2. Double-Ring Royal Chrysanthemum (gold outer + rose/amber inner)
       3. Shimmering Brocade Crown (thick slow-falling luminous gold)
     Auto-pauses offscreen for zero mobile battery drain!
     ---------------------------------------------------------- */
  let fireworksController = null;

  function initNightFireworks() {
    if (fireworksController) return fireworksController;
    const canvas = $("heroFireworks");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let rafId = null;
    let launchTimers = [];
    let active = false;
    let inView = true;
    const MAX_SPARKS = 180;
    const sparks = [];
    const glitters = [];
    const rockets = [];
    const flashes = [];
    let lastTs = 0;

    // Warm heritage palettes tuned for dusk/twilight sky over Udaipur
    const THEMES = [
      { name: "gold",      core: "255, 252, 232", mid: "255, 206, 98",  glow: "238, 148, 42"  },
      { name: "champagne", core: "255, 248, 226", mid: "248, 214, 152", glow: "222, 168, 96"  },
      { name: "rose",      core: "255, 240, 234", mid: "246, 166, 144", glow: "212, 98, 92"   },
      { name: "amber",     core: "255, 246, 212", mid: "255, 176, 72",  glow: "220, 102, 28"  },
    ];

    // Pre-bake soft radial glow sprites once -> gorgeous bloom + blazing 60fps mobile speed!
    function makeGlowSprite(coreRgb, glowRgb) {
      const size = 64;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      const g = octx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0.0, `rgba(${coreRgb}, 1)`);
      g.addColorStop(0.18, `rgba(${coreRgb}, 0.85)`);
      g.addColorStop(0.42, `rgba(${glowRgb}, 0.36)`);
      g.addColorStop(1.0, `rgba(${glowRgb}, 0)`);
      octx.fillStyle = g;
      octx.fillRect(0, 0, size, size);
      return off;
    }
    const sprites = THEMES.map((th) => makeGlowSprite(th.core, th.glow));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function pushSpark(s) {
      if (sparks.length >= MAX_SPARKS) return;
      sparks.push(s);
    }

    function launchShell(targetXFrac, targetYFrac, themeIdx, shellType) {
      if (!active || !inView || document.hidden) return;
      const tx = w * (targetXFrac !== undefined ? targetXFrac : 0.14 + Math.random() * 0.72);
      const ty = h * (targetYFrac !== undefined ? targetYFrac : 0.15 + Math.random() * 0.30);
      const sx = tx + (Math.random() - 0.5) * 34;
      const sy = h * 0.96;
      const dx = tx - sx;
      const dy = ty - sy;
      const dist = Math.hypot(dx, dy);
      const speed = 6.2 + Math.random() * 1.1;
      const tIdx = themeIdx !== undefined ? themeIdx : Math.floor(Math.random() * THEMES.length);
      if (audioEngine && audioEngine.playSfx) audioEngine.playSfx("launch");
      rockets.push({
        x: sx,
        y: sy,
        vx: (dx / dist) * speed,
        vy: (dy / dist) * speed,
        targetY: ty,
        themeIdx: tIdx,
        shellType: shellType || ["willow", "chrysanthemum", "brocade"][Math.floor(Math.random() * 3)],
        trail: [{ x: sx, y: sy }],
      });
    }

    function burstShell(x, y, themeIdx, shellType) {
      const th = THEMES[themeIdx];
      if (audioEngine && audioEngine.playSfx) {
        audioEngine.playSfx("burst");
        if (shellType !== "chrysanthemum") {
          setTimeout(() => audioEngine.playSfx("crackle"), 340);
        }
      }
      // Wide soft sky flash illuminating nearby dusk clouds
      flashes.push({
        x, y,
        r: 14,
        maxR: shellType === "brocade" ? 135 : 108,
        alpha: 0.34,
        color: th.mid,
      });

      if (shellType === "willow") {
        // Kamuro / Golden Weeping Willow — graceful drooping streams + glitter tips
        const count = 46;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const spd = 1.6 + Math.random() * 2.5;
          pushSpark({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 0.35,
            trail: [{ x, y }],
            maxTrail: 11,
            alpha: 1,
            decay: 0.0085 + Math.random() * 0.0045,
            drag: 0.952,
            gravity: 0.056,
            width: 1.5,
            glowSize: 13,
            themeIdx,
            crackle: Math.random() < 0.65,
            strobe: true,
          });
        }
      } else if (shellType === "chrysanthemum") {
        // Double-Ring Royal Peony — crisp outer ring + warm inner core ring
        const outer = 40;
        for (let i = 0; i < outer; i++) {
          const a = (Math.PI * 2 * i) / outer + (Math.random() - 0.5) * 0.08;
          const spd = 3.1 + Math.random() * 0.55;
          pushSpark({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            trail: [{ x, y }],
            maxTrail: 8,
            alpha: 1,
            decay: 0.0135 + Math.random() * 0.005,
            drag: 0.956,
            gravity: 0.036,
            width: 1.75,
            glowSize: 15,
            themeIdx,
            crackle: false,
            strobe: Math.random() < 0.35,
          });
        }
        const innerIdx = (themeIdx + 2) % THEMES.length;
        const inner = 22;
        for (let i = 0; i < inner; i++) {
          const a = (Math.PI * 2 * i) / inner + (Math.random() - 0.5) * 0.12;
          const spd = 1.45 + Math.random() * 0.45;
          pushSpark({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            trail: [{ x, y }],
            maxTrail: 6,
            alpha: 1,
            decay: 0.016 + Math.random() * 0.005,
            drag: 0.958,
            gravity: 0.03,
            width: 1.4,
            glowSize: 12,
            themeIdx: innerIdx,
            crackle: false,
            strobe: true,
          });
        }
      } else {
        // Shimmering Brocade Crown — lush golden dome that hangs & rains sparkles
        const count = 52;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const ring = i % 2 === 0 ? 1 : 0.62;
          const spd = (2.6 + Math.random() * 1.1) * ring;
          pushSpark({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 0.2,
            trail: [{ x, y }],
            maxTrail: 10,
            alpha: 1,
            decay: 0.0095 + Math.random() * 0.0045,
            drag: 0.948,
            gravity: 0.044,
            width: 1.9,
            glowSize: 17,
            themeIdx,
            crackle: Math.random() < 0.5,
            strobe: true,
          });
        }
      }
    }

    function loop(ts) {
      if (!active || !inView) {
        rafId = null;
        lastTs = 0;
        return;
      }
      // Smooth delta-time clamping so motion NEVER stutters on frame drops
      const rawDt = lastTs ? (ts - lastTs) / 16.667 : 1;
      lastTs = ts;
      const dt = Math.min(2.2, Math.max(0.5, rawDt));

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // 1. Soft atmospheric sky flash behind bursts
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.r += (f.maxR - f.r) * (0.14 * dt);
        f.alpha *= Math.pow(0.89, dt);
        if (f.alpha < 0.015) {
          flashes.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${f.color}, ${(f.alpha * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Rising shells with curved ember tail (zero per-frame gradient allocations!)
      ctx.lineCap = "round";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const th = THEMES[r.themeIdx];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.065 * dt;

        if (Math.random() < 0.45 && glitters.length < 60) {
          glitters.push({
            x: r.x + (Math.random() - 0.5) * 2.5,
            y: r.y + 3,
            vx: (Math.random() - 0.5) * 0.35,
            vy: 0.4 + Math.random() * 0.4,
            alpha: 0.72,
            decay: 0.045,
            size: 1.1,
            color: th.mid,
          });
        }

        if (r.trail.length > 1) {
          const p0 = r.trail[0];
          ctx.strokeStyle = `rgba(${th.mid}, 0.58)`;
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          for (let j = 1; j < r.trail.length; j++) ctx.lineTo(r.trail[j].x, r.trail[j].y);
          ctx.lineTo(r.x, r.y);
          ctx.stroke();
        }

        ctx.globalAlpha = 0.95;
        ctx.drawImage(sprites[r.themeIdx], r.x - 8, r.y - 8, 16, 16);
        ctx.globalAlpha = 1;

        if (r.y <= r.targetY || r.vy >= -0.7) {
          burstShell(r.x, r.y, r.themeIdx, r.shellType);
          rockets.splice(i, 1);
        }
      }

      // 3. Streaking luminous sparks (fast 2-pass solid stroke -> zero GC stutter!)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const th = THEMES[s.themeIdx];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > s.maxTrail) s.trail.shift();

        const dragPow = Math.pow(s.drag, dt);
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= dragPow;
        s.vy = s.vy * dragPow + s.gravity * dt;
        s.alpha -= s.decay * dt;

        if (s.alpha <= 0.02) {
          if (s.crackle && glitters.length < 72) {
            glitters.push({
              x: s.x + (Math.random() - 0.5) * 4,
              y: s.y + (Math.random() - 0.5) * 4,
              vx: (Math.random() - 0.5) * 0.6,
              vy: 0.2 + Math.random() * 0.5,
              alpha: 0.85,
              decay: 0.045,
              size: 1.35,
              color: th.core,
            });
          }
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.strobe && s.alpha < 0.55 && Math.random() < 0.28 ? 0.45 : 1;
        const a = Math.max(0, s.alpha * flicker);
        const len = s.trail.length;

        if (len > 1) {
          const midIdx = len >> 1;
          // Outer soft tail
          ctx.strokeStyle = `rgba(${th.glow}, ${(a * 0.42).toFixed(3)})`;
          ctx.lineWidth = s.width * (0.45 + 0.55 * s.alpha);
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let j = 1; j <= midIdx; j++) ctx.lineTo(s.trail[j].x, s.trail[j].y);
          ctx.stroke();

          // Inner bright hot tail
          ctx.strokeStyle = `rgba(${th.mid}, ${(a * 0.78).toFixed(3)})`;
          ctx.lineWidth = s.width * (0.35 + 0.45 * s.alpha);
          ctx.beginPath();
          ctx.moveTo(s.trail[midIdx].x, s.trail[midIdx].y);
          for (let j = midIdx + 1; j < len; j++) ctx.lineTo(s.trail[j].x, s.trail[j].y);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }

        const gs = s.glowSize * (0.45 + 0.55 * s.alpha);
        ctx.globalAlpha = a;
        ctx.drawImage(sprites[s.themeIdx], s.x - gs / 2, s.y - gs / 2, gs, gs);
        ctx.globalAlpha = 1;
      }

      // 4. Fine trailing shimmer/glitter dust
      for (let i = glitters.length - 1; i >= 0; i--) {
        const g = glitters[i];
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.alpha -= g.decay * dt;
        if (g.alpha <= 0.02) {
          glitters.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${g.color}, ${g.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(loop);
    }

    function queue(delayMs, fn) {
      const id = setTimeout(fn, delayMs);
      launchTimers.push(id);
    }

    function scheduleNextSalvo() {
      if (!active) return;
      queue(2600 + Math.random() * 1400, () => {
        if (!active) return;
        const left = Math.random() < 0.5;
        launchShell(left ? 0.16 + Math.random() * 0.18 : 0.66 + Math.random() * 0.18);
        if (Math.random() < 0.45) {
          queue(520, () => launchShell(left ? 0.68 + Math.random() * 0.16 : 0.16 + Math.random() * 0.16));
        }
        scheduleNextSalvo();
      });
    }

    const hero = $("top");
    if (hero && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
          if (active && inView && !rafId) loop();
        },
        { threshold: 0.05 }
      );
      io.observe(hero);
    }

    window.addEventListener("resize", resize);
    resize();

    fireworksController = {
      start() {
        if (active) return;
        active = true;
        resize();
        // Choreographed royal opening salute right when the fire ignites!
        launchShell(0.22, 0.28, 0, "willow");
        queue(420, () => launchShell(0.78, 0.26, 2, "chrysanthemum"));
        queue(1150, () => launchShell(0.50, 0.18, 1, "brocade"));
        scheduleNextSalvo();
        if (!rafId) loop();
      },
      stop() {
        active = false;
        launchTimers.forEach(clearTimeout);
        launchTimers = [];
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        sparks.length = 0;
        glitters.length = 0;
        rockets.length = 0;
        flashes.length = 0;
        ctx.clearRect(0, 0, w, h);
      },
    };
    return fireworksController;
  }

  function unlockScrollWithLenis() {
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-revealed");

    // Start delicate golden night-sky fireworks right as night lands!
    const fw = initNightFireworks();
    if (fw) fw.start();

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
     Lightweight GPU Parallax Scroll (Hero + Damask + Closing)
     Works smoothly at 60fps on both phones and desktops!
     ---------------------------------------------------------- */
  function initScrollParallax() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const isDesktop = window.matchMedia("(pointer: fine)").matches;
    const hero = $("top");
    const mandapBox = hero ? hero.querySelector(".mandap-media-box") : null;
    const heroText = hero ? hero.querySelector(".hero-content") : null;
    const ceremonies = $("ceremonies");
    const damask = ceremonies ? ceremonies.querySelector(".damask-bg") : null;
    const closing = document.querySelector(".closing-section");
    const closingArt = closing ? closing.querySelector(".closing-art") : null;

    let ticking = false;

    function update() {
      ticking = false;
      const vh = window.innerHeight || 800;

      // 1. Hero Mandap depth parallax (all devices)
      if (hero && mandapBox && !document.body.classList.contains("is-locked")) {
        const rect = hero.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
          const artShift = (progress * 52).toFixed(1);
          mandapBox.style.transform = `translate3d(0, ${artShift}px, 0) scale(1.08)`;
          if (heroText) {
            const textShift = (progress * -28).toFixed(1);
            const textAlpha = Math.max(0, 1 - progress * 1.45).toFixed(2);
            heroText.style.transform = `translate3d(0, ${textShift}px, 0)`;
            heroText.style.opacity = textAlpha;
          }
        }
      }

      // 2. Mobile-safe damask & closing archway parallax (desktop uses GSAP scrub)
      if (!isDesktop) {
        if (ceremonies && damask) {
          const r = ceremonies.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) {
            const p = (vh - r.top) / (vh + r.height);
            const shift = ((p - 0.5) * 44).toFixed(1);
            damask.style.transform = `translate3d(0, ${shift}px, 0)`;
          }
        }
        if (closing && closingArt) {
          const r = closing.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) {
            const p = (vh - r.top) / (vh + r.height);
            const shift = ((p - 0.5) * 32).toFixed(1);
            closingArt.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
          }
        }
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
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
    initScrollParallax();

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

    // Language switcher removed (guard safely)
    if ($("langToggleBtn")) {
      $("langToggleBtn").addEventListener("click", () => {
        lang = lang === "en" ? "hi" : "en";
        renderContent();
      });
    }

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
