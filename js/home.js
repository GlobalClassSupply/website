/* ==========================================================================
   Global Class 1 Supply LLC — Homepage renderer
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    renderDivisions();
    renderFeatured();
  });

  function renderDivisions() {
    var grid = document.getElementById("division-grid");
    if (!grid) return;
    grid.innerHTML = window.SITE.DIVISIONS.map(window.RENDER.divisionCardHTML).join("");
  }

  function renderFeatured() {
    var grid = document.getElementById("featured-products");
    if (!grid) return;
    var products = window.SITE.PRODUCTS;
    var medical = products.filter(function (p) {
      return p.division === "medical";
    }).slice(0, 3);
    var funeral = products.filter(function (p) {
      return p.division === "funeral";
    }).slice(0, 3);
    var featured = medical.concat(funeral);
    grid.innerHTML = featured.map(window.RENDER.productCardHTML).join("");
  }
})();
