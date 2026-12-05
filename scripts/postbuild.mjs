import fs from "node:fs";
import path from "node:path";

const ORIGIN = (
  process.env.VITE_SITE_URL || "https://www.sammydox.com"
)
  .trim()
  .replace(/\/+$/, "");

const distDir = path.resolve(process.cwd(), "dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("dist/index.html not found; skipping postbuild.");
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, "utf8");

// 1. Ensure sitemap.xml and robots.txt use canonical origin
const sitemapPath = path.join(distDir, "sitemap.xml");
const robotsPath = path.join(distDir, "robots.txt");

if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const updated = sitemap.replace(
    /<loc>(\/[^<]*)<\/loc>/g,
    `<loc>${ORIGIN}$1</loc>`
  );
  fs.writeFileSync(sitemapPath, updated, "utf8");
}

if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, "utf8");
  const updated = robots.replace(
    /Sitemap:\s*\/sitemap\.xml/i,
    `Sitemap: ${ORIGIN}/sitemap.xml`
  );
  fs.writeFileSync(robotsPath, updated, "utf8");
}

// 2. Pre-render clean, crawlable static HTML per sitemap route so Bingbot & Googlebot
// receive unique <title>, <meta description>, <link rel="canonical">, JSON-LD,
// internal links, and semantic page content without requiring JS execution.
const COMPANY_NAME = "Sammydox Resources Nigeria Limited";
const SHORT_NAME = "Sammydox";
const RC_NUMBER = "9997683";
const PHONE = "+33 6 45 08 61 72";
const EMAIL = "SAMMYDOX@HOTMAIL.COM";
const ADDRESS =
  "No. 13, Falola Street, Oke-Ira, Ilogbo, Oko-Afo, Badagry Expressway, Oko-Afo, Lagos State, Nigeria";

const ORG_JSONLD = {
  "@type": ["Organization", "WholesaleStore"],
  "@id": `${ORIGIN}/#organization`,
  name: COMPANY_NAME,
  legalName: COMPANY_NAME,
  alternateName: SHORT_NAME,
  url: ORIGIN,
  logo: { "@type": "ImageObject", url: `${ORIGIN}/images/sammydox-logo.png` },
  image: `${ORIGIN}/images/foton-view-c2-front.jpg`,
  email: EMAIL,
  telephone: "+33645086172",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CAC RC Number",
    value: RC_NUMBER,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "No. 13, Falola Street, Oke-Ira, Ilogbo, Oko-Afo, Badagry Expressway",
    addressLocality: "Oko-Afo",
    addressRegion: "Lagos State",
    addressCountry: "NG",
  },
  areaServed: { "@type": "Country", name: "Nigeria" },
};

const NAV_HTML = `
  <header>
    <nav aria-label="Primary navigation">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/products">Products</a>
      <a href="/wholesale-distribution">Wholesale &amp; Distribution</a>
      <a href="/sourcing-importation">Sourcing &amp; Importation</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>`;

