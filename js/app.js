/* =========================================================
   DRIVORA™ — app.js
   Global app logic shared across every page:
   header scroll state, mobile nav, page loader, toasts,
   wishlist counter, quick-view + booking modals, FAQ, newsletter,
   featured cars / brand rendering for the Home page.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initLucideIcons();
  initPageLoader();
  initHeaderScroll();
  initMobileNav();
  initBackToTop();
  updateWishlistCount();
  initFAQ();
  initNewsletter();
  initModals();
  initQuickView();
  initHeroSearch();
  renderFeaturedCars();
  renderBrandMarquee();
  markActiveNav();
});

/* ------------------------------- Icons -------------------------------- */
function initLucideIcons() {
  if (window.lucide) lucide.createIcons();
}

/* ---------------------------- Page Loader ------------------------------ */
function initPageLoader() {
  const loader = document.querySelector(".page-loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 500);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => loader.classList.add("hidden"), 2200);
}

/* --------------------------- Header on scroll --------------------------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const toggle = () => {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  toggle();
  window.addEventListener("scroll", toggle);
}

/* ------------------------------- Mobile Nav ------------------------------ */
function initMobileNav() {
  const btn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const overlay = document.querySelector(".nav-overlay");
  if (!btn || !nav) return;
  const close = () => { nav.classList.remove("open"); overlay?.classList.remove("open"); };
  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
    overlay?.classList.toggle("open");
  });
  overlay?.addEventListener("click", close);
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
}

/* Highlight current page link in nav */
function markActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-nav]").forEach(a => {
    if (a.dataset.nav === path) a.classList.add("active");
  });
}

