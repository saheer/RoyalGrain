// Built-in content of the second section of /explore-collections/<slug> ("Designer Bed Styles",
// "Door & Entrance Categories" ...). Shown until the "2c · Style cards" tab of that collection
// is filled in Sanity; the heading and the cards are replaced independently.

export type StyleCard = {
  _key?: string;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: { x: number; y: number } | null;
  title?: string | null;
  description?: string | null;
  link?: string | null;
};

export type StyleDefaults = {
  heading: string;
  gold?: string;
  cards: [title: string, description: string][];
};

const DOORS: StyleDefaults = {
  heading: "Door & Entrance Categories",
  cards: [
    ["Classic & Carved Main Doors", "Hand-carved teakwood main doors with traditional Kerala motifs and a commanding presence."],
    ["Double Doors & Grand Entrances", "Wide double-leaf doors and grand entrance panels that set a welcoming, stately tone."],
    ["Door Frames, Side Panels & Arches", "Matching frames, side panels and arched surrounds, joined to fit your doorway exactly."],
    ["Interior & Room Doors", "Smooth, solid teakwood doors for bedrooms, studies and living spaces, finished to match."],
  ],
};
const BEDS: StyleDefaults = {
  heading: "Designer Bed Styles",
  cards: [
    ["Modern & Minimalist Teakwood Beds", "Clean lines and simple headboards in solid teakwood for calm, contemporary bedrooms."],
    ["Classic & Carved Headboard Beds", "Richly carved headboards and sturdy frames that bring traditional character to the room."],
    ["Storage & Hydraulic Beds", "Hydraulic-lift and drawer storage beds that keep linen and clutter neatly out of sight."],
    ["Coordinated Bedroom Pieces", "Matching nightstands, dressers and benches crafted to complete your bed."],
  ],
};
const WARDROBES: StyleDefaults = {
  heading: "Wardrobe & Storage Categories",
  cards: [
    ["Hinged & Paneled Teakwood Wardrobes", "Timeless full-height wardrobes featuring classic wood panels, louvers, or clean modern faces."],
    ["Sliding-Door Wardrobes", "Sleek, space-efficient teakwood wardrobes ideal for contemporary bedrooms and compact layouts."],
    ["Walk-In Closets & Dressing Units", "Coordinated storage systems with integrated dressing tables, mirrors, and custom compartments."],
    ["Chest of Drawers, Sideboards & Cabinets", "Handcrafted freestanding and built-in storage pieces for bedrooms, hallways, and living spaces."],
  ],
};
const TABLES: StyleDefaults = {
  heading: "Dining & Center Table Styles",
  cards: [
    ["Solid Teakwood Dining Sets (4, 6, 8 Seater)", "Sturdy dining tables with matching chairs or benches, sized for your family."],
    ["Statement Living Room Center Tables", "Generous teakwood center tables with warm grain, built to anchor the seating area."],
    ["Teepoys & Accent Side Tables", "Compact teepoys and side tables for lamps, tea trays and everyday essentials."],
    ["Traditional & Modern Profiles", "From turned legs and carved edges to clean, straight lines: choose the profile you prefer."],
  ],
};
const SOFAS: StyleDefaults = {
  heading: "Living Room Sofa Styles",
  gold: "Sofa Styles",
  cards: [
    ["Classic Solid Teakwood Sofa Sets", "Timeless 3+1+1 sets with solid timber frames and detailed wooden side panels."],
    ["Modern & Minimalist Wooden Sofas", "Slim arms and clean silhouettes that pair teak warmth with a contemporary look."],
    ["L-Shaped & Family Lounge Sofas", "Corner and L-shaped layouts with deep seating for relaxed family evenings."],
    ["Traditional Wooden Divans & Settees", "Carved divans and settees that add heritage character to a hall or verandah."],
  ],
};
const UNJALS: StyleDefaults = {
  heading: "Unjal & Living Set Styles",
  cards: [
    ["Classic Kerala Teakwood Unjals", "Hand-finished wooden swings with carved frames, built for smooth, steady motion."],
    ["Contemporary Living Room Sets", "Coordinated sofas and tables in simple teakwood lines for modern living rooms."],
    ["Paired Lounge & Seating Ensembles", "Armchairs, sofas and side tables designed together as one welcoming ensemble."],
    ["Custom Accent & Corner Pieces", "Made-to-measure accent chairs and corner units that complete the room."],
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
