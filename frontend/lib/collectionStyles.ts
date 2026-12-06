// Built-in content of the second section of /explore-collections/<slug> ("Designer Bed Styles",
// "Door & Entrance Categories" ...). Shown until the "2c · Style cards" tab of that collection
// is filled in Sanity; the heading and the cards are replaced independently.

export type StyleCard = {
  _key?: string;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: { x: number; y: number } | null;
  title?: string | null;
  link?: string | null;
};

export type StyleDefaults = { heading: string; gold?: string; cards: string[] };

const DOORS: StyleDefaults = {
  heading: "Door & Entrance Categories",
  cards: [
    "Classic & Carved Main Doors",
    "Double Doors & Grand Entrances",
    "Door Frames, Side Panels & Arches",
    "Interior & Room Doors",
  ],
};
const BEDS: StyleDefaults = {
  heading: "Designer Bed Styles",
  cards: [
    "Modern & Minimalist Teakwood Beds",
    "Classic & Carved Headboard Beds",
    "Storage & Hydraulic Beds",
    "Coordinated Bedroom Pieces",
  ],
};
const WARDROBES: StyleDefaults = {
  heading: "Wardrobe & Storage Categories",
  cards: [
    "Hinged & Paneled Teakwood Wardrobes",
    "Sliding-Door Wardrobes",
    "Walk-In Closets & Dressing Units",
    "Chest of Drawers, Sideboards & Cabinets",
  ],
};
const TABLES: StyleDefaults = {
  heading: "Dining & Center Table Styles",
  cards: [
    "Solid Teakwood Dining Sets (4, 6, 8 Seater)",
    "Statement Living Room Center Tables",
    "Teepoys & Accent Side Tables",
    "Traditional & Modern Profiles",
  ],
};
const SOFAS: StyleDefaults = {
  heading: "Living Room Sofa Styles",
  gold: "Sofa Styles",
  cards: [
    "Classic Solid Teakwood Sofa Sets",
    "Modern & Minimalist Wooden Sofas",
    "L-Shaped & Family Lounge Sofas",
    "Traditional Wooden Divans & Settees",
  ],
};
const UNJALS: StyleDefaults = {
  heading: "Unjal & Living Set Styles",
  cards: [
    "Classic Kerala Teakwood Unjals",
    "Contemporary Living Room Sets",
    "Paired Lounge & Seating Ensembles",
    "Custom Accent & Corner Pieces",
  ],
};

// Keys: the Studio slugs, plus the slugs of the built-in fallback cards
const BY_SLUG: Record<string, StyleDefaults> = {
  "main-doors-and-entrance": DOORS,
  "main-doors-entrance": DOORS,
  "teakwood-designer-beds": BEDS,
  "teakwood-wardrobes-and-storage": WARDROBES,
  "teakwood-wardrobes-storage": WARDROBES,
  "dining-and-center-tables": TABLES,
  "center-tables-living-accents": TABLES,
  "living-room-sofa-sets": SOFAS,
  "traditional-unjals-and-living-sets": UNJALS,
  "traditional-unjals-decor": UNJALS,
};

export const getStyleDefaults = (slug?: string | null): StyleDefaults | null =>
  (slug && BY_SLUG[slug]) || null;
