/* ==========================================================================
   Global Class 1 Supply LLC — Shared site behavior
   Runs on every page: mobile nav, active link, WhatsApp link wiring, footer year.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    wireWhatsAppLinks();
    setActiveNavLink();
    setFooterYear();
    wireMobileNav();
    wireHeaderShadow();
  });

  function wireWhatsAppLinks() {
    var els = document.querySelectorAll("[data-whatsapp]:not([data-wa-wired])");
    els.forEach(function (el) {
      var message = el.getAttribute("data-whatsapp") || "";
      el.setAttribute("href", window.SITE.whatsappLink(message));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
      el.setAttribute("data-wa-wired", "true");
    });
  }

  // Exposed so pages that render product/inquiry buttons dynamically
  // (catalog filtering, product detail) can re-wire new links.
  window.wireWhatsAppLinks = wireWhatsAppLinks;

  function setActiveNavLink() {
    var page = document.body.getAttribute("data-page");
    if (!page) return;
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) {
        link.classList.add("is-active");
      }
    });
  }

  function setFooterYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  function wireMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.querySelector(".mobile-nav");
    if (!toggle || !panel) return;

    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      var icon = toggle.querySelector(".material-symbols-rounded");
      if (icon) icon.textContent = isOpen ? "close" : "menu";
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        var icon = toggle.querySelector(".material-symbols-rounded");
        if (icon) icon.textContent = "menu";
        document.body.style.overflow = "";
      });
    });
  }

  function wireHeaderShadow() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var apply = function () {
      if (window.scrollY > 4) {
        header.style.boxShadow = "0 4px 20px rgba(14, 42, 79, 0.18)";
      } else {
        header.style.boxShadow = "none";
      }
    };
    apply();
    window.addEventListener("scroll", apply, { passive: true });
  }
})();