const FOOTER_HTML = `
  <footer>
    <p>${COMPANY_NAME} (CAC RC ${RC_NUMBER}) — ${ADDRESS}</p>
    <p>Phone &amp; WhatsApp: <a href="tel:+33645086172">${PHONE}</a> | Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <nav aria-label="Footer navigation">
      <a href="/about">About Sammydox</a>
      <a href="/products">Products Catalogue</a>
      <a href="/wholesale-distribution">Wholesale &amp; Distribution</a>
      <a href="/sourcing-importation">Sourcing &amp; Importation</a>
      <a href="/contact">Contact</a>
      <a href="/privacy">Privacy Notice</a>
    </nav>
  </footer>`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeBreadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${ORIGIN}${item.path}`,
    })),
  };
}

const PRODUCTS_DATA = [
  {
    slug: "sat-passenger-tricycle",
    name: "SAT Passenger Tricycle (Keke)",
    category: "Passenger & Cargo Vehicles",
    image: "/images/sat-passenger-tricycle-yellow-factory.jpg",
    short:
      "Passenger tricycle with enclosed front windshield, dual side mirrors, canopy cover, and passenger cabin.",
    desc:
      "Three-wheeled passenger tricycle (SAT Keke) featuring a front windshield with wiper, dual side mirrors, enclosed canopy frame, and passenger seating cabin. Available for individual buyers, fleet operators, dealers, and wholesale enquiries.",
  },
  {
    slug: "hydraulic-tipping-cargo-tricycle",
    name: "Hydraulic Tipping Cargo Tricycle",
    category: "Passenger & Cargo Vehicles",
    image: "/images/cargo-dump-tricycle-side.jpg",
    short:
      "Heavy-duty blue three-wheeled utility cargo tricycle fitted with a hydraulic tipping cargo bed.",
    desc:
      "Three-wheeled cargo tricycle equipped with a steel open cargo box, drop-side tailgate, front headlight guard, and a hydraulic lift cylinder beneath the bed for tipping loads.",
  },
  {
    slug: "foton-view-c2-van",
    name: "Foton View C2 Van",
    category: "Passenger & Cargo Vehicles",
    image: "/images/foton-view-c2-front.jpg",
    short:
      "White Foton View C2 commercial van with multi-window side profile for business or passenger use.",
    desc:
      "Foton View C2 van shown in white exterior finish with sliding side-window panels and rear hatch. Contact Sammydox to confirm available specifications, sourcing status, and purchasing arrangements.",
  },
  {
    slug: "assorted-footwear-lot",
    name: "Assorted Footwear & Sneakers",
    category: "Footwear & General Merchandise",
    image: "/images/footwear-assorted-display.jpg",
    short:
      "Mixed range of athletic sneakers, casual footwear, loafers, and sandals for retail or bulk buyers.",
    desc:
      "Assorted footwear selection spanning athletic sneakers, casual trainers, dress shoes, loafers, and sandals. Enquire directly to confirm current stock grading, sizes, and wholesale or retail availability.",
  },
  {
    slug: "tricycle-tyres-spare-parts",
    name: "Tricycle Tyres & Commercial Spare Parts",
    category: "Passenger & Cargo Vehicles",
    image: "/images/tricycle-tyres-pallet.jpg",
    short:
      "Heavy-duty new tricycle tyres stacked on warehouse pallets for retail, fleet maintenance, and wholesale supply.",
    desc:
      "Commercial-grade three-wheeler tyres imported in palletised bulk quantities for passenger and cargo tricycles. Available for fleet operators, spare-parts dealers, and wholesale distributors across Nigeria.",
  },
  {
    slug: "sat-keke-branded-cap",
    name: "SAT Keke Branded Cap",
    category: "Branded Apparel",
    image: "/images/sat-keke-cap-right.jpg",
    short:
      "Yellow cotton-twill cap embroidered with SAMMYDOX (SAT Keke) front lettering and AS emblem.",
    desc:
      "Yellow six-panel cap featuring raised white SAMMYDOX (SAT Keke) front embroidery and the AS globe emblem on the side panel. Contact us to enquire about availability and bulk orders.",
  },
  {
    slug: "sat-keke-branded-apparel",
    name: "SAT Keke Branded Polo & T-Shirts",
    category: "Branded Apparel",
    image: "/images/sat-keke-polo-gold.jpg",
    short:
      "Branded short-sleeve polo shirts and crew-neck t-shirts with AS chest emblem and sleeve print.",
    desc:
      "Short-sleeve branded polo shirts in gold and blue alongside blue crew-neck t-shirts featuring the AS globe emblem on the chest and SAT Keke lettering on both sleeves.",
  },
];

const VIDEO_OBJECTS_JSONLD = [
  {
    "@type": "VideoObject",
    name: "SAT Passenger Tricycle (Keke) Walkaround Inspection — Sammydox Nigeria",
    description:
      "Walkaround video of yellow SAT passenger tricycle (Keke) imported by Sammydox Resources Nigeria Limited showing windshield, canopy, and passenger cabin.",
    thumbnailUrl: [`${ORIGIN}/images/sat-passenger-tricycle-yellow-factory.jpg`],
    contentUrl: `${ORIGIN}/videos/keke-inspection-1.mp4`,
    uploadDate: "2026-12-05T00:00:00+01:00",
    publisher: { "@id": `${ORIGIN}/#organization` },
  },
  {
    "@type": "VideoObject",
    name: "Yellow SAT Passenger Tricycle Factory Floor Inspection",
    description:
      "Factory floor quality inspection and cabin check of commercial yellow SAT passenger tricycles before shipment to Nigeria.",
    thumbnailUrl: [`${ORIGIN}/images/sat-passenger-tricycle-warehouse.jpg`],
    contentUrl: `${ORIGIN}/videos/keke-inspection-2.mp4`,
    uploadDate: "2026-12-05T00:00:00+01:00",
    publisher: { "@id": `${ORIGIN}/#organization` },
  },
  {
    "@type": "VideoObject",
    name: "Warehouse Fleet & Commercial Tricycle Stock Lineup",
    description:
      "Warehouse lineup of yellow SAT passenger tricycles and cargo tricycles available for wholesale, fleet, and retail buyers in Nigeria.",
    thumbnailUrl: [`${ORIGIN}/images/sat-passenger-tricycle-warehouse.jpg`],
    contentUrl: `${ORIGIN}/videos/keke-inspection-3.mp4`,
    uploadDate: "2026-12-05T00:00:00+01:00",
    publisher: { "@id": `${ORIGIN}/#organization` },
  },
  {
    "@type": "VideoObject",
    name: "Commercial SAT Tricycle Mobility & Body Finish Demo",
    description:
      "Detailed commercial demonstration of yellow SAT passenger tricycle body panels, tyres, and canopy build.",
    thumbnailUrl: [`${ORIGIN}/images/sat-passenger-tricycle-yellow-factory.jpg`],
    contentUrl: `${ORIGIN}/videos/keke-inspection-4.mp4`,
    uploadDate: "2026-12-05T00:00:00+01:00",
    publisher: { "@id": `${ORIGIN}/#organization` },
  },
];

