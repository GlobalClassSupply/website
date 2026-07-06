# Global Class 1 Supply LLC — Website

A static, no-build website implementing the approved `UI Design.pen` design, updated with the
client's two real business divisions (Medical and Funeral & Crematory), a tentative product
catalog, and their actual contact details.

## Tech stack

Plain HTML5 + CSS3 + vanilla JavaScript. No build step, no framework, no server required —
every page can be opened directly in a browser or hosted on any static host (Netlify, GitHub
Pages, cPanel, S3, etc.).

- **Fonts:** Inter (Google Fonts)
- **Icons:** Material Symbols Rounded (Google Fonts)
- **Images:** optimized local JPEGs — real stock photos for medical items, AI-generated
  product photography for funeral/crematory items that don't have an obvious stock photo
  (coveralls, transport bags, cotton/transfer sheets, gloves & respirator, ID tags & seals)

## Folder structure

```
website/
├── index.html          Homepage
├── catalog.html        Full product catalog (filter + search)
├── product.html         Product detail (?id=<product-id>, rendered dynamically)
├── about.html           About Us & Logistics
├── contact.html         Contact page (form + WhatsApp/email/phone)
├── robots.txt
├── sitemap.xml
├── css/
│   └── styles.css       Full design system: tokens, typography, components, responsive rules
├── js/
│   ├── site-data.js     ⭐ Company info + divisions + product catalog (single source of truth)
│   ├── layout.js        Renders the shared header & footer on every page
│   ├── render-cards.js  Shared HTML templates for product/division cards
│   ├── main.js          Mobile nav, active nav link, WhatsApp link wiring, footer year
│   ├── home.js           Homepage-specific rendering (divisions + featured products)
│   ├── catalog.js        Catalog filter + search logic
│   ├── product-detail.js Product detail page rendering + gallery
│   └── contact.js        Fills in contact info + turns the form into a WhatsApp handoff
└── images/
    ├── brand/           Logo, favicon, apple touch icon
    ├── hero/             Hero/about images
    └── products/         Product photography
```

## Editing the product catalog

**This is the most important file for ongoing maintenance:** `js/site-data.js`.

The client does not yet have the distributors' exact product list (pending access at time of
launch), so the current catalog is a **tentative but representative** set of 10 products (5
Medical, 5 Funeral & Crematory) built from the categories the client described. To update it:

1. Open `js/site-data.js`.
2. Edit the `PRODUCTS` array — each product is a plain object:
   ```js
   {
     id: "unique-slug",              // used in the URL: product.html?id=unique-slug
     division: "medical",             // "medical" or "funeral"
     categoryLabel: "MEDICAL · BARRIER PROTECTION",
     title: "Product Name",
     tagline: "One-line description for cards.",
     description: "First paragraph on the product page.",
     description2: "Second paragraph on the product page.",
     icon: "back_hand",                // any Material Symbols Rounded icon name
     image: "images/products/x.jpg",   // main image
     gallery: ["images/products/x.jpg", "..."], // thumbnails on the product page
     features: ["Bullet 1", "Bullet 2", ...],
     specs: [{ k: "Material", v: "..." }, ...],
   }
   ```
3. Save the file — every page (homepage featured products, catalog grid, product detail,
   related products) reads from this same array automatically. No other file needs to change.
4. To add/remove a division, edit the `DIVISIONS` array the same way.
5. Drop new product photos into `images/products/` (JPEG, ~900px wide, keep them under
   ~100KB for fast loading — see "Optimizing new images" below).

## Editing company info

Also in `js/site-data.js`, at the top:

```js
var COMPANY = {
  name: "Global Class 1 Supply LLC",
  phoneDisplay: "+1 (728) 500 8681",
  phoneWhatsApp: "17285008681", // digits only, no + or spaces — used to build wa.me links
  email: "sales@globalclass1supply.com",
  addressLines: ["1918 Harrison St Ste 213", "Hollywood, FL 33020-7822"],
  addressShort: "Hollywood, Florida, USA",
  hours: "Mon to Fri, 9:00am to 6:00pm EST",
};
```

Changing `phoneWhatsApp` updates every "Chat on WhatsApp" / "Inquire" / "Request a Quote"
button on the entire site — they all deep-link to `https://wa.me/<phoneWhatsApp>` with a
pre-filled message relevant to the page/product the visitor was viewing.

## How the WhatsApp integration works

The business currently has no backend or CRM, so every call-to-action on the site (header
button, hero buttons, product "Inquire", contact form, CTA bands) opens WhatsApp directly with
a pre-written message:

- Generic buttons → a general quote-request message.
- Product "Inquire" / "Request a Quote" → mentions the specific product by name.
- The Contact page **form** does not submit anywhere — on submit, JavaScript builds a message
  from the name/email/company/message fields and opens WhatsApp with it pre-filled
  (`js/contact.js`). This was a deliberate choice matching the approved design's "Send via
  WhatsApp" button and the client's preference for WhatsApp-first communication.

If the client later wants true form submission (e.g. emailing the form to an inbox), that
would require a small backend or a service like Formspree — happy to wire that in when needed.

## Running locally

No build step needed. Either:

- Double-click `index.html` to open it directly in a browser, or
- Serve the folder with any static server for a closer-to-production experience, e.g.:
  ```
  npx http-server website -p 8000
  # or
  python -m http.server 8000
  ```

## Optimizing new images

The `sharp` package used to prepare these images is already listed in the parent project's
`package.json`. To resize/compress a new image before adding it to `images/products/`:

```js
node -e "
const sharp = require('sharp');
sharp('path/to/new-image.jpg')
  .resize({ width: 900, withoutEnlargement: true })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile('website/images/products/new-image.jpg');
"
```

## Deploying

Any static host works. A few common options:

- **Netlify / Vercel:** drag-and-drop the `website/` folder, or connect the repo and set the
  publish directory to `website`.
- **Traditional hosting (cPanel, etc.):** upload the contents of `website/` to `public_html`.
- Once a domain is live, update the URLs in `sitemap.xml` to full absolute URLs
  (e.g. `https://globalclass1supply.com/index.html`).

## Known follow-ups

- Replace the tentative product catalog with the confirmed distributor list once available
  (see "Editing the product catalog" above).
- A couple of product photos are AI-generated stand-ins (clearly professional/dignified, no
  people shown) for items where a stock photo wasn't a good fit — swap in real product photos
  from the distributor once available for maximum authenticity.
- Consider a real form backend (e.g. Formspree) if the client wants contact form submissions
  logged somewhere other than WhatsApp.
