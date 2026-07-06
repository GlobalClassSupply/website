/* ==========================================================================
   Global Class 1 Supply LLC — Catalog page (filter + search)
   ========================================================================== */

(function () {
  "use strict";

  var state = {
    filter: "all",
    query: "",
  };

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var division = params.get("division");
    if (division === "medical" || division === "funeral") {
      state.filter = division;
    }

    wireFilters();
    wireSearch();
    render();
  });

  function wireFilters() {
    var chips = document.querySelectorAll("#catalog-filters .filter-chip");
    chips.forEach(function (chip) {
      if (chip.getAttribute("data-filter") === state.filter) {
        chips.forEach(function (c) {
          c.classList.remove("is-active");
        });
        chip.classList.add("is-active");
      }
      chip.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.classList.remove("is-active");
        });
        chip.classList.add("is-active");
        state.filter = chip.getAttribute("data-filter");
        render();
      });
    });
  }

  function wireSearch() {
    var input = document.getElementById("catalog-search");
    if (!input) return;
    input.addEventListener("input", function () {
      state.query = input.value.trim().toLowerCase();
      render();
    });
  }

  function render() {
    var grid = document.getElementById("catalog-grid");
    if (!grid) return;

    var results = window.SITE.PRODUCTS.filter(function (p) {
      var matchesFilter = state.filter === "all" || p.division === state.filter;
      var matchesQuery =
        !state.query ||
        p.title.toLowerCase().indexOf(state.query) !== -1 ||
        p.tagline.toLowerCase().indexOf(state.query) !== -1 ||
        p.categoryLabel.toLowerCase().indexOf(state.query) !== -1;
      return matchesFilter && matchesQuery;
    });

    if (results.length === 0) {
      grid.innerHTML =
        '<p class="empty-state">No products match your search. Try a different term or <a href="#" data-whatsapp="Hello! I could not find a specific product in your catalog, could you help me?">ask us on WhatsApp</a>.</p>';
    } else {
      grid.innerHTML = results.map(window.RENDER.productCardHTML).join("");
    }

    if (window.wireWhatsAppLinks) window.wireWhatsAppLinks();
  }
})();
