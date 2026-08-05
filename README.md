# Grand Bakery — Website

Single-page site for Grand Bakery, Puducherry (est. 1963). Plain HTML/CSS/JS — no build step, open `index.html` directly in a browser.

## File Structure

```
grand-bakery/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── logo.png
│   ├── logo/                 (source logo files)
│   ├── hero/                 (carousel backgrounds)
│   ├── cakes/                (menu card + lightbox photos)
│   └── Grand Bakery_images/  (full source photo library)
└── README.md
```

## What's implemented

- Fixed top utility bar (branch numbers + WhatsApp link) that hides on scroll, with the main nav sticking to the top in its place.
- Sticky nav with logo, links, cart icon + live badge, hamburger on mobile.
- Auto-rotating hero carousel (3 slides: Biscoff Kunafa, Pistachio Kunafa, Mango Tres Leches) with arrows, dots, autoplay, and a rotating "Since 1963" crest badge.
- Menu grid of 4 signature cakes (Biscoff Kunafa, Pistachio Kunafa, Milk Dessert, Mango Tres Leches) with hover/tap reveal, lightbox, and Add to Cart.
- Slide-in cart drawer with qty controls, running total, and "Checkout on WhatsApp" (builds an itemized pre-filled message to `+91 95973 10500`).
- Cart persists via `sessionStorage` (survives refresh, clears when the tab closes).
- 50+ years ribbon band, specialities strip, branches grid, footer — all per spec.
- Toast notifications, Escape-to-close, focus states, `prefers-reduced-motion` support, responsive down to mobile.

## Images

Real product photography is now wired in (previously a known gap):

- `images/logo.png` — brand crest, used in nav, hero badge, ribbon band, footer.
- `images/cakes/biscoff-kunafa.jpg`, `pistachio-kunafa.jpg`, `milk-dessert.jpg`, `mango-tres-leches.jpg` — menu card + lightbox photos, sourced from `images/Grand Bakery_images/`.
- `images/hero/*.jpg` — carousel background photos for the 3 featured cakes.

Each cake tile still has a CSS gradient+icon placeholder wired via `onerror`, so if any image path ever breaks it fails gracefully instead of showing a broken-image icon — no code changes needed to swap photos later.

## Known placeholders to review

- **Prices** (₹220 / ₹220 / ₹150 / ₹180) are illustrative — update the `data-price` attribute and visible `.cake-price` text in `index.html` for each `.cake-card`, and the price in `js/script.js`-driven lightbox will follow automatically.
- **Order cutoff note** in the footer ("Orders placed after 6 PM…") is a placeholder — edit in `index.html` footer contact column.
- A second, unused vintage logo (`images/logo/grandbakery logo2.png`) exists in the source folder but isn't referenced anywhere.