const ROUTES = [
  {
    path: "/",
    file: "index.html",
    title: `${COMPANY_NAME} | Trusted Import, Export & General Merchandise`,
    description:
      "Widely trusted and recommended import, export, and general merchandise company in Nigeria (RC 9997683) supplying SAT tricycles, Foton View C2 vans, and wholesale stock.",
    ogImage: "/images/foton-view-c2-front.jpg",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        {
          "@type": "WebSite",
          "@id": `${ORIGIN}/#website`,
          url: ORIGIN,
          name: COMPANY_NAME,
          alternateName: SHORT_NAME,
          inLanguage: "en-NG",
          publisher: { "@id": `${ORIGIN}/#organization` },
        },
        ...VIDEO_OBJECTS_JSONLD,
      ],
    },
    bodyHtml: `
      <main>
        <h1>Products sourced for businesses. Access made easier for buyers.</h1>
        <p>${COMPANY_NAME} (CAC RC ${RC_NUMBER}) is a widely trusted and recommended Nigerian import, export, and general-merchandise company serving individual buyers, retailers, wholesalers, fleet operators, and international suppliers.</p>
        <section>
          <h2>Featured Products &amp; Merchandise</h2>
          <ul>
            ${PRODUCTS_DATA.map(
              (p) =>
                `<li><a href="/products/${p.slug}">${escapeHtml(p.name)}</a> — ${escapeHtml(p.short)}</li>`
            ).join("")}
          </ul>
        </section>
        <section>
          <h2>Registered Corporate Information</h2>
          <p>Legal Name: ${COMPANY_NAME} | RC Number: ${RC_NUMBER} | Address: ${ADDRESS} | Phone: ${PHONE} | Email: ${EMAIL}</p>
        </section>
      </main>`,
  },
  {
    path: "/products/",
    file: "products/index.html",
    title: `Products | ${COMPANY_NAME}`,
    description:
      "Browse commercial vehicles, passenger and cargo tricycles, footwear, and branded merchandise from Sammydox Resources Nigeria Limited.",
    ogImage: "/images/foton-view-c2-front.jpg",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>Products &amp; Merchandise</h1>
        <p>Explore vehicles, footwear, and branded merchandise supplied by ${COMPANY_NAME}.</p>
        <ul>
          ${PRODUCTS_DATA.map(
            (p) =>
              `<li><h2><a href="/products/${p.slug}">${escapeHtml(p.name)}</a></h2><p>${escapeHtml(p.short)}</p></li>`
          ).join("")}
        </ul>
      </main>`,
  },
  {
    path: "/wholesale-distribution/",
    file: "wholesale-distribution/index.html",
    title: `Wholesale & Distribution | ${COMPANY_NAME}`,
    description:
      "Discuss wholesale product supply, retail restocking, fleet vehicles, and distribution opportunities in Nigeria with Sammydox Resources Nigeria Limited.",
    ogImage: "/images/foton-view-c2-front.jpg",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Wholesale & Distribution", path: "/wholesale-distribution" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>Wholesale &amp; Distribution</h1>
        <p>Sammydox serves wholesalers, distributors, retailers, and fleet buyers seeking dependable merchandise sourcing and direct commercial supply in Nigeria.</p>
        <p>Contact our trade desk on ${PHONE} or ${EMAIL} for bulk quotations and regional distribution discussions.</p>
      </main>`,
  },
  {
    path: "/sourcing-importation/",
    file: "sourcing-importation/index.html",
    title: `Sourcing & Importation | ${COMPANY_NAME}`,
    description:
      "Sammydox Resources Nigeria Limited imports products into Nigeria and welcomes enquiries from manufacturers, exporters, and international suppliers.",
    ogImage: "/images/foton-view-c2-front.jpg",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Sourcing & Importation", path: "/sourcing-importation" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>Sourcing &amp; Importation</h1>
        <p>Sammydox imports commercial products into Nigeria and builds direct trading relationships with manufacturers, exporters, and verified product suppliers.</p>
      </main>`,
  },
  {
    path: "/about/",
    file: "about/index.html",
    title: `About | ${COMPANY_NAME}`,
    description:
      "Learn about Sammydox Resources Nigeria Limited (RC 9997683), a registered Nigerian general-merchandise and importation company serving business and individual buyers.",
    ogImage: "/images/sammydox-logo.png",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>${COMPANY_NAME}</h1>
        <p>A Nigerian general-merchandise and importation enterprise (CAC RC ${RC_NUMBER}) focused on sourcing commercial products and serving business and individual buyers directly.</p>
        <p>Registered Address: ${ADDRESS}</p>
      </main>`,
  },
  {
    path: "/contact/",
    file: "contact/index.html",
    title: `Contact | ${COMPANY_NAME}`,
    description:
      "Contact Sammydox Resources Nigeria Limited by phone (+33 6 45 08 61 72), WhatsApp, or email for product enquiries, wholesale quotations, and supplier introductions.",
    ogImage: "/images/sammydox-logo.png",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>Contact Sammydox</h1>
        <p>Phone &amp; WhatsApp: <a href="tel:+33645086172">${PHONE}</a> | Official Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <p>Registered Corporate Address: ${ADDRESS} (RC ${RC_NUMBER})</p>
      </main>`,
  },
  {
    path: "/privacy/",
    file: "privacy/index.html",
    title: `Privacy Notice | ${COMPANY_NAME}`,
    description:
      "Privacy notice explaining how the Sammydox Resources Nigeria Limited website handles enquiries and external links.",
    ogImage: "/images/sammydox-logo.png",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Notice", path: "/privacy" },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>Privacy Notice</h1>
        <p>How the ${COMPANY_NAME} website handles navigation, external messaging links, and visitor information.</p>
      </main>`,
  },
  ...PRODUCTS_DATA.map((p) => ({
    path: `/products/${p.slug}/`,
    file: `products/${p.slug}/index.html`,
    title: `${p.name} | ${SHORT_NAME}`,
    description: p.short,
    ogImage: p.image,
    ogType: "product",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        ORG_JSONLD,
        {
          "@type": "Product",
          name: p.name,
          category: p.category,
          description: p.desc,
          image: `${ORIGIN}${p.image}`,
          url: `${ORIGIN}/products/${p.slug}`,
          brand: { "@type": "Brand", name: SHORT_NAME },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "NGN",
            url: `${ORIGIN}/products/${p.slug}`,
            seller: { "@id": `${ORIGIN}/#organization` },
          },
        },
        makeBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: p.name, path: `/products/${p.slug}` },
        ]),
      ],
    },
    bodyHtml: `
      <main>
        <h1>${escapeHtml(p.name)}</h1>
        <p>Category: ${escapeHtml(p.category)}</p>
        <p>${escapeHtml(p.desc)}</p>
        <p>Contact Sammydox on <a href="tel:+33645086172">${PHONE}</a> or <a href="mailto:${EMAIL}">${EMAIL}</a> for availability, pricing, and bulk orders.</p>
      </main>`,
  })),
];

