/* =========================================================
   DRIVORA™ — animations.js
   GSAP powered motion: hero reveal, scroll reveals, counters,
   and helpers invoked by app.js / filters.js after dynamic
   content is injected into the DOM.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) return; // graceful fallback if CDN fails

  gsap.registerPlugin(ScrollTrigger);

  heroRevealAnimation();
  setupScrollReveals();
  animateStatCounters();
  setupCollectionParallax();
});

/* ------------------------------- Hero Reveal ----------------------------- */
function heroRevealAnimation() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.fromTo(".hero-bg", { scale: 1.18 }, { scale: 1.08, duration: 1.8 }, 0)
    .fromTo(".hero-tag", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.2)
    .fromTo(".hero h1", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.35)
    .fromTo(".hero p", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.55)
    .fromTo(".hero-actions", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.7)
    .fromTo(".hero-stats", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.85)
    .fromTo(".hero-search", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1);
}

/* ------------------------------ Scroll Reveals --------------------------- */
function setupScrollReveals() {
  const targets = document.querySelectorAll(
    ".section-head, .feature-card, .collection-banner, .faq-item, .newsletter, .testimonial-card, .car-details-grid > *"
  );
  targets.forEach((el, i) => {
    gsap.fromTo(el,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        delay: (i % 4) * 0.08,
        scrollTrigger: { trigger: el, start: "top 88%" }
      }
    );
  });
}

/* Called by app.js whenever car cards are (re)rendered dynamically,
   so newly injected .car-card elements still receive a reveal animation. */
function animateCardsIn(container) {
  if (!window.gsap) return;
  const cards = container.querySelectorAll(".car-card");
  gsap.fromTo(cards,
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.08 }
  );
}
window.animateCardsIn = animateCardsIn;

/* ------------------------------- Stat Counters ---------------------------- */
function animateStatCounters() {
  document.querySelectorAll("[data-counter]").forEach(el => {
    const end = parseInt(el.dataset.counter, 10);
    const suffix = el.dataset.suffix || "";
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: end,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString() + suffix; }
        });
      }
    });
  });
}

/* ------------------------------ Collection Parallax ------------------------ */
function setupCollectionParallax() {
  const banner = document.querySelector(".collection-banner");
  if (!banner) return;
  gsap.fromTo(banner, { backgroundPositionY: "0%" }, {
    backgroundPositionY: "20%",
    ease: "none",
    scrollTrigger: { trigger: banner, start: "top bottom", end: "bottom top", scrub: true }
  });
}