/* -------------------------------- Back to top ----------------------------- */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------------------------- Toasts --------------------------------- */
function showToast(message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast" + (type === "error" ? " toast-error" : "");
  const icon = type === "error" ? "alert-circle" : "check-circle-2";
  toast.innerHTML = `<i data-lucide="${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 3200);
}
window.showToast = showToast;

/* -------------------------------- Wishlist ---------------------------------- */
function updateWishlistCount() {
  const badge = document.querySelector(".wishlist-count");
  if (!badge) return;
  const count = getWishlist().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}
window.updateWishlistCount = updateWishlistCount;

function handleWishlistClick(btn, id) {
  const added = toggleWishlist(id);
  btn.classList.toggle("is-active", added);
  const icon = btn.querySelector("i");
  if (icon) { icon.classList.add("heart-pop"); setTimeout(() => icon.classList.remove("heart-pop"), 400); }
  updateWishlistCount();
  const car = getCarById(id);
  showToast(added ? `${car.name} added to wishlist` : `${car.name} removed from wishlist`, added ? "success" : "error");
}
window.handleWishlistClick = handleWishlistClick;

/* --------------------------------- FAQ Accordion ------------------------------ */
function initFAQ() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(other => {
        other.classList.remove("open");
        other.querySelector(".faq-answer").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* -------------------------------- Newsletter ----------------------------------- */
function initNewsletter() {
  const form = document.querySelector(".newsletter-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (!input.value || !input.value.includes("@")) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    showToast("You're subscribed! Welcome to DRIVORA™.");
    input.value = "";
  });
}

/* ---------------------------------- Modals -------------------------------------- */
function initModals() {
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", e => {
      if (e.target === overlay) closeModal(overlay);
    });
    overlay.querySelector(".modal-close")?.addEventListener("click", () => closeModal(overlay));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal-overlay.active").forEach(closeModal);
  });

  // Booking buttons anywhere with [data-book-id]
  document.body.addEventListener("click", e => {
    const bookBtn = e.target.closest("[data-book-id]");
    if (bookBtn) openBookingModal(bookBtn.dataset.bookId);
    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) handleWishlistClick(wishBtn, wishBtn.dataset.wishlistId);
  });
}

function openModal(overlay) {
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeModal(overlay) {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}
window.openModal = openModal;
window.closeModal = closeModal;

/* -------------------------------- Booking Modal ----------------------------------- */
function openBookingModal(id) {
  const car = getCarById(id);
  if (!car) return;
  if (!car.available) { showToast(`${car.name} is currently booked out`, "error"); return; }
  let overlay = document.querySelector("#bookingModal");
  if (!overlay) return;

  overlay.querySelector("[data-book-name]").textContent = car.name;
  overlay.querySelector("[data-book-price]").textContent = formatPrice(car.price) + " / day";
  overlay.querySelector("form").dataset.carId = car.id;

  const today = new Date().toISOString().split("T")[0];
  const pickup = overlay.querySelector("#pickupDate");
  const dropoff = overlay.querySelector("#dropoffDate");
  pickup.min = today;
  dropoff.min = today;

  updateBookingTotal(car);
  openModal(overlay);
}
window.openBookingModal = openBookingModal;

function updateBookingTotal(car) {
  const overlay = document.querySelector("#bookingModal");
  const pickup = overlay.querySelector("#pickupDate").value;
  const dropoff = overlay.querySelector("#dropoffDate").value;
  const totalEl = overlay.querySelector("[data-book-total]");
  let days = 1;
  if (pickup && dropoff) {
    const diff = (new Date(dropoff) - new Date(pickup)) / (1000 * 60 * 60 * 24);
    days = diff > 0 ? Math.ceil(diff) : 1;
  }
  totalEl.textContent = formatPrice(days * car.price) + ` (${days} day${days > 1 ? "s" : ""})`;
}

function initBookingFormEvents() {
  const overlay = document.querySelector("#bookingModal");
  if (!overlay) return;
  const form = overlay.querySelector("form");
  ["pickupDate", "dropoffDate"].forEach(id => {
    overlay.querySelector("#" + id).addEventListener("change", () => {
      const car = getCarById(form.dataset.carId);
      if (car) updateBookingTotal(car);
    });
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const car = getCarById(form.dataset.carId);
    closeModal(overlay);
    form.reset();
    setTimeout(() => showToast(`Booking confirmed for ${car.name}! Check your email for details.`), 350);
  });
}

/* -------------------------------- Quick View Modal --------------------------------- */
function initQuickView() {
  document.body.addEventListener("click", e => {
    const btn = e.target.closest("[data-quickview-id]");
    if (!btn) return;
    openQuickView(btn.dataset.quickviewId);
  });
  initBookingFormEvents();
}

function openQuickView(id) {
  const car = getCarById(id);
  const overlay = document.querySelector("#quickViewModal");
  if (!car || !overlay) return;

  overlay.querySelector(".qv-media img").src = car.images[0];
  overlay.querySelector(".qv-media img").alt = car.name;
  overlay.querySelector("[data-qv-name]").textContent = car.name;
  overlay.querySelector("[data-qv-meta]").textContent = `${car.year} • ${car.category} • ${car.location}`;
  overlay.querySelector("[data-qv-rating]").innerHTML = buildStarRating(car.rating) + ` <span>${car.rating} (${car.reviews})</span>`;
  overlay.querySelector("[data-qv-desc]").textContent = car.description;
  overlay.querySelector("[data-qv-price]").innerHTML = `${formatPrice(car.price)} <small>/ day</small>`;

  const specsWrap = overlay.querySelector("[data-qv-specs]");
  specsWrap.innerHTML = `
    <span><i data-lucide="gauge"></i>${car.specs.power}</span>
    <span><i data-lucide="users"></i>${car.seats} Seats</span>
    <span><i data-lucide="cog"></i>${car.transmission}</span>
    <span><i data-lucide="fuel"></i>${car.fuel}</span>
  `;

  const bookBtn = overlay.querySelector("[data-qv-book]");
  bookBtn.dataset.bookId = car.id;
  bookBtn.disabled = !car.available;
  bookBtn.textContent = car.available ? "Book Now" : "Currently Unavailable";

  const wishBtn = overlay.querySelector("[data-qv-wishlist]");
  wishBtn.dataset.wishlistId = car.id;
  wishBtn.classList.toggle("is-active", isWishlisted(car.id));

  const detailsLink = overlay.querySelector("[data-qv-details]");
  detailsLink.href = `${ROOT}pages/car-details.html?id=${car.id}`;

  if (window.lucide) lucide.createIcons();
  openModal(overlay);
}
window.openQuickView = openQuickView;

/* ------------------------------- Hero Search (Home) ---------------------------------- */
function initHeroSearch() {
  const form = document.querySelector(".hero-search");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const keyword = form.querySelector("#heroKeyword")?.value || "";
    const category = form.querySelector("#heroCategory")?.value || "";
    const params = new URLSearchParams();
    if (keyword) params.set("q", keyword);
    if (category) params.set("category", category);
    window.location.href = `${ROOT}pages/cars.html${params.toString() ? "?" + params.toString() : ""}`;
  });
}

/* -------------------------------- Featured Cars (Home) -------------------------------- */
function buildCarCardHTML(car) {
  const wishActive = isWishlisted(car.id) ? "is-active" : "";
  return `
  <article class="car-card reveal-up" data-stagger>
    <div class="car-media">
      <a href="${ROOT}pages/car-details.html?id=${car.id}">
        <img src="${car.images[0]}" alt="${car.name}" loading="lazy">
      </a>
      <span class="car-badge ${car.available ? "" : "unavailable"}">${car.available ? "Available Now" : "Booked"}</span>
      <div class="car-media-actions">
        <button class="icon-btn ${wishActive}" data-wishlist-id="${car.id}" aria-label="Add to wishlist"><i data-lucide="heart"></i></button>
        <button class="icon-btn" data-quickview-id="${car.id}" aria-label="Quick view"><i data-lucide="eye"></i></button>
      </div>
    </div>
    <div class="car-body">
      <div class="car-title-row">
        <div>
          <h3 class="car-name">${car.name}</h3>
          <div class="car-meta">${car.category} • ${car.year}</div>
        </div>
        <div class="car-rating"><i data-lucide="star"></i>${car.rating}</div>
      </div>
      <div class="car-specs">
        <span><i data-lucide="gauge"></i>${car.specs.power}</span>
        <span><i data-lucide="users"></i>${car.seats} Seats</span>
        <span><i data-lucide="cog"></i>${car.transmission}</span>
      </div>
      <div class="car-footer">
        <div class="car-price">${formatPrice(car.price)} <small>/ day</small></div>
        <button class="btn btn-primary btn-sm" data-book-id="${car.id}" ${car.available ? "" : "disabled"}>Book Now</button>
      </div>
    </div>
  </article>`;
}
window.buildCarCardHTML = buildCarCardHTML;

function renderFeaturedCars() {
  const grid = document.querySelector("#featuredCarsGrid");
  if (!grid) return;
  const featured = CARS.slice(0, 6);
  grid.innerHTML = featured.map(buildCarCardHTML).join("");
  if (window.lucide) lucide.createIcons();
  if (window.animateCardsIn) animateCardsIn(grid);
}

/* -------------------------------- Brand Marquee (Home) ---------------------------------- */
function renderBrandMarquee() {
  const track = document.querySelector("#brandMarquee");
  if (!track) return;
  const items = BRANDS.map(b => `<span><i data-lucide="${b.icon}"></i>${b.name}</span>`).join("");
  track.innerHTML = `<div class="marquee-track">${items}</div><div class="marquee-track" aria-hidden="true">${items}</div>`;
  if (window.lucide) lucide.createIcons();
}
