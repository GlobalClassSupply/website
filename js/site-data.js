/* ==========================================================================
   Global Class 1 Supply LLC — Site data
   Central place to edit company info, divisions and the product catalog.
   NOTE: the product list is TENTATIVE per the client — distributor access
   was pending at launch time. Edit the PRODUCTS array below as the real
   catalog is confirmed; every page reads from this single source.
   ========================================================================== */

(function (global) {
  "use strict";

  var COMPANY = {
    name: "Global Class 1 Supply LLC",
    phoneDisplay: "+1 (728) 500 8681",
    phoneWhatsApp: "17285008681", // digits only, with country code, no + or spaces
    email: "sales@globalclass1supply.com",
    addressLines: ["1918 Harrison St Ste 213", "Hollywood, FL 33020-7822"],
    addressShort: "Hollywood, Florida, USA",
    hours: "Mon to Fri, 9:00am to 6:00pm EST",
  };

  var DIVISIONS = [
    {
      id: "medical",
      label: "Medical Division",
      icon: "medical_services",
      shortDesc:
        "Barrier protection, wound care and disinfection — gloves, masks, gauze, bandages and antiseptic solutions.",
      pageDesc:
        "High-rotation Class 1 medical consumables for clinics, hospitals and distributors: barrier protection, wound care and hygiene & disinfection supplies, all export-ready from Miami.",
    },
    {
      id: "funeral",
      label: "Funeral & Crematory Division",
      icon: "health_and_safety",
      shortDesc:
        "Preparation supplies, staff biosafety and identification products handled with dignity and Class 1 standards.",
      pageDesc:
        "Specialized supplies for funeral homes and crematories: preparation-room consumables, personnel protection and identification & security products — every item handled with the dignity this sector requires.",
    },
  ];

  var PRODUCTS = [
    {
      id: "nitrile-vinyl-gloves",
      division: "medical",
      categoryLabel: "MEDICAL · BARRIER PROTECTION",
      title: "Nitrile & Vinyl Examination Gloves",
      tagline: "Powder-free, FDA-compliant nitrile and vinyl gloves for barrier protection.",
      description:
        "Our nitrile and vinyl examination gloves are manufactured to meet the demands of modern clinical practice. The powder-free, latex-free formulation reduces the risk of allergic reactions while delivering dependable barrier protection.",
      description2:
        "Each glove offers high tactile sensitivity and puncture resistance, making them suitable for examinations, procedures and general handling. Sourced from certified manufacturers and stocked in our Miami hub for fast dispatch across Latin America.",
      icon: "back_hand",
      image: "images/products/gloves-nitrile.jpg",
      gallery: ["images/products/gloves-nitrile.jpg", "images/products/caps-gowns.jpg", "images/products/gauze.jpg"],
      features: [
        "Powder-free, latex-free nitrile and vinyl material",
        "FDA-compliant and Class 1 certified",
        "Available in sizes S, M, L and XL",
        "100 units per box · 10 boxes per case",
      ],
      specs: [
        { k: "Material", v: "Nitrile, vinyl & latex-free" },
        { k: "Sterility", v: "Non-sterile" },
        { k: "Sizes", v: "S / M / L / XL" },
        { k: "Packaging", v: "100 per box · 10 boxes/case" },
        { k: "Certification", v: "FDA Class 1" },
        { k: "Shelf life", v: "5 years" },
      ],
    },
    {
      id: "tri-layer-masks",
      division: "medical",
      categoryLabel: "MEDICAL · BARRIER PROTECTION",
      title: "Tri-Layer Surgical Masks",
      tagline: "3-layer disposable masks with high filtration for everyday barrier protection.",
      description:
        "Tri-layer disposable face masks combining a melt-blown filter core with soft, breathable outer layers. Designed for extended wear in clinical and laboratory environments without sacrificing comfort.",
      description2:
        "Adjustable nose bridge and soft ear loops ensure a secure, comfortable fit for long shifts. Supplied in bulk cartons and stocked in Miami for fast, reliable export across Latin America.",
      icon: "masks",
      image: "images/products/masks.jpg",
      gallery: ["images/products/masks.jpg", "images/products/gloves-nitrile.jpg", "images/products/gauze.jpg"],
      features: [
        "3-ply melt-blown filtration",
        "Adjustable nose bridge, soft ear loops",
        "Latex-free, fluid-resistant outer layer",
        "50 units per box · 40 boxes per case",
      ],
      specs: [
        { k: "Material", v: "Non-woven polypropylene, 3-ply" },
        { k: "Filtration", v: "BFE ≥ 95%" },
        { k: "Sizes", v: "Standard adult" },
        { k: "Packaging", v: "50 per box · 40 boxes/case" },
        { k: "Certification", v: "FDA Class 1" },
        { k: "Shelf life", v: "3 years" },
      ],
    },
    {
      id: "caps-gowns",
      division: "medical",
      categoryLabel: "MEDICAL · BARRIER PROTECTION",
      title: "Disposable Caps & Gowns",
      tagline: "Lightweight bouffant caps and fluid-resistant gowns for clinical staff.",
      description:
        "Breathable, single-use bouffant caps paired with lightweight, fluid-resistant gowns for staff working in clinical and laboratory settings. A cost-effective way to standardize hygiene protocols across a facility.",
      description2:
        "Elastic-edge caps provide full hair coverage without slipping, while gowns feature reinforced seams and secure back closures. Sourced from certified manufacturers and shipped from our Miami hub.",
      icon: "checkroom",
      image: "images/products/caps-gowns.jpg",
      gallery: ["images/products/caps-gowns.jpg", "images/products/masks.jpg", "images/products/gloves-nitrile.jpg"],
      features: [
        "Breathable non-woven fabric",
        "Elastic-edge caps, full hair coverage",
        "Fluid-resistant gowns with secure closures",
        "Bulk cartons, custom counts on request",
      ],
      specs: [
        { k: "Material", v: "Non-woven polypropylene" },
        { k: "Cap style", v: "Bouffant, elastic edge" },
        { k: "Gown style", v: "Knee-length, tie-back" },
        { k: "Sizes", v: "Universal / XL on request" },
        { k: "Certification", v: "FDA Class 1" },
        { k: "Shelf life", v: "3 years" },
      ],
    },
    {
      id: "gauze-bandages-tape",
      division: "medical",
      categoryLabel: "MEDICAL · WOUND CARE",
      title: "Sterile Gauze, Bandages & Medical Tape",
      tagline: "Absorbent sterile and non-sterile cotton gauze, elastic bandages and adhesive tape.",
      description:
        "A complete wound-care line covering sterile and non-sterile cotton gauze pads, elastic compression bandages and hypoallergenic adhesive medical tape — everything a clinic needs for everyday dressing and first aid.",
      description2:
        "High absorbency and consistent weave ensure reliable performance, while individually wrapped sterile options simplify inventory for surgical and emergency use. Stocked in Miami for fast dispatch.",
      icon: "healing",
      image: "images/products/gauze.jpg",
      gallery: ["images/products/gauze.jpg", "images/products/antiseptic.jpg", "images/products/wipes.jpg"],
      features: [
        "Sterile and non-sterile options",
        "High-absorbency woven cotton",
        "Hypoallergenic adhesive tape included",
        "Bulk cartons, custom counts on request",
      ],
      specs: [
        { k: "Material", v: "100% cotton gauze" },
        { k: "Sterility", v: "Sterile & non-sterile SKUs" },
        { k: "Sizes", v: "2x2\" to 4x4\", rolls available" },
        { k: "Packaging", v: "Bulk cartons, custom counts" },
        { k: "Certification", v: "FDA Class 1" },
        { k: "Shelf life", v: "5 years" },
      ],
    },
    {
      id: "antiseptic-disinfection",
      division: "medical",
      categoryLabel: "MEDICAL · HYGIENE & DISINFECTION",
      title: "Antiseptic Solutions & Antibacterial Wipes",
      tagline: "Hospital-grade antiseptics and antibacterial wipes for skin prep and surface disinfection.",
      description:
        "Hospital-grade antiseptic solutions for skin preparation paired with antibacterial wet wipes and surface protectors, formulated to meet clinical disinfection standards without harsh residue.",
      description2:
        "Suitable for pre-procedure skin prep, surface disinfection and general hygiene protocols across medical and laboratory environments. Bottled and packaged for reliable export from our Miami hub.",
      icon: "sanitizer",
      image: "images/products/antiseptic.jpg",
      gallery: ["images/products/antiseptic.jpg", "images/products/wipes.jpg", "images/products/gauze.jpg"],
      features: [
        "Hospital-grade antiseptic formulation",
        "Antibacterial wipes for surfaces and hands",
        "Fast-drying, low-residue solutions",
        "Bulk bottles and dispenser packs available",
      ],
      specs: [
        { k: "Format", v: "Solutions, sprays & wet wipes" },
        { k: "Active use", v: "Skin prep & surface disinfection" },
        { k: "Packaging", v: "500ml / 1L bottles, wipe canisters" },
        { k: "Certification", v: "FDA Class 1" },
        { k: "Shelf life", v: "2 years" },
      ],
    },
    {
      id: "absorbent-cotton-transfer-sheets",
      division: "funeral",
      categoryLabel: "FUNERAL · PREPARATION SUPPLIES",
      title: "Absorbent Cotton & Transfer Sheets",
      tagline: "High-absorbency cotton rolls and transfer sheets for preparation-room use.",
      description:
        "High-absorbency cotton rolls and non-woven transfer sheets designed for preparation-room use, handled and packaged with the dignity and care this work requires.",
      description2:
        "Consistent, reliable absorbency for preparation and transfer procedures. Every batch is inspected before it leaves our Miami hub and, where applicable, classified as Class 1 to simplify export paperwork.",
      icon: "layers",
      image: "images/products/absorbent-cotton-sheets.jpg",
      gallery: [
        "images/products/absorbent-cotton-sheets.jpg",
        "images/products/biosafety-coveralls.jpg",
      ],
      features: [
        "High-absorbency cotton rolls",
        "Non-woven transfer / preparation sheets",
        "Consistent batch quality control",
        "Bulk cartons, custom counts on request",
      ],
      specs: [
        { k: "Material", v: "100% absorbent cotton, non-woven sheets" },
        { k: "Use", v: "Preparation & transfer procedures" },
        { k: "Packaging", v: "Bulk rolls / sheet stacks" },
        { k: "Classification", v: "Class 1 where applicable" },
        { k: "Shelf life", v: "5 years" },
      ],
    },
    {
      id: "biosafety-coveralls",
      division: "funeral",
      categoryLabel: "FUNERAL · PERSONNEL PROTECTION",
      title: "Biosafety Coveralls",
      tagline: "Full-body protective coveralls with hood for funeral and crematory personnel.",
      description:
        "Full-body biosafety coveralls with an attached hood, engineered to give funeral home and crematory staff reliable protection during preparation procedures.",
      description2:
        "Breathable yet fluid-resistant material with elastic cuffs, ankles and hood for a secure seal. Individually packaged for hygienic storage and stocked in Miami for fast dispatch.",
      icon: "health_and_safety",
      image: "images/products/biosafety-coveralls.jpg",
      gallery: [
        "images/products/biosafety-coveralls.jpg",
        "images/products/heavy-duty-gloves-respirator.jpg",
      ],
      features: [
        "Full-body coverage with attached hood",
        "Fluid-resistant, breathable non-woven fabric",
        "Elastic cuffs, ankles and hood for secure seal",
        "Individually packaged, sizes M to XXL",
      ],
      specs: [
        { k: "Material", v: "Non-woven microporous fabric" },
        { k: "Sizes", v: "M / L / XL / XXL" },
        { k: "Packaging", v: "Individually packed, bulk cartons" },
        { k: "Certification", v: "Class 1 personal protective equipment" },
        { k: "Shelf life", v: "5 years" },
      ],
    },
    {
      id: "heavy-duty-gloves-respirator",
      division: "funeral",
      categoryLabel: "FUNERAL · PERSONNEL PROTECTION",
      title: "Heavy-Duty Gloves & Filter Respirator Masks",
      tagline: "High-resistance gloves and specialized filter masks for lab and crematory staff.",
      description:
        "Heavy-duty, high-resistance gloves paired with specialized filter respirator masks, built for the demanding conditions of laboratory and crematory environments.",
      description2:
        "The reinforced glove material resists punctures and chemical exposure, while the respirator's replaceable filter cartridges provide dependable protection during extended shifts. Sourced from certified manufacturers.",
      icon: "engineering",
      image: "images/products/heavy-duty-gloves-respirator.jpg",
      gallery: [
        "images/products/heavy-duty-gloves-respirator.jpg",
        "images/products/biosafety-coveralls.jpg",
      ],
      features: [
        "Puncture- and chemical-resistant heavy-duty gloves",
        "Respirator with replaceable filter cartridges",
        "Reinforced cuffs for extended wear",
        "Bulk packaging, custom counts on request",
      ],
      specs: [
        { k: "Glove material", v: "Heavy-duty industrial rubber" },
        { k: "Respirator", v: "Half-mask, replaceable cartridges" },
        { k: "Sizes", v: "Universal, gloves L / XL" },
        { k: "Certification", v: "Class 1 personal protective equipment" },
        { k: "Shelf life", v: "5 years" },
      ],
    },
    {
      id: "body-transport-bags",
      division: "funeral",
      categoryLabel: "FUNERAL · IDENTIFICATION & SECURITY",
      title: "Body Transport Bags",
      tagline: "High-resistance transport bags in multiple gauges, handled with dignity and discretion.",
      description:
        "Heavy-duty body transport bags built for secure, dignified transfer, available in multiple gauges and resistance levels to match different transport and storage needs.",
      description2:
        "Reinforced seams, secure zippers and carry handles ensure safe handling throughout transport. Every order is packaged discreetly and shipped from our Miami hub across Latin America.",
      icon: "inventory_2",
      image: "images/products/body-transport-bags.jpg",
      gallery: ["images/products/body-transport-bags.jpg", "images/products/id-tags-seals.jpg"],
      features: [
        "Multiple gauges and resistance levels",
        "Reinforced seams and secure zippers",
        "Integrated carry handles",
        "Discreet packaging for transport",
      ],
      specs: [
        { k: "Material", v: "Heavy-duty vinyl, multiple gauges" },
        { k: "Closure", v: "Reinforced zipper" },
        { k: "Handles", v: "Integrated carry straps" },
        { k: "Classification", v: "Class 1 where applicable" },
        { k: "Packaging", v: "Individually packed, bulk cartons" },
      ],
    },
    {
      id: "id-tags-security-seals",
      division: "funeral",
      categoryLabel: "FUNERAL · IDENTIFICATION & SECURITY",
      title: "Identification Tags & Security Seals",
      tagline: "Reliable ID tags and tamper-evident security seals for chain-of-custody control.",
      description:
        "Durable identification tags and tamper-evident security seals designed to maintain a clear, verifiable chain of custody throughout preparation, transport and delivery.",
      description2:
        "Water-resistant tags and single-use plastic seals ensure records stay legible and tampering is immediately visible. Supplied in bulk rolls and packs, shipped from our Miami hub.",
      icon: "sell",
      image: "images/products/id-tags-seals.jpg",
      gallery: ["images/products/id-tags-seals.jpg", "images/products/body-transport-bags.jpg"],
      features: [
        "Water-resistant identification tags",
        "Tamper-evident, single-use security seals",
        "Sequential numbering available",
        "Bulk rolls and packs",
      ],
      specs: [
        { k: "Tag material", v: "Water-resistant card, string tie" },
        { k: "Seal type", v: "Single-use plastic pull-tight" },
        { k: "Numbering", v: "Sequential on request" },
        { k: "Packaging", v: "Rolls of 100 / packs of 50" },
      ],
    },
  ];

  function whatsappLink(message) {
    var base = "https://wa.me/" + COMPANY.phoneWhatsApp;
    if (message) {
      return base + "?text=" + encodeURIComponent(message);
    }
    return base;
  }

  function getProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function getDivision(id) {
    for (var i = 0; i < DIVISIONS.length; i++) {
      if (DIVISIONS[i].id === id) return DIVISIONS[i];
    }
    return null;
  }

  function relatedProducts(product, count) {
    count = count || 3;
    var sameDivision = PRODUCTS.filter(function (p) {
      return p.division === product.division && p.id !== product.id;
    });
    return sameDivision.slice(0, count);
  }

  global.SITE = {
    COMPANY: COMPANY,
    DIVISIONS: DIVISIONS,
    PRODUCTS: PRODUCTS,
    whatsappLink: whatsappLink,
    getProduct: getProduct,
    getDivision: getDivision,
    relatedProducts: relatedProducts,
  };
})(window);
