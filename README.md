# DRIVORA™ — Premium Car Rental Website

A handcrafted, frontend-only luxury car rental website built with **HTML5, CSS3 and Vanilla JavaScript (ES6)**, enhanced with **GSAP** for motion and **Swiper.js** for the testimonial carousel, and **Lucide Icons** for iconography.

This is a portfolio-grade, production-ready front end. There is no backend, database, or authentication — every interaction (search, filters, sorting, wishlist, booking, quick view, contact form) is simulated entirely in the browser using Vanilla JS and `localStorage`.

---

## 🚀 Getting Started

No build tools, package managers or servers required.

1. Download / clone the project.
2. Open `index.html` directly in any modern browser.
3. That's it — the entire site runs client-side.

---

## 📁 Project Structure

```
DRIVORA/
├── index.html                 # Home page
├── pages/
│   ├── cars.html               # Fleet listing with live search + filters + sorting
│   ├── car-details.html        # Dynamic car detail page (reads ?id= from URL)
│   ├── about.html              # Brand story, values, team, stats
│   └── contact.html            # Contact form + concierge info + map
├── css/
│   ├── style.css               # Design system: variables, layout, components
│   ├── cars.css                # Cars listing + car details specific styles
│   ├── responsive.css          # Breakpoints for laptop / tablet / mobile
│   └── animations.css          # Keyframes & reveal/hover utility classes
├── js/
│   ├── app.js                  # Global logic: nav, modals, toasts, wishlist, loader
│   ├── cars.js                 # Car inventory data + helper utilities
│   ├── filters.js              # Cars page filter + sort engine
│   ├── search.js                # Live debounced keyword search
│   └── animations.js           # GSAP hero reveal, scroll reveals, counters
├── assets/
│   ├── images/                 # (Reserved — imagery is served via CDN URLs)
│   ├── cars/                   # (Reserved for local car photography)
│   └── icons/                  # (Reserved — icons rendered via Lucide CDN)
└── README.md
```

---

## ✨ Features

- **Luxury, editorial design** — soft shadows, generous spacing, Fraunces + Inter type pairing, gold accent (`#D4AF37`) on a neutral off-white canvas.
- **Realistic inventory** — BMW M4 Competition, Mercedes-AMG GT, Audi RS7 Sportback, Porsche 911 Carrera, Range Rover Sport, Tesla Model S Plaid, Bentley Continental GT, Lamborghini Huracán EVO — each with real specs, features and pricing.
- **Home page** — cinematic hero with GSAP reveal, live search bar, brand marquee, featured fleet, signature collection banner, "Why Choose Us", Swiper testimonial carousel, accordion FAQ, newsletter capture.
- **Cars page** — live keyword search, brand/category/transmission/fuel/seats checkboxes, price range slider, sort by price/rating/name, responsive grid, empty-state handling, mobile filter drawer.
- **Car details page** — dynamic image gallery, tabbed specs/features/overview, sticky booking sidebar with live price calculation, related vehicles.
- **Wishlist** — persisted in `localStorage`, live counter badge in the header, heart micro-interaction.
- **Quick View modal** — instant vehicle preview without leaving the grid.
- **Booking modal / sidebar** — frontend-simulated reservation flow with date-based total calculation and confirmation toast.
- **Toast notification system** — success/error toasts for wishlist, booking, newsletter and contact actions.
- **Motion** — GSAP scroll reveals, hero timeline animation, animated stat counters, card hover lift, image zoom on hover, page loader.
- **Fully responsive** — tested across desktop, laptop, tablet and mobile breakpoints with no broken layouts.

---

## 🎨 Design Tokens

| Token       | Value      |
|-------------|------------|
| Background  | `#F7F7F7`  |
| Card        | `#FFFFFF`  |
| Primary     | `#111111`  |
| Accent      | `#D4AF37`  |
| Border      | `#E5E7EB`  |
| Text        | `#1A1A1A`  |
| Secondary   | `#6B7280`  |

---

## 🛠 Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript (ES6)
- [GSAP](https://gsap.com/) + ScrollTrigger — animation
- [Swiper.js](https://swiperjs.com/) — testimonial carousel
- [Lucide Icons](https://lucide.dev/) — iconography
- Google Fonts: Fraunces (display) + Inter (body)

No React, Vue, Angular, Bootstrap, Tailwind, Node.js, npm, Vite or Webpack are used anywhere in this project.

---

## 📌 Notes

- All car photography is sourced from royalty-free stock providers and served via CDN URLs — no local binaries are required to run the project.
- Wishlist and any "booked" state are simulated using `localStorage`; clearing your browser storage will reset them.
- This project is intended as a design/frontend portfolio piece and is not connected to any real payment or booking system.