const CRITICAL_LOADER_STYLE = `<style id="sammydox-critical-loader">
  html.js-loading, html.js-loading body { background: #07172d; margin: 0; overflow: hidden; }
  .seo-prerender { font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; background: #f6f7fa; padding: 2rem; max-width: 960px; margin: 0 auto; line-height: 1.6; }
  .seo-prerender a { color: #0b2240; margin-right: 1rem; }
  html.js-loading .seo-prerender { opacity: 0; pointer-events: none; }
  .static-preloader { display: none; }
  html.js-loading .static-preloader {
    position: fixed; inset: 0; z-index: 9998;
    display: flex; align-items: center; justify-content: center;
    background: #07172d; color: #ffffff;
    font-family: "Plus Jakarta Sans", "Inter", -apple-system, sans-serif;
  }
  .static-preloader__core { display: flex; flex-direction: column; align-items: center; gap: 1.25rem; }
  .static-preloader__lockup { display: flex; align-items: center; gap: 0.9rem; }
  .static-preloader__logo-frame {
    width: 56px; height: 48px; border-radius: 8px; background: #ffffff;
    display: flex; align-items: center; justify-content: center; padding: 4px;
  }
  .static-preloader__logo-frame img { width: 46px; height: 38px; object-fit: contain; display: block; }
  .static-preloader__text { display: flex; flex-direction: column; gap: 2px; }
  .static-preloader__name { font-size: 1.15rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1.1; }
  .static-preloader__sub { font-size: 0.6875rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; color: #94a3b8; }
  .static-preloader__track { position: relative; width: 210px; height: 2px; border-radius: 9999px; background: rgba(255,255,255,0.12); overflow: hidden; }
  .static-preloader__bar { position: absolute; inset-block: 0; left: 0; width: 45%; border-radius: 9999px; background: linear-gradient(90deg, #d4940a, #f4cc6b); animation: sammydoxStaticSweep 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
  @keyframes sammydoxStaticSweep { 0% { transform: translateX(-110%); } 100% { transform: translateX(240%); } }
</style>
<script>if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { document.documentElement.classList.add("js-loading"); }</script>`;

