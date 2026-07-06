/* ==========================================================================
   Global Class 1 Supply LLC — Product detail page renderer
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var product = id ? window.SITE.getProduct(id) : null;

    if (!product) {
      renderNotFound();
      return;
    }

    document.title = product.title + " | Global Class 1 Supply LLC";
    var metaDesc = document.getElementById("page-description");
    if (metaDesc) metaDesc.setAttribute("content", product.tagline);

    renderProduct(product);
    if (window.wireWhatsAppLinks) window.wireWhatsAppLinks();
    wireGallery();
  });

  function renderNotFound() {
    var root = document.getElementById("product-root");
    root.innerHTML =
      '<div class="container" style="padding-top: 80px; padding-bottom: 80px; text-align:center;">' +
      '<h1 class="section-title" style="margin-bottom:12px;">Product not found</h1>' +
      '<p class="section-sub" style="margin: 0 auto 24px;">This item may have moved. Browse our full catalog instead.</p>' +
      '<a href="catalog.html" class="btn btn--primary" style="display:inline-flex;">View Catalog</a>' +
      "</div>";
  }

  function renderProduct(product) {
    var division = window.SITE.getDivision(product.division);
    var related = window.SITE.relatedProducts(product, 3);
    var root = document.getElementById("product-root");
    var quoteMsg = "Hello! I would like a quote for: " + product.title + ". Quantity needed: ";

    var gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

    root.innerHTML =
      '<section class="section--tight section--white">' +
      '<div class="container breadcrumb">' +
      '<a href="catalog.html">Catalog</a>' +
      '<span class="material-symbols-rounded" aria-hidden="true">chevron_right</span>' +
      '<a href="catalog.html?division=' +
      product.division +
      '">' +
      division.label.replace(" Division", "") +
      "</a>" +
      '<span class="material-symbols-rounded" aria-hidden="true">chevron_right</span>' +
      '<span class="is-current">' +
      product.title +
      "</span>" +
      "</div>" +
      "</section>" +
      '<section class="section--white">' +
      '<div class="container product-main">' +
      '<div class="gallery">' +
      '<div class="gallery__main"><img id="gallery-main-img" src="' +
      gallery[0] +
      '" alt="' +
      product.title +
      '" /></div>' +
      '<div class="gallery__thumbs">' +
      gallery
        .map(function (src, i) {
          return (
            '<button type="button" class="gallery__thumb' +
            (i === 0 ? " is-active" : "") +
            '" data-src="' +
            src +
            '"><img src="' +
            src +
            '" alt="" /></button>'
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<div class="product-info">' +
      '<span class="eyebrow">' +
      product.categoryLabel +
      "</span>" +
      '<h1 class="product-info__title">' +
      product.title +
      "</h1>" +
      '<p class="product-info__desc">' +
      product.description +
      "</p>" +
      '<div class="availability-badge">' +
      '<span class="material-symbols-rounded" aria-hidden="true">check_circle</span>' +
      "<span>In stock · Pricing on request</span>" +
      "</div>" +
      '<ul class="feature-list">' +
      product.features
        .map(function (f) {
          return (
            '<li><span class="material-symbols-rounded" aria-hidden="true">check</span><span>' + f + "</span></li>"
          );
        })
        .join("") +
      "</ul>" +
      '<div class="product-info__buttons">' +
      '<a href="#" class="btn btn--primary" data-whatsapp="' +
      quoteMsg +
      '">' +
      '<span class="material-symbols-rounded" aria-hidden="true">chat</span>' +
      "<span>Request a Quote</span>" +
      "</a>" +
      '<a href="catalog.html" class="btn btn--outline">' +
      '<span class="material-symbols-rounded" aria-hidden="true">arrow_back</span>' +
      "<span>Back to Catalog</span>" +
      "</a>" +
      "</div>" +
      '<div class="trust-row">' +
      '<div class="trust-row__item"><span class="material-symbols-rounded" aria-hidden="true">verified</span><span>FDA-Compliant</span></div>' +
      '<div class="trust-row__item"><span class="material-symbols-rounded" aria-hidden="true">local_shipping</span><span>Ships from Miami</span></div>' +
      '<div class="trust-row__item"><span class="material-symbols-rounded" aria-hidden="true">inventory_2</span><span>Bulk quantities</span></div>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="section--muted">' +
      '<div class="container details-section">' +
      '<div class="details-section__desc">' +
      "<h2>Product details</h2>" +
      "<p>" +
      product.description +
      "</p>" +
      "<p>" +
      product.description2 +
      "</p>" +
      "</div>" +
      '<div class="specs-card">' +
      '<div class="specs-card__head">Specifications</div>' +
      product.specs
        .map(function (s) {
          return (
            '<div class="specs-card__row"><span class="specs-card__key">' +
            s.k +
            '</span><span class="specs-card__value">' +
            s.v +
            "</span></div>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</section>" +
      (related.length
        ? '<section class="section--white related-section">' +
          '<div class="container related-section">' +
          "<h2>You may also need</h2>" +
          '<div class="grid grid--3">' +
          related.map(window.RENDER.productCardHTML).join("") +
          "</div>" +
          "</div>" +
          "</section>"
        : "") +
      '<section class="section--blue">' +
      '<div class="container cta-band">' +
      '<h2 class="cta-band__title">Ready to order this product?</h2>' +
      '<p class="cta-band__subtitle">Message us on WhatsApp with your required quantity for a fast quote.</p>' +
      '<div class="cta-band__buttons">' +
      '<a href="#" class="btn btn--white" data-whatsapp="' +
      quoteMsg +
      '">' +
      '<span class="material-symbols-rounded" aria-hidden="true">chat</span>' +
      "<span>Request a Quote on WhatsApp</span>" +
      "</a>" +
      "</div>" +
      "</div>" +
      "</section>";
  }

  function wireGallery() {
    var main = document.getElementById("gallery-main-img");
    var thumbs = document.querySelectorAll(".gallery__thumb");
    if (!main || !thumbs.length) return;
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        thumbs.forEach(function (t) {
          t.classList.remove("is-active");
        });
        thumb.classList.add("is-active");
        main.setAttribute("src", thumb.getAttribute("data-src"));
      });
    });
  }
})();
