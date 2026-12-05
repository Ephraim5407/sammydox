import type { Product } from "../types/product";

/**
 * Product catalogue derived strictly from visually confirmed assets.
 * Specifications, pricing, and stock levels are intentionally omitted until
 * confirmed by the owner.
 */
export const PRODUCTS: Product[] = [
  {
    id: "sat-passenger-tricycle",
    slug: "sat-passenger-tricycle",
    name: "SAT Passenger Tricycle (Keke)",
    category: "Passenger & Cargo Vehicles",
    shortDescription:
      "Passenger tricycle with enclosed front windshield, dual side mirrors, canopy cover, and passenger cabin.",
    description:
      "Three-wheeled passenger tricycle (SAT Keke) featuring a front windshield with wiper, dual side mirrors, enclosed canopy frame, and passenger seating cabin. Available for individual buyers, fleet operators, dealers, and wholesale enquiries.",
    image: "/images/sat-passenger-tricycle-yellow-factory.jpg",
    imageAlt: "Yellow SAT passenger tricycle under factory inspection with enclosed windshield and canopy",
    gallery: [
      {
        src: "/images/sat-passenger-tricycle-yellow-factory.jpg",
        alt: "Yellow SAT passenger tricycle factory inspection three-quarter view",
      },
      {
        src: "/images/sat-passenger-tricycle-warehouse.jpg",
        alt: "Yellow SAT passenger tricycles and cargo units lined up in warehouse",
      },
      {
        src: "/images/sat-passenger-tricycle-yellow-front.jpg",
        alt: "Yellow SAT passenger tricycle front grille, headlight, and SAT emblem",
      },
      {
        src: "/images/sat-passenger-tricycle-yellow-drive.jpg",
        alt: "Yellow SAT passenger tricycle exterior side profile",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler", "distributor"],
    featured: true,
    verifiedByOwner: false,
  },
  {
    id: "hydraulic-tipping-cargo-tricycle",
    slug: "hydraulic-tipping-cargo-tricycle",
    name: "Hydraulic Tipping Cargo Tricycle",
    category: "Passenger & Cargo Vehicles",
    shortDescription:
      "Heavy-duty blue three-wheeled utility cargo tricycle fitted with a hydraulic tipping cargo bed.",
    description:
      "Three-wheeled cargo tricycle equipped with a steel open cargo box, drop-side tailgate, front headlight guard, and a hydraulic lift cylinder beneath the bed for tipping loads.",
    image: "/images/cargo-dump-tricycle-side.jpg",
    imageAlt: "Blue three-wheeled cargo tricycle with steel dump bed in lowered position",
    gallery: [
      {
        src: "/images/cargo-dump-tricycle-side.jpg",
        alt: "Blue cargo tricycle full side profile",
      },
      {
        src: "/images/cargo-dump-tricycle-tipping-side.jpg",
        alt: "Blue cargo tricycle with cargo bed raised showing hydraulic lift cylinder",
      },
      {
        src: "/images/cargo-dump-tricycle-tipping-rear.jpg",
        alt: "Blue cargo tricycle rear three-quarter view with raised tipping bed",
      },
      {
        src: "/images/cargo-dump-tricycle-rear.jpg",
        alt: "Blue cargo tricycle rear tailgate view",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler", "distributor"],
    featured: true,
    verifiedByOwner: false,
  },
  {
    id: "foton-view-c2-van",
    slug: "foton-view-c2-van",
    name: "Foton View C2 Van",
    category: "Passenger & Cargo Vehicles",
    shortDescription:
      "White Foton View C2 commercial van with multi-window side profile for business or passenger use.",
    description:
      "Foton View C2 van shown in white exterior finish with sliding side-window panels and rear hatch. Contact Sammydox to confirm available specifications, sourcing status, and purchasing arrangements.",
    image: "/images/foton-view-c2-front.jpg",
    imageAlt: "White Foton View C2 van front three-quarter view",
    gallery: [
      {
        src: "/images/foton-view-c2-front.jpg",
        alt: "White Foton View C2 van front three-quarter exterior view",
      },
      {
        src: "/images/foton-view-c2-rear.jpg",
        alt: "White Foton View C2 van rear three-quarter view showing View C2 badging",
      },
    ],
    availability: "enquire",
    audience: ["individual", "wholesaler", "distributor"],
    featured: true,
    verifiedByOwner: false,
  },
  {
    id: "assorted-footwear-lot",
    slug: "assorted-footwear-lot",
    name: "Assorted Footwear & Sneakers",
    category: "Footwear & General Merchandise",
    shortDescription:
      "Mixed range of athletic sneakers, casual footwear, loafers, and sandals for retail or bulk buyers.",
    description:
      "Assorted footwear selection spanning athletic sneakers, casual trainers, dress shoes, loafers, and sandals. Enquire directly to confirm current stock grading, sizes, and wholesale or retail availability.",
    image: "/images/footwear-assorted-display.jpg",
    imageAlt: "Rows of assorted sneakers, loafers, dress shoes, and sandals arranged on a grey mat",
    gallery: [
      {
        src: "/images/footwear-assorted-display.jpg",
        alt: "Assorted footwear pairs arranged in neat rows for inspection",
      },
      {
        src: "/images/footwear-sneakers-lot.jpg",
        alt: "Mixed assortment of athletic sneakers and casual shoes",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler", "distributor"],
    featured: true,
    verifiedByOwner: false,
  },
  {
    id: "tricycle-tyres-spare-parts",
    slug: "tricycle-tyres-spare-parts",
    name: "Tricycle Tyres & Commercial Spare Parts",
    category: "Passenger & Cargo Vehicles",
    shortDescription:
      "Heavy-duty new tricycle tyres stacked on warehouse pallets for retail, fleet maintenance, and wholesale supply.",
    description:
      "Commercial-grade three-wheeler tyres imported in palletised bulk quantities for passenger and cargo tricycles. Available for fleet operators, spare-parts dealers, and wholesale distributors across Nigeria.",
    image: "/images/tricycle-tyres-pallet.jpg",
    imageAlt: "Stacks of new commercial tricycle tyres on warehouse pallets",
    gallery: [
      {
        src: "/images/tricycle-tyres-pallet.jpg",
        alt: "Palletised stacks of new commercial tricycle tyres in warehouse",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler", "distributor"],
    featured: false,
    verifiedByOwner: false,
  },
  {
    id: "sat-keke-branded-cap",
    slug: "sat-keke-branded-cap",
    name: "SAT Keke Branded Cap",
    category: "Branded Apparel",
    shortDescription:
      "Yellow cotton-twill cap embroidered with SAMMYDOX (SAT Keke) front lettering and AS emblem.",
    description:
      "Yellow six-panel cap featuring raised white SAMMYDOX (SAT Keke) front embroidery and the AS globe emblem on the side panel. Contact us to enquire about availability and bulk orders.",
    image: "/images/sat-keke-cap-right.jpg",
    imageAlt: "Yellow cap embroidered with SAMMYDOX (SAT Keke) and AS globe emblem",
    gallery: [
      {
        src: "/images/sat-keke-cap-right.jpg",
        alt: "Yellow SAT Keke cap front-right view",
      },
      {
        src: "/images/sat-keke-cap-left.jpg",
        alt: "Yellow SAT Keke cap front-left view",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler"],
    featured: false,
    verifiedByOwner: false,
  },
  {
    id: "sat-keke-branded-apparel",
    slug: "sat-keke-branded-apparel",
    name: "SAT Keke Branded Polo & T-Shirts",
    category: "Branded Apparel",
    shortDescription:
      "Branded short-sleeve polo shirts and crew-neck t-shirts with AS chest emblem and sleeve print.",
    description:
      "Short-sleeve branded polo shirts in gold and blue alongside blue crew-neck t-shirts featuring the AS globe emblem on the chest and SAT Keke lettering on both sleeves.",
    image: "/images/sat-keke-polo-gold.jpg",
    imageAlt: "Yellow-gold branded polo shirt with AS chest logo and SAT Keke sleeve print",
    gallery: [
      {
        src: "/images/sat-keke-polo-gold.jpg",
        alt: "Gold SAT Keke branded polo shirt",
      },
      {
        src: "/images/sat-keke-polo-blue.jpg",
        alt: "Blue SAT Keke branded polo shirt",
      },
      {
        src: "/images/sat-keke-tee-blue.jpg",
        alt: "Blue SAT Keke crew-neck t-shirt",
      },
    ],
    availability: "enquire",
    audience: ["individual", "retailer", "wholesaler"],
    featured: false,
    verifiedByOwner: false,
  },
];

export const PRODUCT_CATEGORIES: string[] = Array.from(
  new Set(PRODUCTS.map((product) => product.category))
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return PRODUCTS.filter(
    (candidate) =>
      candidate.id !== product.id && candidate.category === product.category
  ).slice(0, limit);
}
