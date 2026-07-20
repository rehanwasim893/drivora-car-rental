/* =========================================================
   DRIVORA™ — filters.js
   Powers the Cars listing page: brand/category/transmission/
   fuel/seats/price filters, sorting, and grid rendering.
   Works together with js/search.js (live keyword search).
   ========================================================= */

const FilterState = {
  query: "",
  brands: new Set(),
  categories: new Set(),
  transmissions: new Set(),
  fuels: new Set(),
  seats: new Set(),
  maxPrice: 1000,
  sort: "recommended"
};

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#carsGrid");
  if (!grid) return; // Not on the cars page

  applyUrlParams();
  buildFilterOptions();
  bindFilterEvents();
  bindMobileFilterToggle();
  renderCarsGrid();
});

/* Read ?q= and ?category= from URL (set by home hero search) */
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  const category = params.get("category");
  if (q) FilterState.query = q;
  if (category) FilterState.categories.add(category);
}

/* Dynamically build the sidebar checkbox lists from the CARS dataset */
function buildFilterOptions() {
  const brandCounts = countBy("brand");
  const categoryCounts = countBy("category");
  const transmissionCounts = countBy("transmission");
  const fuelCounts = countBy("fuel");
  const seatCounts = countBy("seats");

  renderCheckboxGroup("#brandFilters", brandCounts, "brands");
  renderCheckboxGroup("#categoryFilters", categoryCounts, "categories");
  renderCheckboxGroup("#transmissionFilters", transmissionCounts, "transmissions");
  renderCheckboxGroup("#fuelFilters", fuelCounts, "fuels");
  renderCheckboxGroup("#seatFilters", seatCounts, "seats", val => `${val} Seats`);

  // Sync checkbox UI with any state pulled from URL params
  document.querySelectorAll("#categoryFilters input").forEach(input => {
    if (FilterState.categories.has(input.value)) input.checked = true;
  });

  const searchInput = document.querySelector("#carsSearchInput");
  if (searchInput && FilterState.query) searchInput.value = FilterState.query;

  if (window.lucide) lucide.createIcons();
}

function countBy(field) {
  const map = {};
  CARS.forEach(car => { map[car[field]] = (map[car[field]] || 0) + 1; });
  return map;
}

function renderCheckboxGroup(selector, counts, stateKey, labelFn) {
  const wrap = document.querySelector(selector);
  if (!wrap) return;
  wrap.innerHTML = Object.keys(counts).sort().map(value => `
    <label class="checkbox-row">
      <input type="checkbox" value="${value}" data-filter="${stateKey}">
      <span class="box"><i data-lucide="check"></i></span>
      ${labelFn ? labelFn(value) : value}
      <span class="count">${counts[value]}</span>
    </label>
  `).join("");
}

/* Attach change listeners to all dynamically built filter inputs */
function bindFilterEvents() {
  document.body.addEventListener("change", e => {
    const input = e.target;
    if (input.matches("[data-filter]")) {
      const set = FilterState[input.dataset.filter];
      if (input.checked) set.add(input.value);
      else set.delete(input.value);
      renderCarsGrid();
    }
    if (input.id === "priceRange") {
      FilterState.maxPrice = Number(input.value);
      document.querySelector("#priceRangeValue").textContent = formatPrice(FilterState.maxPrice);
      renderCarsGrid();
    }
    if (input.id === "sortSelect") {
      FilterState.sort = input.value;
      renderCarsGrid();
    }
  });

  document.querySelector("#resetFilters")?.addEventListener("click", e => {
    e.preventDefault();
    FilterState.query = "";
    FilterState.brands.clear();
    FilterState.categories.clear();
    FilterState.transmissions.clear();
    FilterState.fuels.clear();
    FilterState.seats.clear();
    FilterState.maxPrice = 1000;
    document.querySelectorAll('[data-filter]').forEach(cb => cb.checked = false);
    const range = document.querySelector("#priceRange");
    if (range) { range.value = 1000; document.querySelector("#priceRangeValue").textContent = formatPrice(1000); }
    const search = document.querySelector("#carsSearchInput");
    if (search) search.value = "";
    renderCarsGrid();
    showToast("Filters reset");
  });
}

function bindMobileFilterToggle() {
  const toggle = document.querySelector("#mobileFilterToggle");
  const sidebar = document.querySelector(".filters-sidebar");
  if (!toggle || !sidebar) return;
  toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
}

/* Core filter + sort pipeline */
function getFilteredCars() {
  let result = CARS.filter(car => {
    const matchesQuery = !FilterState.query ||
      car.name.toLowerCase().includes(FilterState.query.toLowerCase()) ||
      car.brand.toLowerCase().includes(FilterState.query.toLowerCase()) ||
      car.category.toLowerCase().includes(FilterState.query.toLowerCase());

    const matchesBrand = FilterState.brands.size === 0 || FilterState.brands.has(car.brand);
    const matchesCategory = FilterState.categories.size === 0 || FilterState.categories.has(car.category);
    const matchesTransmission = FilterState.transmissions.size === 0 || FilterState.transmissions.has(car.transmission);
    const matchesFuel = FilterState.fuels.size === 0 || FilterState.fuels.has(car.fuel);
    const matchesSeats = FilterState.seats.size === 0 || FilterState.seats.has(String(car.seats));
    const matchesPrice = car.price <= FilterState.maxPrice;

    return matchesQuery && matchesBrand && matchesCategory && matchesTransmission && matchesFuel && matchesSeats && matchesPrice;
  });

  switch (FilterState.sort) {
    case "price-asc": result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "rating-desc": result.sort((a, b) => b.rating - a.rating); break;
    case "name-asc": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: break; // "recommended" preserves dataset order
  }
  return result;
}

/* Render the responsive car grid + result count + empty state */
function renderCarsGrid() {
  const grid = document.querySelector("#carsGrid");
  const countEl = document.querySelector("#resultsCount");
  if (!grid) return;

  const filtered = getFilteredCars();

  if (countEl) countEl.innerHTML = `<strong>${filtered.length}</strong> car${filtered.length !== 1 ? "s" : ""} found`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i data-lucide="search-x"></i>
        <h3>No vehicles match your search</h3>
        <p>Try adjusting or resetting your filters to see more results.</p>
      </div>`;
  } else {
    grid.innerHTML = filtered.map(buildCarCardHTML).join("");
  }

  if (window.lucide) lucide.createIcons();
  if (window.animateCardsIn) animateCardsIn(grid);
  updateWishlistCount();
}
