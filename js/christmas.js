(function () {
  'use strict';

  /* Gate strictly on Dec 1 – Dec 31 (or ?christmas=1 preview flag set in <head>) */
  if (!window.__GRAND_CHRISTMAS__) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     SVG Assets (crisp inline vectors, zero external requests)
  --------------------------------------------------------- */
  var SANTA_HAT_SVG =
    '<svg viewBox="0 0 64 52" aria-hidden="true">' +
      '<path d="M10 36 C12 16, 28 6, 46 10 C53 12, 57 18, 55 24 C50 20, 42 22, 38 28 L10 36 Z" fill="#C41E2E" stroke="#6E0B14" stroke-width="1.5"/>' +
      '<path d="M18 32 C22 18, 34 11, 47 13" fill="none" stroke="#F04E5C" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>' +
      '<circle cx="55" cy="24" r="6.5" fill="#FFFDF8" stroke="#E6DCC8" stroke-width="1.2"/>' +
      '<rect x="6" y="32" width="40" height="12" rx="6" fill="#FFFDF8" stroke="#E6DCC8" stroke-width="1.4"/>' +
    '</svg>';

  var HOLLY_SVG =
    '<svg viewBox="0 0 48 48" aria-hidden="true">' +
      '<path d="M24 24 C16 20, 8 22, 5 14 C11 12, 16 8, 18 3 C23 9, 25 16, 24 24 Z" fill="#165B33" stroke="#0C361E" stroke-width="1.2"/>' +
      '<path d="M24 24 C32 20, 40 22, 43 14 C37 12, 32 8, 30 3 C25 9, 23 16, 24 24 Z" fill="#1E7543" stroke="#0C361E" stroke-width="1.2"/>' +
      '<path d="M24 24 C20 32, 22 39, 14 43 C13 37, 9 32, 4 30 C10 25, 17 23, 24 24 Z" fill="#114828" stroke="#0C361E" stroke-width="1.2"/>' +
      '<circle cx="24" cy="24" r="4.2" fill="#C81D2B" stroke="#750B14" stroke-width="1"/>' +
      '<circle cx="28.5" cy="27.5" r="3.8" fill="#DF2938" stroke="#750B14" stroke-width="1"/>' +
      '<circle cx="20.5" cy="28" r="3.6" fill="#B61522" stroke="#750B14" stroke-width="1"/>' +
      '<circle cx="23" cy="22.8" r="1.2" fill="#FFB3BA" opacity="0.85"/>' +
    '</svg>';

  var PINE_CORNER_SVG =
    '<svg viewBox="0 0 220 180" aria-hidden="true">' +
      '<g fill="none" stroke-linecap="round">' +
        '<path d="M0 10 Q60 18 140 6" stroke="#165B33" stroke-width="5"/>' +
        '<path d="M12 0 Q18 65 8 135" stroke="#124A2A" stroke-width="5"/>' +
        '<path d="M0 0 Q55 45 105 95" stroke="#1F7A46" stroke-width="3.5"/>' +
      '</g>' +
      '<g fill="#1F7A46" opacity="0.85">' +
        '<ellipse cx="38" cy="18" rx="18" ry="6" transform="rotate(-18 38 18)"/>' +
        '<ellipse cx="76" cy="14" rx="16" ry="5.5" transform="rotate(12 76 14)"/>' +
        '<ellipse cx="114" cy="10" rx="15" ry="5" transform="rotate(-10 114 10)"/>' +
        '<ellipse cx="22" cy="48" rx="16" ry="5.5" transform="rotate(55 22 48)"/>' +
        '<ellipse cx="16" cy="86" rx="15" ry="5" transform="rotate(72 16 86)"/>' +
      '</g>' +
      '<circle cx="48" cy="36" r="10" fill="#C9A24A" stroke="#7E5C19" stroke-width="1.5"/>' +
      '<circle cx="45" cy="33" r="3" fill="#FFF3C4" opacity="0.75"/>' +
      '<circle cx="24" cy="22" r="5" fill="#C81D2B"/>' +
      '<circle cx="33" cy="26" r="4.5" fill="#DF2938"/>' +
      '<circle cx="27" cy="31" r="4.5" fill="#A81320"/>' +
      '<circle cx="96" cy="26" r="7.5" fill="#C81D2B" stroke="#6E0B14" stroke-width="1.2"/>' +
      '<circle cx="93.5" cy="24" r="2.2" fill="#FFD1D5" opacity="0.75"/>' +
    '</svg>';

  /* ---------------------------------------------------------
     1. Topbar Holiday Greeting & Live Countdown
  --------------------------------------------------------- */
  function initTopbarGreeting() {
    var topbarItem = document.querySelector('#topbar .topbar__item');
    if (!topbarItem) return;

    var now = new Date();
    var day = now.getDate();
    var pillText;

    if (day < 24) {
      var daysLeft = 25 - day;
      pillText = '🎄 ' + daysLeft + (daysLeft === 1 ? ' Day' : ' Days') + ' to Christmas';
    } else if (day === 24) {
      pillText = '🎄 Christmas Eve';
    } else if (day === 25) {
      pillText = '🎅 Merry Christmas!';
    } else {
      pillText = '✨ Festive Week • Dec 1–31';
    }

    topbarItem.innerHTML =
      '<span class="xmas-countdown-pill">' + pillText + '</span>' +
      '<span>Festive Cakes &amp; Hampers — Call/WhatsApp: ' +
      '<a href="tel:+919597310500" style="font-weight: 600; text-decoration: underline;">+91 95973 10500</a></span>';
  }

  /* ---------------------------------------------------------
     2. Luxury Hero Garland (Replaces flat top dots)
  --------------------------------------------------------- */
  function initFairyLights() {
    /* Removed flat colored dot strip under navbar in favor of the lush hero pine garland */
  }

  /* ---------------------------------------------------------
     3. Logo Santa Hat, Holly Badges & Floating WhatsApp Cap
  --------------------------------------------------------- */
  function initLogoAndFloatingDecor() {
    var navLogo = document.querySelector('.nav__logo');
    var navImg = navLogo ? navLogo.querySelector('img') : null;
    if (navLogo && navImg && !navLogo.querySelector('.xmas-logo-wrap')) {
      // Keep the original logo untouched; use the seasonal asset only in December.
      navImg.src = 'images/christmas-logo.png';
      navImg.alt = 'Grand Bakery Christmas crest - Since 1963';
    }

    var aboutLogo = document.querySelector('.about__logo-img');
    if (aboutLogo) {
      aboutLogo.src = 'images/christmas-logo.png';
      aboutLogo.alt = 'Grand Bakery Christmas Crest Logo';
    }

    var floatingWa = document.querySelector('.floating-wa');
    if (floatingWa && !floatingWa.querySelector('.xmas-wa-hat')) {
      var waHat = document.createElement('span');
      waHat.className = 'xmas-wa-hat';
      waHat.setAttribute('aria-hidden', 'true');
      waHat.innerHTML = SANTA_HAT_SVG;
      floatingWa.appendChild(waHat);
    }
  }

  /* ---------------------------------------------------------
     4. Hero Luxury Holiday Atmosphere
  --------------------------------------------------------- */
  function initHeroDecor() {
    var hero = document.getElementById('home');
    if (!hero) return;

    if (!hero.querySelector('.xmas-hero-decor')) {
      var decor = document.createElement('div');
      decor.className = 'xmas-hero-decor';
      decor.setAttribute('aria-hidden', 'true');
      decor.innerHTML =
        '<div class="xmas-hero-garland"></div>' +
        '<span class="xmas-bokeh xmas-bokeh--1"></span>' +
        '<span class="xmas-bokeh xmas-bokeh--2"></span>' +
        '<span class="xmas-bokeh xmas-bokeh--3"></span>' +
        '<span class="xmas-bokeh xmas-bokeh--4"></span>';
      hero.insertBefore(decor, hero.firstChild);
    }

    var slideLeftCols = hero.querySelectorAll('.hero__slide .hero__left-content');
    slideLeftCols.forEach(function (leftCol) {
      if (!leftCol.querySelector('.xmas-hero-season-pill')) {
        var seasonPill = document.createElement('span');
        seasonPill.className = 'xmas-hero-season-pill';
        seasonPill.textContent = '🎄 Festive Season • Dec 1 – Dec 31';
        leftCol.insertBefore(seasonPill, leftCol.firstChild);
      }
    });

    var consultTitles = hero.querySelector('.consultation-titles');
    if (consultTitles && !consultTitles.querySelector('.xmas-consult-ribbon')) {
      var consultTag = document.createElement('span');
      consultTag.className = 'xmas-consult-ribbon';
      consultTag.textContent = '🎁 Christmas & New Year Custom Cakes';
      consultTitles.insertBefore(consultTag, consultTitles.firstChild);
    }
  }

  /* ---------------------------------------------------------
     4b. About Section Festive Makeover (Using images/about-gifts/)
  --------------------------------------------------------- */
  function initAboutFestive() {
    var about = document.getElementById('about');
    if (!about) return;

    var PROP = 'images/about-gifts/';

    if (!about.querySelector('.xmas-about-decor')) {
      var decor = document.createElement('div');
      decor.className = 'xmas-about-decor';
      decor.setAttribute('aria-hidden', 'true');
      decor.innerHTML =
        '<img src="' + PROP + 'pine-garland.png" alt="" class="xmas-about-pine-tl">' +
        '<img src="' + PROP + 'pine-garland.png" alt="" class="xmas-about-pine-tr">' +
        '<img src="' + PROP + 'red-bauble.png" alt="" class="xmas-about-hang-bauble xmas-about-hang-bauble--1">' +
        '<img src="' + PROP + 'red-bauble.png" alt="" class="xmas-about-hang-bauble xmas-about-hang-bauble--2">' +
        '<img src="' + PROP + 'snowflake.png" alt="" class="xmas-about-flake xmas-about-flake--1">' +
        '<img src="' + PROP + 'snowflake.png" alt="" class="xmas-about-flake xmas-about-flake--2">' +
        '<div class="xmas-about-snowbank"></div>' +
        '<img src="' + PROP + 'pinecones.png" alt="" class="xmas-about-pinecones">' +
        '<img src="' + PROP + 'gift-boxes.png" alt="" class="xmas-about-gifts">';
      about.insertBefore(decor, about.firstChild);
    }

    var collage = about.querySelector('.about__collage');
    if (collage && !collage.querySelector('.xmas-about-bow-tl')) {
      var bowImg = document.createElement('img');
      bowImg.src = PROP + 'christmas-bow.png';
      bowImg.alt = '';
      bowImg.className = 'xmas-about-bow-tl';
      bowImg.setAttribute('aria-hidden', 'true');
      collage.appendChild(bowImg);
    }

    var aboutBadge = about.querySelector('.about__badge');
    if (aboutBadge && !aboutBadge.querySelector('.xmas-about-hat')) {
      var hat = document.createElement('img');
      hat.src = PROP + 'santa-hat.png';
      hat.alt = '';
      hat.className = 'xmas-about-hat';
      hat.setAttribute('aria-hidden', 'true');
      aboutBadge.appendChild(hat);

      var holly = document.createElement('img');
      holly.src = PROP + 'holly-berries.png';
      holly.alt = '';
      holly.className = 'xmas-about-badge-holly';
      holly.setAttribute('aria-hidden', 'true');
      aboutBadge.appendChild(holly);
    }

    if (collage && !collage.querySelector('.xmas-about-bauble')) {
      var bauble = document.createElement('img');
      bauble.src = PROP + 'red-bauble.png';
      bauble.alt = '';
      bauble.className = 'xmas-about-bauble';
      bauble.setAttribute('aria-hidden', 'true');
      collage.appendChild(bauble);

      var cornerHolly = document.createElement('img');
      cornerHolly.src = PROP + 'holly-berries.png';
      cornerHolly.alt = '';
      cornerHolly.className = 'xmas-about-corner-holly';
      cornerHolly.setAttribute('aria-hidden', 'true');
      collage.appendChild(cornerHolly);
    }

    var title = about.querySelector('.about__content .section-title');
    if (title && !title.querySelector('.xmas-about-highlight')) {
      title.innerHTML = title.innerHTML.replace(
        /Every Day/i,
        '<span class="xmas-about-highlight">Every Day</span>' +
        '<img src="' + PROP + 'holly-berries.png" alt="" class="xmas-title-holly" aria-hidden="true">'
      );
    }
  }

  /* ---------------------------------------------------------
     5. Stats Ribbon Snow-Capped Cards & Tagline (Mockup Match)
  --------------------------------------------------------- */
  function initRibbonBanner() {
    var ribbonInner = document.querySelector('.ribbon__inner');
    if (!ribbonInner) return;

    var STAT_ICONS = [
      /* 0: Bakery Shopfront */
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#9E1B24" d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9zm5 4v5h6v-5H9z"/><path fill="#C41E2E" d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5L22 9a2 2 0 0 1-2 2 2 2 0 0 1-2-1.2A2 2 0 0 1 16 11a2 2 0 0 1-2-1.2A2 2 0 0 1 12 11a2 2 0 0 1-2-1.2A2 2 0 0 1 8 11a2 2 0 0 1-2-1.2A2 2 0 0 1 4 11a2 2 0 0 1-2-2l1-3.5z"/></svg>',
      /* 1: Map Pin */
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#A61924" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
      /* 2: 3-Tier Cake with Candles */
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#C9922E" d="M8 3.5c0-.6.5-1.5.5-1.5s.5.9.5 1.5a.5.5 0 1 1-1 0zm3.5 0c0-.6.5-1.5.5-1.5s.5.9.5 1.5a.5.5 0 1 1-1 0zm3.5 0c0-.6.5-1.5.5-1.5s.5.9.5 1.5a.5.5 0 1 1-1 0z"/><rect x="8.1" y="5" width="0.9" height="2.2" fill="#B81D2A"/><rect x="11.6" y="5" width="0.9" height="2.2" fill="#B81D2A"/><rect x="15.1" y="5" width="0.9" height="2.2" fill="#B81D2A"/><rect x="7" y="7.2" width="10" height="3.2" rx="1" fill="#D49B35"/><rect x="5" y="10.8" width="14" height="3.8" rx="1" fill="#C28827"/><rect x="3.5" y="15" width="17" height="4.5" rx="1.2" fill="#A96E19"/><rect x="3" y="19.5" width="18" height="1.5" rx="0.7" fill="#7E1522"/></svg>',
      /* 3: 5-Point Star */
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#B81D2A" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z"/></svg>'
    ];

    var BOW_SVG =
      '<svg viewBox="0 0 46 24" aria-hidden="true">' +
        '<path d="M23 11 C15 3, 5 2, 4 9 C3 15, 13 16, 23 12 Z" fill="#C41E2E" stroke="#7A0C16" stroke-width="1"/>' +
        '<path d="M23 11 C31 3, 41 2, 42 9 C43 15, 33 16, 23 12 Z" fill="#C41E2E" stroke="#7A0C16" stroke-width="1"/>' +
        '<path d="M20 12 L13 23 L19 20 L22 13 Z" fill="#9E1220"/>' +
        '<path d="M26 12 L33 23 L27 20 L24 13 Z" fill="#9E1220"/>' +
        '<rect x="19.5" y="8" width="7" height="6" rx="2.5" fill="#DF2938" stroke="#7A0C16" stroke-width="1"/>' +
      '</svg>';

    var SNOW_CAP_SVG =
      '<svg viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M2 22 C8 8, 28 3, 55 9 C78 14, 96 6, 110 6 C124 6, 142 14, 165 9 C192 3, 212 8, 218 22 C220 27, 214 31, 207 26 C198 20, 190 27, 181 23 C168 18, 158 29, 145 23 C133 18, 122 25, 110 25 C98 25, 87 18, 75 23 C62 29, 52 18, 39 23 C30 27, 22 20, 13 26 C6 31, 0 27, 2 22 Z" fill="#FFFFFF"/>' +
        '<path d="M12 22 C35 16, 65 20, 110 18 C155 20, 185 16, 208 22 C195 29, 175 24, 152 25 C128 26, 92 26, 68 25 C45 24, 25 29, 12 22 Z" fill="#DCE8F5" opacity="0.55"/>' +
      '</svg>';

    var stats = ribbonInner.querySelectorAll('.stat');
    stats.forEach(function (stat, idx) {
      if (!stat.querySelector('.xmas-card-snow')) {
        var snowCap = document.createElement('span');
        snowCap.className = 'xmas-card-snow';
        snowCap.setAttribute('aria-hidden', 'true');
        snowCap.innerHTML = SNOW_CAP_SVG;
        stat.insertBefore(snowCap, stat.firstChild);
      }
      if (!stat.querySelector('.xmas-stat-medallion')) {
        var medallion = document.createElement('span');
        medallion.className = 'xmas-stat-medallion';
        medallion.setAttribute('aria-hidden', 'true');
        medallion.innerHTML = STAT_ICONS[idx % STAT_ICONS.length];
        stat.insertBefore(medallion, stat.firstChild);
      }
      if (!stat.querySelector('.xmas-stat-bow')) {
        var bow = document.createElement('span');
        bow.className = 'xmas-stat-bow';
        bow.setAttribute('aria-hidden', 'true');
        bow.innerHTML = BOW_SVG;
        stat.insertBefore(bow, stat.firstChild);
      }
      if (idx === 0) {
        stat.classList.add('stat--est');
      }
    });

    if (!ribbonInner.querySelector('.xmas-ribbon-banner')) {
      var banner = document.createElement('div');
      banner.className = 'xmas-ribbon-banner';
      banner.innerHTML =
        '<span class="xmas-banner-snow xmas-banner-snow--l" aria-hidden="true"></span>' +
        '<span class="xmas-banner-snow xmas-banner-snow--r" aria-hidden="true"></span>' +
        '<span class="xmas-banner-holly" aria-hidden="true">' + HOLLY_SVG + '</span>' +
        '<span>Celebrating Christmas &amp; 50+ Years of Baking Heritage in Puducherry</span>' +
        '<span class="xmas-banner-holly" aria-hidden="true">' + HOLLY_SVG + '</span>';
      ribbonInner.appendChild(banner);
    }
  }

  /* ---------------------------------------------------------
     6. Menu "🎄 Festive Picks" Tab & Curated Ribbon Badges
  --------------------------------------------------------- */
  function initMenuFestive() {
    var festiveTab = document.querySelector('.menu-tab--festive');
    if (festiveTab) {
      festiveTab.hidden = false;
    }

    var curatedBadges = {
      'red-velvet-glaze-cake': '🎄 Festive Favorite',
      'dark-chocolate-mirror-glaze': '❄️ Winter Classic',
      'butterscotch-cream-cake': '🎁 Party Hit',
      'lotus-biscoff-cake': '✨ Holiday Special',
      'pistachio-glazed-cake': '🌲 Festive Green',
      'mint-chocolate-glazed-cake': '❄️ Mint Frost',
      'classic-milk-chocolate-cake': '🍫 Christmas Rich',
      'lotus-biscoff-dessert-cups-set': '🎉 Party Pack'
    };

    Object.keys(curatedBadges).forEach(function (cakeId) {
      var card = document.querySelector('.cake-card[data-cake-id="' + cakeId + '"]');
      if (!card) return;
      card.setAttribute('data-festive', 'true');
      var media = card.querySelector('.cake-media');
      if (media && !media.querySelector('.xmas-card-badge')) {
        var badge = document.createElement('span');
        badge.className = 'xmas-card-badge';
        badge.textContent = curatedBadges[cakeId];
        media.appendChild(badge);
      }
    });
  }

  /* ---------------------------------------------------------
     6b. Specialities Section Festive Makeover (Mockup Match)
  --------------------------------------------------------- */
  function initSpecialitiesFestive() {
    var spec = document.getElementById('specialities');
    if (!spec) return;

    var PROP = 'images/about-gifts/';
    var SNOW_CAP_SVG =
      '<svg viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M2 22 C8 8, 28 3, 55 9 C78 14, 96 6, 110 6 C124 6, 142 14, 165 9 C192 3, 212 8, 218 22 C220 27, 214 31, 207 26 C198 20, 190 27, 181 23 C168 18, 158 29, 145 23 C133 18, 122 25, 110 25 C98 25, 87 18, 75 23 C62 29, 52 18, 39 23 C30 27, 22 20, 13 26 C6 31, 0 27, 2 22 Z" fill="#FFFFFF"/>' +
        '<path d="M12 22 C35 16, 65 20, 110 18 C155 20, 185 16, 208 22 C195 29, 175 24, 152 25 C128 26, 92 26, 68 25 C45 24, 25 29, 12 22 Z" fill="#DCE8F5" opacity="0.55"/>' +
      '</svg>';

    if (!spec.querySelector('.xmas-spec-decor')) {
      var decor = document.createElement('div');
      decor.className = 'xmas-spec-decor';
      decor.setAttribute('aria-hidden', 'true');
      decor.innerHTML =
        '<img src="' + PROP + 'pine-garland.png" alt="" class="xmas-spec-pine-tl">' +
        '<img src="' + PROP + 'fairy-lights.png" alt="" class="xmas-spec-lights-tr">' +
        '<img src="' + PROP + 'pine-garland.png" alt="" class="xmas-spec-pine-tr">' +
        '<img src="' + PROP + 'christmas-bow.png" alt="" class="xmas-spec-bow-tr">' +
        '<img src="' + PROP + 'gold-bauble.png" alt="" class="xmas-spec-bauble xmas-spec-bauble--gold">' +
        '<img src="' + PROP + 'red-bauble.png" alt="" class="xmas-spec-bauble xmas-spec-bauble--red1">' +
        '<img src="' + PROP + 'red-bauble.png" alt="" class="xmas-spec-bauble xmas-spec-bauble--red2">' +
        '<div class="xmas-spec-snowbank"></div>' +
        '<img src="' + PROP + 'gift-boxes.png" alt="" class="xmas-spec-gifts xmas-spec-gifts--l">' +
        '<img src="' + PROP + 'pinecones.png" alt="" class="xmas-spec-pinecones xmas-spec-pinecones--l">' +
        '<img src="' + PROP + 'gift-boxes.png" alt="" class="xmas-spec-gifts xmas-spec-gifts--r">' +
        '<img src="' + PROP + 'pinecones.png" alt="" class="xmas-spec-pinecones xmas-spec-pinecones--r">';
      spec.insertBefore(decor, spec.firstChild);
    }

    var title = spec.querySelector('.section-title');
    if (title && !title.querySelector('.xmas-spec-title-holly')) {
      var titleHolly = document.createElement('img');
      titleHolly.src = PROP + 'holly-berries.png';
      titleHolly.alt = '';
      titleHolly.className = 'xmas-spec-title-holly';
      titleHolly.setAttribute('aria-hidden', 'true');
      title.appendChild(titleHolly);
    }

    var cards = spec.querySelectorAll('.spec-card');
    cards.forEach(function (card, idx) {
      if (!card.querySelector('.xmas-spec-snow')) {
        var snow = document.createElement('span');
        snow.className = 'xmas-spec-snow';
        snow.setAttribute('aria-hidden', 'true');
        snow.innerHTML = SNOW_CAP_SVG;
        card.insertBefore(snow, card.firstChild);
      }

      if (!card.querySelector('.xmas-spec-bow')) {
        var bow = document.createElement('img');
        bow.src = PROP + 'christmas-bow.png';
        bow.alt = '';
        bow.className = 'xmas-spec-bow';
        bow.setAttribute('aria-hidden', 'true');
        card.insertBefore(bow, card.firstChild);
      }

      if (!card.querySelector('.xmas-spec-flake')) {
        var fl = document.createElement('img');
        fl.src = PROP + 'snowflake.png';
        fl.alt = '';
        fl.className = 'xmas-spec-flake xmas-spec-flake--l';
        fl.setAttribute('aria-hidden', 'true');
        card.appendChild(fl);

        var fr = document.createElement('img');
        fr.src = PROP + 'snowflake.png';
        fr.alt = '';
        fr.className = 'xmas-spec-flake xmas-spec-flake--r';
        fr.setAttribute('aria-hidden', 'true');
        card.appendChild(fr);
      }

      /* 4th card: WhatsApp icon with Santa hat */
      if (idx === 3) {
        var iconEl = card.querySelector('.spec-icon');
        if (iconEl && !iconEl.querySelector('.xmas-spec-wa-wrap')) {
          iconEl.innerHTML =
            '<span class="xmas-spec-wa-wrap">' +
              '<svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.2-.2.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.5.8 1.9.9 2 .1.2.1.3 0 .5-.1.2-.2.3-.3.4-.2.2-.3.3-.4.5-.2.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.2.1.4.1.5-.1.2-.2.7-.8.9-1.1.2-.2.4-.2.6-.1.2.1 1.6.8 1.9.9.3.1.5.2.5.3 0 .2 0 .7-.2 1.3z"/></svg>' +
              '<img src="' + PROP + 'santa-hat.png" alt="" class="xmas-spec-wa-hat" aria-hidden="true">' +
            '</span>';
        }
      }

      if (!card.querySelector('.xmas-spec-divider')) {
        var div = document.createElement('div');
        div.className = 'xmas-spec-divider';
        div.setAttribute('aria-hidden', 'true');
        div.innerHTML = '<span>🎄</span>';
        card.appendChild(div);
      }
    });
  }

  /* ---------------------------------------------------------
     7. Lookbook Floating Particles Swap
  --------------------------------------------------------- */
  function initLookbookFestive() {
    var particles = document.querySelectorAll('.lookbook__floating-particle');
    var festiveIcons = ['❄️', '🎄', '✨', '🎁'];
    particles.forEach(function (el, idx) {
      el.textContent = festiveIcons[idx % festiveIcons.length];
    });
  }

  /* ---------------------------------------------------------
     8. WhatsApp CTA Festive Upgrade
  --------------------------------------------------------- */
  function initCtaFestive() {
    var card = document.querySelector('.wa-cta-card');
    if (!card) return;

    if (!card.querySelector('.xmas-cta-ornament')) {
      var ornament = document.createElement('span');
      ornament.className = 'xmas-cta-ornament';
      ornament.setAttribute('aria-hidden', 'true');
      ornament.textContent = '🎄';
      card.appendChild(ornament);
    }

    var badge = card.querySelector('.wa-cta-badge');
    var title = card.querySelector('.wa-cta-title');
    var desc = card.querySelector('.wa-cta-desc');
    var waBtn = card.querySelector('.btn-wa-hero');

    if (badge) badge.textContent = '🎄 CHRISTMAS & NEW YEAR PRE-ORDERS OPEN';
    if (title) title.textContent = 'Celebrate Christmas with Kunafa, Dessert Cups & Party Cakes!';
    if (desc) {
      desc.textContent =
        'Order early for Christmas Eve, Christmas Day & New Year celebrations — fresh handcrafted cakes and dessert cups ready for instant pickup across Puducherry.';
    }
    if (waBtn) {
      waBtn.href =
        'https://wa.me/919597310500?text=' +
        encodeURIComponent('Hi Grand Bakery! 🎄 I want to place a Christmas festive order!');
    }
  }

  /* ---------------------------------------------------------
     9. Testimonials Highlight for Festive Review
  --------------------------------------------------------- */
  function initReviewsFestive() {
    var cards = document.querySelectorAll('.testimonial-card');
    cards.forEach(function (card) {
      var quote = card.querySelector('.testimonial-card__quote');
      if (quote && /christmas/i.test(quote.textContent) && !card.querySelector('.xmas-review-pill')) {
        var pill = document.createElement('span');
        pill.className = 'xmas-review-pill';
        pill.textContent = '🎄 Holiday Favorite Review';
        card.insertBefore(pill, quote);
      }
    });
  }

  /* ---------------------------------------------------------
     10. Footer Festive Village, Flying Santa Sleigh & Wish
  --------------------------------------------------------- */
  function initFooterFestive() {
    var footer = document.getElementById('contact');
    if (!footer) return;

    if (!footer.querySelector('.xmas-footer-bg')) {
      var bgImg = document.createElement('img');
      bgImg.src = 'images/footer_bg/Festive Snowy Christmas Banner.png';
      bgImg.alt = '';
      bgImg.className = 'xmas-footer-bg';
      bgImg.setAttribute('aria-hidden', 'true');
      footer.insertBefore(bgImg, footer.firstChild);
    }

    if (!footer.querySelector('.xmas-footer-village')) {
      var village = document.createElement('img');
      village.src = 'images/footer_bg/Snowy Christmas Village Banner.png';
      village.alt = '';
      village.className = 'xmas-footer-village';
      village.setAttribute('aria-hidden', 'true');
      footer.insertBefore(village, footer.querySelector('.footer__bottom') || null);
    }

    if (!prefersReducedMotion && !footer.querySelector('.xmas-footer-sleigh')) {
      var sleigh = document.createElement('video');
      sleigh.className = 'xmas-footer-sleigh';
      sleigh.src = 'images/footer_bg/santa-sleigh-clean.webm';
      sleigh.autoplay = true;
      sleigh.loop = true;
      sleigh.muted = true;
      sleigh.playsInline = true;
      sleigh.setAttribute('muted', '');
      sleigh.setAttribute('playsinline', '');
      sleigh.setAttribute('aria-hidden', 'true');
      footer.insertBefore(sleigh, footer.querySelector('.footer__bottom') || null);
      sleigh.play().catch(function () {});
    }

    /* Add crisp icons to column headings & links matching mockup */
    var COL_ICONS = [
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>'
    ];
    var SHOP_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9zm5 4v5h6v-5H9zM3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5L22 9a2 2 0 0 1-2 2 2 2 0 0 1-2-1.2A2 2 0 0 1 16 11a2 2 0 0 1-2-1.2A2 2 0 0 1 12 11a2 2 0 0 1-2-1.2A2 2 0 0 1 8 11a2 2 0 0 1-2-1.2A2 2 0 0 1 4 11a2 2 0 0 1-2-2l1-3.5z"/></svg>';
    var WA_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.2-.2.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.5.8 1.9.9 2 .1.2.1.3 0 .5-.1.2-.2.3-.3.4-.2.2-.3.3-.4.5-.2.1-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.2.1.4.1.5-.1.2-.2.7-.8.9-1.1.2-.2.4-.2.6-.1.2.1 1.6.8 1.9.9.3.1.5.2.5.3 0 .2 0 .7-.2 1.3z"/></svg>';
    var CAL_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11z"/></svg>';

    var cols = footer.querySelectorAll('.footer__col');
    cols.forEach(function (col, idx) {
      var h4 = col.querySelector('h4');
      if (h4 && !h4.querySelector('.xmas-col-icon')) {
        h4.innerHTML = '<span class="xmas-col-icon">' + COL_ICONS[idx % COL_ICONS.length] + '</span><span>' + h4.textContent + '</span>';
      }
      if (idx === 0) {
        col.classList.add('xmas-col-links');
      } else if (idx === 1) {
        col.querySelectorAll('a').forEach(function (a) {
          if (!a.querySelector('.xmas-link-icon')) {
            a.innerHTML = '<span class="xmas-link-icon">' + SHOP_ICON + '</span><span>' + a.textContent + '</span>';
          }
        });
      } else if (idx === 2) {
        var waLink = col.querySelector('a');
        if (waLink && !waLink.querySelector('.xmas-link-icon')) {
          waLink.innerHTML = '<span class="xmas-link-icon">' + WA_ICON + '</span><span>' + waLink.textContent + '</span>';
        }
        var note = col.querySelector('.footer__note');
        if (note && !note.querySelector('.xmas-link-icon')) {
          note.innerHTML = '<span class="xmas-link-icon">' + CAL_ICON + '</span><span>' + note.textContent + '</span>';
        }
      }
    });
  }

  /* ---------------------------------------------------------
     11. Cart Drawer Festive Header
  --------------------------------------------------------- */
  function initCartFestive() {
    var cartHeading = document.querySelector('#cartDrawer .cart-drawer__header h2');
    if (cartHeading) {
      cartHeading.textContent = '🎁 Your Festive Cart';
    }
  }

  /* ---------------------------------------------------------
     12. Detailed Crystal Snowflake Engine (Offscreen Sprite Cache)
  --------------------------------------------------------- */
  function initSnowfall() {
    if (prefersReducedMotion) return;
    if (document.getElementById('xmasSnowCanvas')) return;

    var canvas = document.createElement('canvas');
    canvas.id = 'xmasSnowCanvas';
    canvas.className = 'xmas-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var flakes = [];
    var rafId = null;

    /* Pre-render 3 intricate 6-pointed crystal snowflake sprites once for crisp 60fps rendering */
    function buildCrystalSprite(variant) {
      var size = 64;
      var half = size / 2;
      var r = 24;
      var off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      var octx = off.getContext('2d');
      if (!octx) return off;

      octx.translate(half, half);
      octx.lineCap = 'round';
      octx.lineJoin = 'round';

      /* Subtle frost outline/glow so crystals read crisply on both dark burgundy & light cream */
      octx.shadowColor = 'rgba(130, 175, 215, 0.55)';
      octx.shadowBlur = 4;
      octx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
      octx.fillStyle = 'rgba(245, 251, 255, 0.95)';

      for (var i = 0; i < 6; i++) {
        octx.save();
        octx.rotate((i * Math.PI) / 3);

        /* Primary crystal spine */
        octx.lineWidth = variant === 1 ? 2.1 : 1.8;
        octx.beginPath();
        octx.moveTo(0, 0);
        octx.lineTo(0, -r);
        octx.stroke();

        if (variant === 0) {
          /* Classic dendritic crystal: two chevron branches per arm */
          octx.lineWidth = 1.5;
          octx.beginPath();
          octx.moveTo(0, -r * 0.44);
          octx.lineTo(-r * 0.22, -r * 0.62);
          octx.moveTo(0, -r * 0.44);
          octx.lineTo(r * 0.22, -r * 0.62);

          octx.moveTo(0, -r * 0.72);
          octx.lineTo(-r * 0.16, -r * 0.87);
          octx.moveTo(0, -r * 0.72);
          octx.lineTo(r * 0.16, -r * 0.87);
          octx.stroke();
        } else if (variant === 1) {
          /* Royal star crystal: mid chevron + diamond tip + inner hex facet */
          octx.lineWidth = 1.5;
          octx.beginPath();
          octx.moveTo(0, -r * 0.52);
          octx.lineTo(-r * 0.24, -r * 0.7);
          octx.moveTo(0, -r * 0.52);
          octx.lineTo(r * 0.24, -r * 0.7);
          octx.stroke();

          /* Tip crystal facet */
          octx.beginPath();
          octx.moveTo(0, -r - 2);
          octx.lineTo(2.4, -r + 3.2);
          octx.lineTo(0, -r + 6);
          octx.lineTo(-2.4, -r + 3.2);
          octx.closePath();
          octx.fill();
        } else {
          /* Delicate fern crystal: triple fine branches */
          octx.lineWidth = 1.35;
          octx.beginPath();
          octx.moveTo(0, -r * 0.34);
          octx.lineTo(-r * 0.17, -r * 0.48);
          octx.moveTo(0, -r * 0.34);
          octx.lineTo(r * 0.17, -r * 0.48);

          octx.moveTo(0, -r * 0.58);
          octx.lineTo(-r * 0.21, -r * 0.73);
          octx.moveTo(0, -r * 0.58);
          octx.lineTo(r * 0.21, -r * 0.73);

          octx.moveTo(0, -r * 0.8);
          octx.lineTo(-r * 0.11, -r * 0.91);
          octx.moveTo(0, -r * 0.8);
          octx.lineTo(r * 0.11, -r * 0.91);
          octx.stroke();
        }

        octx.restore();
      }

      /* Inner hexagon crystal core */
      octx.lineWidth = 1.3;
      octx.beginPath();
      for (var j = 0; j < 6; j++) {
        var a = (j * Math.PI) / 3;
        var hx = Math.cos(a) * (r * 0.22);
        var hy = Math.sin(a) * (r * 0.22);
        if (j === 0) octx.moveTo(hx, hy);
        else octx.lineTo(hx, hy);
      }
      octx.closePath();
      octx.stroke();

      return off;
    }

    var sprites = [buildCrystalSprite(0), buildCrystalSprite(1), buildCrystalSprite(2)];

    function createFlake(startTop) {
      var depth = Math.random(); /* 0 = far, 1 = close */
      return {
        x: Math.random() * width,
        y: startTop ? -24 - Math.random() * 40 : Math.random() * height,
        size: 10 + depth * 14, /* 10px – 24px crisp crystal flakes */
        vy: 0.45 + depth * 0.85,
        vx: (Math.random() - 0.5) * 0.3,
        swayAmp: 0.22 + Math.random() * 0.45,
        swayPhase: Math.random() * Math.PI * 2,
        opacity: 0.42 + depth * 0.46,
        variant: Math.floor(Math.random() * sprites.length),
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.018
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var targetCount = width <= 640 ? 22 : 44;
      while (flakes.length < targetCount) flakes.push(createFlake(false));
      if (flakes.length > targetCount) flakes.length = targetCount;
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.swayPhase += 0.013;
        f.x += f.vx + Math.sin(f.swayPhase) * f.swayAmp;
        f.y += f.vy;
        f.rot += f.rotSpeed;

        if (f.y > height + 26) {
          flakes[i] = createFlake(true);
          continue;
        }
        if (f.x > width + 26) f.x = -22;
        if (f.x < -26) f.x = width + 22;

        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sprites[f.variant], -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    start();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
  }

  /* ---------------------------------------------------------
     Initialize All Festive Enhancements
  --------------------------------------------------------- */
  function initChristmasTheme() {
    initTopbarGreeting();
    initFairyLights();
    initLogoAndFloatingDecor();
    initHeroDecor();
    initAboutFestive();
    initRibbonBanner();
    initMenuFestive();
    initSpecialitiesFestive();
    initLookbookFestive();
    initCtaFestive();
    initReviewsFestive();
    initFooterFestive();
    initCartFestive();
    initSnowfall();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChristmasTheme);
  } else {
    initChristmasTheme();
  }
})();