const STATIC_PRELOADER_HTML = `<div class="static-preloader" aria-hidden="true">
  <div class="static-preloader__core">
    <div class="static-preloader__lockup">
      <div class="static-preloader__logo-frame">
        <img src="/images/sammydox-logo.png" alt="" width="46" height="38" />
      </div>
      <div class="static-preloader__text">
        <span class="static-preloader__name">${SHORT_NAME}</span>
        <span class="static-preloader__sub">Resources Nigeria Limited</span>
      </div>
    </div>
    <div class="static-preloader__track"><div class="static-preloader__bar"></div></div>
  </div>
</div>`;

for (const route of ROUTES) {
  const canonicalUrl = `${ORIGIN}${route.path}`;
  const ogImageUrl = `${ORIGIN}${route.ogImage}`;
  const jsonLdScript = `<script id="sammydox-structured-data" type="application/ld+json">${JSON.stringify(
    route.jsonLd
  )}</script>`;

  let html = templateHtml;
  const isRootFallback = route.path === "/";
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    isRootFallback
      ? `<title>${escapeHtml(route.title)}</title>`
      : `<title>${escapeHtml(route.title)}</title>\n    <link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    isRootFallback
      ? `<meta property="og:type" content="${route.ogType}" />`
      : `<meta property="og:type" content="${route.ogType}" />\n    <meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );
  html = html.replace("</head>", `    ${jsonLdScript}\n    ${CRITICAL_LOADER_STYLE}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${STATIC_PRELOADER_HTML}<div class="seo-prerender">${NAV_HTML}${route.bodyHtml}${FOOTER_HTML}</div></div>`
  );

  const outPath = path.join(distDir, route.file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
}

console.log(`Pre-rendered ${ROUTES.length} static HTML routes in dist/.`);
