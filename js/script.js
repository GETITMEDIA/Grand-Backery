(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919597310500';
  var CART_KEY = 'grandBakeryCart';
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Top bar auto-hide on scroll
  --------------------------------------------------------- */
  var topbar = document.getElementById('topbar');
  var lastHidden = false;
  function handleScrollTopbar() {
    var shouldHide = window.scrollY > 40;
    if (shouldHide !== lastHidden) {
      topbar.classList.toggle('is-hidden', shouldHide);
      lastHidden = shouldHide;
    }
  }
  window.addEventListener('scroll', handleScrollTopbar, { passive: true });
  handleScrollTopbar();

  /* ---------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     Hero carousel
  --------------------------------------------------------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero__slide'));
  var flavors = Array.prototype.slice.call(document.querySelectorAll('.hero__flavor'));
  var heroPrev = document.getElementById('heroPrev');
  var heroNext = document.getElementById('heroNext');
  var heroSection = document.querySelector('.hero');
  var heroScrollDown = document.getElementById('heroScrollDown');
  var currentSlide = 0;
  var autoplayTimer = null;
  var AUTOPLAY_MS = 5500;

  function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    slides[currentSlide].classList.remove('is-active');
    flavors[currentSlide].classList.remove('is-active');
    flavors[currentSlide].setAttribute('aria-selected', 'false');
    currentSlide = index;
    slides[currentSlide].classList.add('is-active');
    flavors[currentSlide].classList.add('is-active');
    flavors[currentSlide].setAttribute('aria-selected', 'true');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoplay() {
    if (prefersReducedMotion) return;
    stopAutoplay();
    autoplayTimer = window.setInterval(nextSlide, AUTOPLAY_MS);
  }
  function stopAutoplay() {
    if (autoplayTimer) { window.clearInterval(autoplayTimer); autoplayTimer = null; }
  }

  heroNext.addEventListener('click', function () { nextSlide(); startAutoplay(); });
  heroPrev.addEventListener('click', function () { prevSlide(); startAutoplay(); });
  flavors.forEach(function (flavor) {
    flavor.addEventListener('click', function () {
      goToSlide(parseInt(flavor.dataset.slide, 10));
      startAutoplay();
    });
  });

  heroSection.addEventListener('mouseenter', stopAutoplay);
  heroSection.addEventListener('mouseleave', startAutoplay);
  heroSection.addEventListener('focusin', stopAutoplay);
  heroSection.addEventListener('focusout', startAutoplay);

  startAutoplay();

  if (heroScrollDown) {
    heroScrollDown.addEventListener('click', function () {
      var menu = document.getElementById('menu');
      if (menu) menu.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     Toast
  --------------------------------------------------------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  /* ---------------------------------------------------------
     Cart state (persisted in sessionStorage)
  --------------------------------------------------------- */
  var cart = loadCart();

  function loadCart() {
    try {
      var raw = window.sessionStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      window.sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) { /* storage unavailable, ignore */ }
  }

  function addToCart(item) {
    var existing = cart.find(function (i) { return i.id === item.id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: item.id, name: item.name, price: item.price, img: item.img, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(item.name + ' added to cart');
  }

  function changeQty(id, delta) {
    var item = cart.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(function (i) { return i.id !== id; });
    }
    saveCart();
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    saveCart();
    renderCart();
  }

  function cartTotal() {
    return cart.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
  }

  function cartCount() {
    return cart.reduce(function (sum, i) { return sum + i.qty; }, 0);
  }

  /* ---------------------------------------------------------
     Cart rendering
  --------------------------------------------------------- */
  var cartBadge = document.getElementById('cartBadge');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmptyEl = document.getElementById('cartEmpty');
  var cartTotalEl = document.getElementById('cartTotal');
  var checkoutBtn = document.getElementById('checkoutBtn');

  function renderCart() {
    var count = cartCount();
    cartBadge.textContent = String(count);
    cartBadge.hidden = count === 0;

    cartItemsEl.querySelectorAll('.cart-item').forEach(function (el) { el.remove(); });

    if (cart.length === 0) {
      cartEmptyEl.hidden = false;
      checkoutBtn.disabled = true;
    } else {
      cartEmptyEl.hidden = true;
      checkoutBtn.disabled = false;
      cart.forEach(function (item) {
        var el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML =
          '<img src="' + item.img + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
          '<div class="cart-item__body">' +
            '<div class="cart-item__name">' + item.name + '</div>' +
            '<div class="cart-item__row">' +
              '<div class="qty-control">' +
                '<button type="button" data-action="dec" aria-label="Decrease quantity">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-action="inc" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button type="button" class="cart-item__remove" data-action="remove">Remove</button>' +
            '</div>' +
          '</div>';

        el.querySelector('[data-action="inc"]').addEventListener('click', function () { changeQty(item.id, 1); });
        el.querySelector('[data-action="dec"]').addEventListener('click', function () { changeQty(item.id, -1); });
        el.querySelector('[data-action="remove"]').addEventListener('click', function () { removeItem(item.id); });

        cartItemsEl.appendChild(el);
      });
    }

    if (cartTotalEl) cartTotalEl.textContent = '';
  }

  /* ---------------------------------------------------------
     Cart drawer open/close
  --------------------------------------------------------- */
  var cartDrawer = document.getElementById('cartDrawer');
  var cartToggle = document.getElementById('cartToggle');
  var cartClose = document.getElementById('cartClose');
  var overlay = document.getElementById('overlay');

  function openCart() {
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    if (!lightbox.classList.contains('is-open')) overlay.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);

  /* ---------------------------------------------------------
     Lightbox (Image Preview Only)
  --------------------------------------------------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  
  var galleryCards = [];
  var currentLightboxIndex = -1;

  function openLightbox(index) {
    if (index < 0 || index >= galleryCards.length) return;
    currentLightboxIndex = index;
    var card = galleryCards[index];
    var img = card.dataset.img;
    var name = card.dataset.name;

    lightboxImg.src = img;
    lightboxImg.alt = name;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (!cartDrawer.classList.contains('is-open')) overlay.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  function nextLightboxImg() {
    if (galleryCards.length === 0) return;
    var nextIndex = (currentLightboxIndex + 1) % galleryCards.length;
    openLightbox(nextIndex);
  }

  function prevLightboxImg() {
    if (galleryCards.length === 0) return;
    var prevIndex = (currentLightboxIndex - 1 + galleryCards.length) % galleryCards.length;
    openLightbox(prevIndex);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextLightboxImg);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevLightboxImg);

  /* ---------------------------------------------------------
     Cake cards: add to cart + open lightbox
  --------------------------------------------------------- */
  var allCakeCards = document.querySelectorAll('.cake-card');
  galleryCards = Array.prototype.slice.call(allCakeCards); // cache for prev/next

  allCakeCards.forEach(function (card, index) {
    var addBtn = card.querySelector('[data-action="add-to-cart"]');
    var imgBtn = card.querySelector('[data-action="open-lightbox"]');

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        // Fallback price logic since prices were removed from cards
        var price = card.dataset.price ? parseFloat(card.dataset.price) : 250; 
        addToCart({
          id: card.dataset.cakeId,
          name: card.dataset.name,
          price: price,
          img: card.dataset.img
        });
      });
    }

    if (imgBtn) {
      imgBtn.addEventListener('click', function () { openLightbox(index); });
    }
  });

  /* ---------------------------------------------------------
     Overlay click closes whichever panel is open
  --------------------------------------------------------- */
  overlay.addEventListener('click', function () {
    if (lightbox.classList.contains('is-open')) closeLightbox();
    if (cartDrawer.classList.contains('is-open')) closeCart();
  });

  /* ---------------------------------------------------------
     Escape key closes drawer / lightbox, and mobile nav
  --------------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lightbox.classList.contains('is-open')) closeLightbox();
    if (cartDrawer.classList.contains('is-open')) closeCart();
    if (navLinks.classList.contains('is-open')) {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
    closeLookbookCard();
  });

  /* ---------------------------------------------------------
     Checkout on WhatsApp
  --------------------------------------------------------- */
  // Resolves a cart item's image path (e.g. "images/cakes/biscoff-kunafa.jpg")
  // to a full, publicly-reachable URL based on where the site is actually
  // hosted, so WhatsApp recipients get a link they can open — not a local path.
  function getAbsoluteImageUrl(path) {
    try {
      return new URL(path, window.location.href).href;
    } catch (e) {
      return path;
    }
  }

  checkoutBtn.addEventListener('click', function () {
    if (cart.length === 0) return;

    var itemBlocks = cart.map(function (item) {
      return  item.name + '\n' +
        'Quantity: ' + item.qty + '\n' +
        'Image: ' + getAbsoluteImageUrl(item.img);
    });

    var greeting = window.__GRAND_CHRISTMAS__
      ? 'Hi Grand Bakery! 🎄 Merry Christmas!\n\n'
      : 'Hi Grand Bakery!\n\n';

    var message = greeting +
      'I would like to place an order for the following items:\n\n' +
      itemBlocks.join('\n\n') +
      '\n\n' +
      'Total Items: ' + cartCount() + '\n\n' +
      'Please confirm the availability and let me know the next steps to complete my order. Thank you!';

    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener');
  });

  /* ---------------------------------------------------------
     Stats Auto Increment
  --------------------------------------------------------- */
  var statsRibbon = document.getElementById('stats-ribbon');
  var counters = document.querySelectorAll('.counter');
  var statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !prefersReducedMotion) {
        counters.forEach(function(counter) {
          if (counter.timer) clearInterval(counter.timer);
          var target = +counter.getAttribute('data-target');
          var duration = 2000; // ms
          var stepTime = 20; 
          var steps = duration / stepTime;
          var stepValue = target / steps;
          var current = 0;
          
          counter.textContent = "0";
          
          counter.timer = setInterval(function() {
            current += stepValue;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(counter.timer);
            } else {
              counter.textContent = Math.ceil(current);
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.5 });
  
  if (statsRibbon && window.IntersectionObserver) {
    statsObserver.observe(statsRibbon);
  }

  /* ---------------------------------------------------------
     Centered Cake Showcase — Side Popover Outside Cake & 5s Auto-Rotation
  --------------------------------------------------------- */
  var lookbookFrame = document.getElementById('lookbookFrame');
  var lookbookHotspots = lookbookFrame ? Array.prototype.slice.call(lookbookFrame.querySelectorAll('.showcase__hotspot')) : [];
  var hotspotPopover = document.getElementById('hotspotPopover');
  var popoverNum = document.getElementById('popoverNum');
  var popoverTitle = document.getElementById('popoverTitle');
  var popoverDesc = document.getElementById('popoverDesc');
  var popoverIcon = document.getElementById('popoverIcon');
  var popoverTimerFill = document.getElementById('popoverTimerFill');

  var mobileCardNum = document.getElementById('mobileCardNum');
  var mobileCardTitle = document.getElementById('mobileCardTitle');
  var mobileCardDesc = document.getElementById('mobileCardDesc');
  var mobileCardIcon = document.getElementById('mobileCardIcon');
  var mobileTimerFill = document.getElementById('mobileTimerFill');

  var currentIndex = 0;
  var autoRotateTimer = null;
  var switchTimeout = null;
  var ROTATION_INTERVAL = 5000;

  function resetProgressBar() {
    [popoverTimerFill, mobileTimerFill].forEach(function (fill) {
      if (fill) {
        fill.classList.remove('is-animating');
        void fill.offsetWidth; // Force reflow
        fill.classList.add('is-animating');
      }
    });
  }

  function positionSidePopover(hotspotBtn) {
    if (!hotspotPopover || !hotspotBtn) return;
    var x = parseFloat(hotspotBtn.style.left) || 50;
    var y = parseFloat(hotspotBtn.style.top) || 30;
    var align = hotspotBtn.dataset.align || 'left-side';

    // Align connector line (top: 24px of card) with center of hotspot pin (y%)
    hotspotPopover.style.top = 'calc(' + y + '% - 24px)';

    if (align === 'left-side') {
      // Card opens to the LEFT of the hotspot pin with 14px gap before line
      // (Offset: 18px pin radius + 14px pin gap + 24px line + 6px card gap = 62px)
      // (Card width: 270px + 62px offset = 332px from hotspot pin center)
      hotspotPopover.style.left = 'calc(' + x + '% - 332px)';
      hotspotPopover.style.right = '';
      hotspotPopover.classList.remove('side-right');
      hotspotPopover.classList.add('side-left');
    } else {
      // Card opens to the RIGHT of the hotspot pin with 14px gap before line
      hotspotPopover.style.left = 'calc(' + x + '% + 62px)';
      hotspotPopover.style.right = '';
      hotspotPopover.classList.remove('side-left');
      hotspotPopover.classList.add('side-right');
    }
  }

  function activateShowcaseIndex(index) {
    if (index < 0 || index >= lookbookHotspots.length) return;
    currentIndex = index;
    var targetHotspot = lookbookHotspots[index];

    // Update hotspot pins
    lookbookHotspots.forEach(function (h, i) {
      h.classList.toggle('is-active', i === index);
    });

    // Update Mobile Card text
    if (mobileCardNum) mobileCardNum.textContent = targetHotspot.dataset.num || '01';
    if (mobileCardTitle) mobileCardTitle.textContent = targetHotspot.dataset.title || '';
    if (mobileCardDesc) mobileCardDesc.textContent = targetHotspot.dataset.desc || '';
    if (mobileCardIcon) mobileCardIcon.textContent = targetHotspot.dataset.icon || '🌸';

    // Update Desktop Side Popover
    if (hotspotPopover) {
      hotspotPopover.classList.remove('is-active');
      window.clearTimeout(switchTimeout);
      switchTimeout = window.setTimeout(function () {
        if (popoverNum) popoverNum.textContent = targetHotspot.dataset.num || '01';
        if (popoverTitle) popoverTitle.textContent = targetHotspot.dataset.title || '';
        if (popoverDesc) popoverDesc.textContent = targetHotspot.dataset.desc || '';
        if (popoverIcon) popoverIcon.textContent = targetHotspot.dataset.icon || '🌸';
        positionSidePopover(targetHotspot);
        hotspotPopover.classList.add('is-active');
        resetProgressBar();
      }, 100);
    } else {
      resetProgressBar();
    }
  }

  function startAutoRotation() {
    stopAutoRotation();
    resetProgressBar();
    autoRotateTimer = setInterval(function () {
      var nextIndex = (currentIndex + 1) % lookbookHotspots.length;
      activateShowcaseIndex(nextIndex);
    }, ROTATION_INTERVAL);
  }

  function stopAutoRotation() {
    if (autoRotateTimer) {
      clearInterval(autoRotateTimer);
      autoRotateTimer = null;
    }
  }

  // Hotspot Click Handlers (No Pause on Hover)
  lookbookHotspots.forEach(function (btn, index) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      activateShowcaseIndex(index);
      startAutoRotation();
    });
  });

  // Initialize
  activateShowcaseIndex(0);
  startAutoRotation();

  /* ---------------------------------------------------------
     Find Us Near You — branch cards select + map update
  --------------------------------------------------------- */
  var locationsMap = document.getElementById('locationsMap');
  var locationCards = Array.prototype.slice.call(document.querySelectorAll('.location-card'));

  function selectLocationCard(card) {
    if (!card || card.classList.contains('is-active')) return;
    locationCards.forEach(function (c) {
      c.classList.remove('is-active');
      c.setAttribute('aria-pressed', 'false');
    });
    card.classList.add('is-active');
    card.setAttribute('aria-pressed', 'true');

    if (locationsMap) {
      var lat = card.dataset.lat;
      var lng = card.dataset.lng;
      if (lat && lng) {
        locationsMap.style.transition = 'opacity 0.4s ease';
        locationsMap.style.opacity = '0.3';
        
        setTimeout(function() {
          locationsMap.src = 'https://www.google.com/maps?q=' + lat + ',' + lng + '&z=15&output=embed';
          locationsMap.onload = function() {
            locationsMap.style.opacity = '1';
          };
        }, 300);
      }
    }
  }

  locationCards.forEach(function (card) {
    card.addEventListener('click', function () { selectLocationCard(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectLocationCard(card);
      }
    });
    // Also select when a keyboard user tabs onto either action link inside the card
    card.addEventListener('focusin', function () { selectLocationCard(card); });
  });

  /* ---------------------------------------------------------
     Scroll reveal — one shared observer for every .reveal element
     (section headers, media, and card grids across the page)
  --------------------------------------------------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (prefersReducedMotion || !window.IntersectionObserver) {
      revealEls.forEach(function (el) { el.classList.add('is-inview'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* ---------------------------------------------------------
     Testimonials Slider
  --------------------------------------------------------- */
  var testiGrid = document.getElementById('testiGrid');
  var testiPrev = document.getElementById('testiPrev');
  var testiNext = document.getElementById('testiNext');

  if (testiGrid && testiPrev && testiNext) {
    // 400px width + 24px gap
    var scrollAmount = 424; 
    
    testiPrev.addEventListener('click', function() {
      testiGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    
    testiNext.addEventListener('click', function() {
      testiGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    var testiAutoTimer = null;
    var testiDirection = 1; // 1 for right, -1 for left
    
    function startTestiAutoPlay() {
      if (prefersReducedMotion) return;
      stopTestiAutoPlay();
      testiAutoTimer = setInterval(function() {
        var isAtEnd = Math.ceil(testiGrid.scrollLeft + testiGrid.clientWidth) >= testiGrid.scrollWidth;
        var isAtStart = testiGrid.scrollLeft <= 0;
        
        if (testiDirection === 1 && isAtEnd) {
          testiDirection = -1;
        } else if (testiDirection === -1 && isAtStart) {
          testiDirection = 1;
        }
        
        testiGrid.scrollBy({ left: scrollAmount * testiDirection, behavior: 'smooth' });
      }, 3500); // scrolls every 3.5 seconds
    }
    
    function stopTestiAutoPlay() {
      if (testiAutoTimer) clearInterval(testiAutoTimer);
    }
    
    var testiWrapper = testiGrid.parentElement;
    testiWrapper.addEventListener('mouseenter', stopTestiAutoPlay);
    testiWrapper.addEventListener('mouseleave', startTestiAutoPlay);
    testiWrapper.addEventListener('focusin', stopTestiAutoPlay);
    testiWrapper.addEventListener('focusout', startTestiAutoPlay);
    
    startTestiAutoPlay();
  }

  /* ---------------------------------------------------------
     Menu Filtering
  --------------------------------------------------------- */
  var menuTabs = document.querySelectorAll('.menu-tab');
  var menuItems = document.querySelectorAll('.cake-card');

  if (menuTabs.length > 0) {
    menuTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        // Remove active class from all tabs
        menuTabs.forEach(function(t) { t.classList.remove('is-active'); });
        // Add active class to clicked tab
        this.classList.add('is-active');

        var filterValue = this.getAttribute('data-filter');

        // Filter items
        menuItems.forEach(function(item) {
          var category = item.getAttribute('data-category');
          var isFestive = item.getAttribute('data-festive') === 'true';
          // If 'all', show item. If 'festive', show curated holiday items. Otherwise match category.
          if (filterValue === 'all' || (filterValue === 'festive' && isFestive) || category === filterValue) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ---------------------------------------------------------
     Init
  --------------------------------------------------------- */
  renderCart();

})();

