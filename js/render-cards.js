/* ==========================================================================
   Global Class 1 Supply LLC — Reusable card renderers
   Shared by the homepage, catalog and product-detail pages.
   ========================================================================== */

(function (global) {
  "use strict";

  function divisionCardHTML(division) {
    return (
      '<a class="card-value" href="catalog.html?division=' +
      division.id +
      '">' +
      '<div class="card-value__chip"><span class="material-symbols-rounded" aria-hidden="true">' +
      division.icon +
      "</span></div>" +
      '<h3 class="card-value__title">' +
      division.label +
      "</h3>" +
      '<p class="card-value__desc">' +
      division.shortDesc +
      "</p>" +
      "</a>"
    );
  }

  function productCardHTML(product) {
    var message = "Hello! I'm interested in: " + product.title + ". Could you send me pricing and availability?";
    return (
      '<article class="card-product">' +
      '<a href="product.html?id=' +
      product.id +
      '" class="card-product__image">' +
      '<img src="' +
      product.image +
      '" alt="' +
      product.title +
      '" />' +
      "</a>" +
      '<div class="card-product__body">' +
      '<span class="card-product__category">' +
      product.categoryLabel +
      "</span>" +
      '<h3 class="card-product__title"><a href="product.html?id=' +
      product.id +
      '">' +
      product.title +
      "</a></h3>" +
      '<p class="card-product__desc">' +
      product.tagline +
      "</p>" +
      '<div class="card-product__actions">' +
      '<a href="product.html?id=' +
      product.id +
      '" class="card-product__link">' +
      "<span>View details</span>" +
      '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
      "</a>" +
      '<a href="#" class="card-product__inquire" data-whatsapp="' +
      message +
      '">' +
      '<span class="material-symbols-rounded" aria-hidden="true">chat</span>' +
      "<span>Inquire</span>" +
      "</a>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  global.RENDER = {
    divisionCardHTML: divisionCardHTML,
    productCardHTML: productCardHTML,
  };
})(window);
