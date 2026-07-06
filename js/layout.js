/* ==========================================================================
   Global Class 1 Supply LLC — Shared header & footer
   Rendered client-side so every page stays in sync automatically.
   Place <div id="header-root"></div> right after <body> and
   <div id="footer-root"></div> right before the closing </body>.
   ========================================================================== */

(function () {
  "use strict";

  var C = window.SITE.COMPANY;

  function headerHTML() {
    return (
      '<header class="site-header">' +
      '<div class="container">' +
      '<a href="index.html" class="logo-lockup">' +
      '<img src="images/brand/logo-emblem.png" alt="' +
      C.name +
      ' emblem" />' +
      '<span class="logo-lockup__word">GLOBAL CLASS 1 SUPPLY</span>' +
      "</a>" +
      '<nav class="nav-links" aria-label="Primary">' +
      '<a href="index.html" data-nav="home">Home</a>' +
      '<a href="catalog.html" data-nav="catalog">Catalog</a>' +
      '<a href="about.html" data-nav="about">About Us</a>' +
      '<a href="contact.html" data-nav="contact">Contact</a>' +
      "</nav>" +
      '<div class="header-actions">' +
      '<a href="#" class="btn btn--primary" data-whatsapp="Hello! I would like to request a quote from Global Class 1 Supply.">' +
      '<span class="material-symbols-rounded" aria-hidden="true">chat</span>' +
      "<span>WhatsApp</span>" +
      "</a>" +
      '<button type="button" class="nav-toggle" aria-label="Open menu" aria-expanded="false">' +
      '<span class="material-symbols-rounded" aria-hidden="true">menu</span>' +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="mobile-nav" id="mobile-nav">' +
      '<a href="index.html" data-nav="home">Home</a>' +
      '<a href="catalog.html" data-nav="catalog">Catalog</a>' +
      '<a href="about.html" data-nav="about">About Us</a>' +
      '<a href="contact.html" data-nav="contact">Contact</a>' +
      '<a href="#" class="btn btn--primary btn--block" data-whatsapp="Hello! I would like to request a quote from Global Class 1 Supply.">' +
      '<span class="material-symbols-rounded" aria-hidden="true">chat</span>' +
      "<span>Chat on WhatsApp</span>" +
      "</a>" +
      "</div>" +
      "</header>"
    );
  }

  function footerHTML() {
    return (
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-top">' +
      '<div class="footer-brand">' +
      '<a href="index.html" class="logo-lockup">' +
      '<img src="images/brand/logo-emblem.png" alt="' +
      C.name +
      ' emblem" />' +
      '<span class="logo-lockup__word">GLOBAL CLASS 1 SUPPLY</span>' +
      "</a>" +
      '<p class="footer-tagline">Certified Class 1 medical and funeral supplies, exported from our Miami hub to healthcare and funeral service providers across Latin America.</p>' +
      "</div>" +
      '<div class="footer-links">' +
      '<div class="footer-col">' +
      '<span class="footer-col__title">Company</span>' +
      '<a href="index.html">Home</a>' +
      '<a href="catalog.html">Catalog</a>' +
      '<a href="about.html">About Us</a>' +
      '<a href="contact.html">Contact</a>' +
      "</div>" +
      '<div class="footer-col">' +
      '<span class="footer-col__title">Divisions</span>' +
      '<a href="catalog.html?division=medical">Medical</a>' +
      '<a href="catalog.html?division=funeral">Funeral</a>' +
      "</div>" +
      '<div class="footer-col">' +
      '<span class="footer-col__title">Get in touch</span>' +
      '<p>' +
      C.phoneDisplay +
      "</p>" +
      '<p>' +
      C.email +
      "</p>" +
      '<p>' +
      C.addressLines.join("<br>") +
      "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="footer-divider"></div>' +
      '<div class="footer-bottom">' +
      '<span>© <span data-year></span> ' +
      C.name +
      '. All rights reserved.</span>' +
      '<span>Authorized Class 1 Supplier · Export Compliant</span>' +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    var headerRoot = document.getElementById("header-root");
    var footerRoot = document.getElementById("footer-root");
    if (headerRoot) headerRoot.innerHTML = headerHTML();
    if (footerRoot) footerRoot.innerHTML = footerHTML();

    var event = new CustomEvent("layout:ready");
    document.dispatchEvent(event);
  });
})();
