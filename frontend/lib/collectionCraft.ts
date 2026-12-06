// Built-in content of the third section of /explore-collections/<slug> (photo, heading,
// paragraph and three numbers). Shown until the "2d · Experience section" tab of that
// collection is filled in Sanity; heading, text and numbers are replaced independently.

export type CraftStat = { _key?: string; value?: string | null; label?: string | null };

export type CraftDefaults = {
  heading: string;
  gold?: string;
  text: string;
  stats: [string, string][];
};

const LEAD =
  "With 30+ years of woodcraft and interior expertise and 50,000+ custom projects crafted,";
const stats = (years: string, client: string, projects = "Projects Crafted"): [string, string][] => [
  ["30+", years],
  ["50,000+", projects],
  ["100%", client],
];

const DOORS: CraftDefaults = {
  heading: "Crafted by Experienced Wood Artisans in Malappuram",
  text: `${LEAD} our artisans understand how timber behaves across seasons and how a well-made door elevates an entire facade.`,
  stats: stats("Years Expertise", "Customer Satisfaction"),
};
const BEDS: CraftDefaults = {
  heading: "Generations of Woodcraft & Interior Experience",
  text: `${LEAD} our artisans in Malappuram build furniture meant to stay part of your family home for decades.`,
  stats: stats("Years Expertise", "Client Satisfaction"),
};
const WARDROBES: CraftDefaults = {
  heading: "Precision Woodwork Tailored to Your Space",
  text: `${LEAD} our team in Malappuram measures, designs, and builds storage to fit your exact wall niches and ceiling heights—delivering lasting durability.`,
  stats: stats("Years Experience", "Client Satisfaction"),
};
const TABLES: CraftDefaults = {
  heading: "Artisanal Joinery That Stands the Test of Time",
  text: `${LEAD} our artisans in Malappuram focus on balanced leg joinery, smooth tabletop edges, and enduring timber quality—creating tables that stay central to your home for generations.`,
  stats: stats("Years Experience", "Client Satisfaction"),
};
const SOFAS: CraftDefaults = {
  heading: "Built to Last Through Decades of Everyday Use",
  text: `${LEAD} our artisans in Malappuram build solid wood seating that resists sagging and loosening over time—combining heirloom timber quality with inviting comfort.`,
  stats: stats("Years Experience", "Client Satisfaction"),
};
const UNJALS: CraftDefaults = {
  heading: "Rooted in Local Craft & Decades of Experience",
  text: `${LEAD} our artisans in Malappuram pay close attention to balance, joinery safety, and natural grain finish — creating centerpieces your family will enjoy for years.`,
  stats: stats("Years Expertise", "Client Satisfaction"),
};

// Keys: the Studio slugs, plus the slugs of the built-in fallback cards
const BY_SLUG: Record<string, CraftDefaults> = {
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

export const getCraftDefaults = (slug?: string | null): CraftDefaults | null =>
  (slug && BY_SLUG[slug]) || null;
