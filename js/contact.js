/* ==========================================================================
   Global Class 1 Supply LLC — Contact page
   Fills in company details and turns the form into a WhatsApp handoff
   (the business has no backend/CRM yet, so WhatsApp is the source of truth).
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var C = window.SITE.COMPANY;

    setText("contact-whatsapp-desc", "Fastest replies for quotes and orders. " + C.phoneDisplay);
    setText("contact-email-desc", C.email + " — we reply within one business day.");
    setText("contact-call-desc", C.phoneDisplay + " — Mon to Fri, 9am to 6pm EST.");
    setText("contact-hours", C.hours);
    setText("contact-hub", C.addressShort);

    var emailCard = document.getElementById("contact-email-card");
    if (emailCard) emailCard.setAttribute("href", "mailto:" + C.email);

    var callCard = document.getElementById("contact-call-card");
    if (callCard) callCard.setAttribute("href", "tel:+" + C.phoneWhatsApp);

    wireForm();
  });

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function wireForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var company = form.company.value.trim();
      var message = form.message.value.trim();

      var lines = ["Hello! I'd like to request information from Global Class 1 Supply.", ""];
      lines.push("Name: " + name);
      lines.push("Email: " + email);
      if (company) lines.push("Company/facility: " + company);
      lines.push("");
      lines.push(message);

      window.open(window.SITE.whatsappLink(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
