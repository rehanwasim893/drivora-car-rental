/* =========================================================
   DRIVORA™ — search.js
   Live keyword search used on the Cars listing page.
   Debounced input listener that updates FilterState.query
   (declared in filters.js) and re-renders the grid.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector("#carsSearchInput");
  if (!input) return;

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      FilterState.query = input.value.trim();
      renderCarsGrid();
    }, 220);
  });

  // Allow Enter key to submit instantly without waiting for debounce
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      clearTimeout(debounceTimer);
      FilterState.query = input.value.trim();
      renderCarsGrid();
    }
  });

  const clearBtn = document.querySelector("#clearSearch");
  clearBtn?.addEventListener("click", () => {
    input.value = "";
    FilterState.query = "";
    renderCarsGrid();
    input.focus();
  });
});
