// Built-in content of the section right below the banner on /explore-collections/<slug>.
// Shown until the "2b · Intro (below banner)" tab of that collection is filled in Sanity;
// every field the editor fills replaces its built-in counterpart.

// Background of the intro section; the banner wave above it uses the same colour
export const INTRO_BG = "#FAF0E1";

export type IntroFeature = {
  _key?: string;
  icon?: string | null;
  customIcon?: string | null;
  customIconAlt?: string | null;
  title?: string | null;
  description?: string | null;
};

export type IntroDefaults = {
  heading: string;
  gold?: string;
  text: string;
  features: IntroFeature[];
};

const BRAND = "At Royal Grain Woodcraft & Interiors in Puthantheru, Malappuram,";

const DOORS: IntroDefaults = {
  heading: "Where First Impressions Meet Timeless Timber",
  gold: "Timeless Timber",
  text: `A home’s entrance sets the tone for everything inside. ${BRAND} we craft solid teakwood main doors and entrance woodwork that balance traditional Kerala artistry with modern architectural proportions. From classic paneled doors to intricate carvings and custom frames, every piece is built for durability, security, and natural wood grain beauty.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned timber chosen for strength, stability, and rich natural grain." },
    { icon: "temple", title: "Traditional & Modern Designs", description: "Heritage Kerala motifs, clean contemporary lines, double doors, and grand entrance panels." },
    { icon: "gear", title: "Custom Sizing & Joinery", description: "Precision joinery and custom dimensions tailored to your doorway and architectural plan." },
    { icon: "diamond", title: "Lasting Finish", description: "Finishes that highlight the warmth and character of real teakwood." },
  ],
};

const BEDS: IntroDefaults = {
  heading: "Timeless Comfort Anchored in Solid Teakwood",
  gold: "Solid Teakwood",
  text: `A bedroom should feel calm, grounded, and built to last. ${BRAND} we craft solid teakwood designer beds that pair enduring timber strength with thoughtful proportions. Whether your bedroom leans classic, minimalist, or warmly traditional, every bed is built with care for quiet stability and everyday comfort.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned teakwood chosen for structural strength, longevity, and rich natural grain." },
    { icon: "ruler", title: "Tailored Sizes & Heights", description: "Custom king, queen, and room-specific dimensions." },
    { icon: "bed", title: "Thoughtful Headboards", description: "Sculpted panels, clean slats, or upholstered accents." },
    { icon: "chest", title: "Built-In Storage Options", description: "Hydraulic or drawer storage for a clutter-free bedroom." },
  ],
};

const WARDROBES: IntroDefaults = {
  heading: "Smart Storage Built with Enduring Timber",
  gold: "Enduring Timber",
  text: `Well-planned storage keeps a home calm, clutter-free, and refined. ${BRAND} we craft solid teakwood wardrobes and custom storage units that unite warm natural wood grain with practical internal layouts.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned timber selected for warp resistance." },
    { icon: "shelf", title: "Custom Internal Layouts", description: "Shelves, drawers and loft storage." },
    { icon: "door", title: "Hinged & Sliding Options", description: "Classic or space-saving designs." },
    { icon: "shield", title: "Precision Hardware & Finish", description: "Durable fittings and refined finish." },
  ],
};

const TABLES: IntroDefaults = {
  heading: "Centerpieces Built for Meals, Conversations & Everyday Living",
  gold: "Everyday Living",
  text: `From daily family meals to living room conversations, tables anchor how people gather at home. ${BRAND} we craft solid teakwood dining sets, center tables, and teepoys that celebrate rich wood grain, sturdy proportions, and refined joinery—made to handle everyday use while elevating your interior.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned solid teakwood chosen for tabletop stability." },
    { icon: "resize", title: "Custom Sizes & Seating", description: "Tables for every space and family size." },
    { icon: "chair", title: "Coordinated Chairs & Benches", description: "Ergonomic seating for lasting comfort." },
    { icon: "shield", title: "Durable Surface Finishes", description: "Smooth finish for everyday use." },
  ],
};

const SOFAS: IntroDefaults = {
  heading: "Refined Seating Built on Solid Timber Frames",
  gold: "Solid Timber Frames",
  text: `The living room is where guests are welcomed and families unwind every day. ${BRAND} we craft solid teakwood sofa sets that unite sturdy, precision-joined timber frames with balanced seating ergonomics. Whether you prefer clean contemporary silhouettes or traditional Kerala wooden detailing, every sofa set is tailored to your layout and comfort preferences.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned teakwood structural frames for long-term durability." },
    { icon: "sofa", title: "Custom Configurations", description: "3+1+1, 3+2+1, L-shaped and modular layouts." },
    { icon: "diamond", title: "Ergonomic Comfort", description: "Thoughtfully designed seating and cushioning." },
    { icon: "shield", title: "Coordinated Finishes", description: "Matched to your interior woodwork." },
  ],
};

const UNJALS: IntroDefaults = {
  heading: "Warmth, Heritage & Everyday Gatherings",
  gold: "Gatherings",
  text: `A traditional wooden unjal paired with thoughtfully proportioned living room pieces brings calm rhythm and cultural warmth to a home. ${BRAND} we craft solid teakwood unjals and coordinated living sets that honor Kerala’s heritage while fitting seamlessly into contemporary layouts.`,
  features: [
    { icon: "tree", title: "100% Solid Teakwood", description: "Seasoned teakwood selected for smooth swing motion, load-bearing strength." },
    { icon: "temple", title: "Authentic Malabar Craft", description: "Detailed wood profiles, refined joinery." },
    { icon: "gear", title: "Flexible Mounting & Layout", description: "Designed for ceiling/beam or stand-style setups." },
    { icon: "sofa", title: "Coordinated Living Pieces", description: "Crafted to pair naturally with your interiors." },
  ],
};

// Keys: the Studio slugs, plus the slugs of the built-in fallback cards
const BY_SLUG: Record<string, IntroDefaults> = {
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

export const getIntroDefaults = (slug?: string | null): IntroDefaults | null =>
  (slug && BY_SLUG[slug]) || null;

/** Will the intro section render? (the banner wave must match what sits right below it) */
export const hasIntro = (
  slug: string,
  c: { introHeading?: string | null; introText?: string | null; introImage?: string | null; introFeatures?: unknown[] | null },
) =>
  !!(getIntroDefaults(slug) || c.introHeading?.trim() || c.introText?.trim() || c.introImage || c.introFeatures?.length);
