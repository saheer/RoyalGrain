import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getFooterContent } from "@/sanity/lib/getFooter";
import { resolveExpertiseHref } from "@/lib/expertisePages";
import { FALLBACK_COLLECTIONS } from "@/lib/collections";

type LinkItem = { label?: string | null; url?: string | null };
type SocialItem = LinkItem & { platform?: string | null };
type Item = { label: string; url: string };

// Shown until the "Footer" document is published in Sanity (each list falls back separately).
// NOTE: once the Footer document is published, its values replace these defaults.
const DEFAULTS = {
  description:
    "Royal Grain Woodcraft & Interiors, Puthentheru, Kerala — Custom teakwood doors, handcrafted furniture & timeless interiors.",
  social: [
    {
      platform: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/royalgrainwoodcraft",
    },
    {
      platform: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/royalgrainwoodcraft",
    },
    {
      platform: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@royalgrainwoodcraft",
    },
  ] as SocialItem[],
  quickLinksTitle: "Quick Links",
  quickLinks: [
    { label: "About Us", url: "/about-us" },
    { label: "Collections", url: "/explore-collections" },
    { label: "Instagram Feed", url: "/instagram-feed" },
    { label: "Design Guide", url: "/design-guide" },
    { label: "Contact Us", url: "/contact-us" },
  ] as Item[],
  // Each item has its own page under /our-expertise/<slug> (see lib/expertisePages.ts)
  expertiseTitle: "Our Expertise",
  expertise: [
    { label: "Custom Furniture", url: "/our-expertise/custom-furniture" },
    { label: "Interior Woodwork", url: "/our-expertise/interior-woodwork" },
    { label: "Bespoke Interiors", url: "/our-expertise/bespoke-interiors" },
    { label: "Residential Interiors", url: "/our-expertise/residential-interiors" },
    { label: "Commercial Interiors", url: "/our-expertise/commercial-interiors" },
  ] as Item[],
  copyright: "© 2026 Royal Grain Woodcraft & Interiors. All rights reserved.",
  legal: [
    { label: "Privacy Policy", url: "/privacy-policy/" },
    { label: "Terms & Conditions", url: "/terms-and-conditions/" },
  ] as Item[],
};

// Round social badges: crisp white glyph on the platform colour, ringed in gold.
const SOCIAL_ICONS: Record<string, { bg: string; glow: string; icon: ReactNode }> = {
  facebook: {
    bg: "bg-[#1877F2]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(24,119,242,0.8)]",
    icon: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" />,
  },
  instagram: {
    bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(214,36,159,0.8)]",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.9" cy="7.1" r="1.1" />
      </>
    ),
  },
  youtube: {
    bg: "bg-[#FF0000]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(255,0,0,0.75)]",
    icon: <path d="M21 8.2a2.4 2.4 0 0 0-1.7-1.7C17.8 6.1 12 6.1 12 6.1s-5.8 0-7.3.4A2.4 2.4 0 0 0 3 8.2C2.6 9.7 2.6 12 2.6 12s0 2.3.4 3.8a2.4 2.4 0 0 0 1.7 1.7c1.5.4 7.3.4 7.3.4s5.8 0 7.3-.4a2.4 2.4 0 0 0 1.7-1.7c.4-1.5.4-3.8.4-3.8s0-2.3-.4-3.8zM10.2 14.6V9.4l4.6 2.6z" />,
  },
  x: {
    bg: "bg-[#14110f]",
    glow: "hover:shadow-[0_8px_20px_-6px_rgba(255,255,255,0.35)]",
    icon: <path d="M17.6 4h2.9l-6.3 7.2L21.6 20h-5.8l-4.5-5.9L6.1 20H3.2l6.8-7.7L2.8 4h5.9l4.1 5.4zm-1 14.3h1.6L7.9 5.6H6.2z" />,
  },
};

// Drops half-filled items; uses the default list when nothing usable is left
function items<T extends LinkItem>(
  list: T[] | null | undefined,
  fallback: T[],
) {
  const clean = (list ?? []).filter((i) => i?.label?.trim() && i?.url?.trim());
  return (clean.length > 0 ? clean : fallback) as (T & Item)[];
}

// Internal paths use next/link; http(s) links open in a new tab
function FooterLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (/^https?:/i.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  if (/^(mailto:|tel:)/i.test(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const linkCls =
  "inline-block break-words text-[16px] leading-6 text-[#f2e9dd] transition duration-200 hover:translate-x-0.5 hover:text-[#D68921] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]";
const headingCls =
  "text-sm font-semibold uppercase tracking-[0.2em] text-[#D68921]";

export default async function Footer() {
  // If Sanity is unreachable or the document is empty, the footer still renders with the defaults
  // One cached read for the whole footer (see getFooterContent); null -> built-in defaults
  const content = await getFooterContent().catch(() => null);
  const data = content?.footer ?? {};

  const social = items<SocialItem>(data.socialLinks, DEFAULTS.social);
  // Sanity field names stay indexTitle/indexLinks and holidaysTitle/holidayLinks (no data migration needed)
  const quickLinks = items<LinkItem>(data.indexLinks, DEFAULTS.quickLinks);
  // Until the Footer document has its own Expertise links, list every expertise page
  // (the original five plus any added in Sanity, under their current names)
  const defaultExpertise: Item[] = content?.expertise?.length
    ? content.expertise.map((p) => ({
        label: p.label,
        url: `/our-expertise/${p.slug}`,
      }))
    : DEFAULTS.expertise;
  const expertiseLinks = items<LinkItem>(data.holidayLinks, defaultExpertise);
  // The legal page addresses end with "/", also when the Footer document was saved without it
  const legalLinks = items<LinkItem>(data.legalLinks, DEFAULTS.legal).map((l) => {
    const url = l.url.trim();
    return url === "/privacy-policy" || url === "/terms-and-conditions"
      ? { ...l, url: `${url}/` }
      : l;
  });

  // Every collection from Sanity (the built-in ones until some are published)
  const collectionLinks: Item[] = (
    content?.collections?.length ? content.collections : FALLBACK_COLLECTIONS
  ).map((c: { slug: string; title: string }) => ({
    label: c.title,
    url: `/explore-collections/${c.slug}`,
  }));

  return (
    <footer className="relative mt-auto bg-[#301200] text-[#f2e9dd]">
      {/* fine gold rule along the top edge */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D68921] to-transparent"
      />
      <div className="mx-auto max-w-[1338px] px-6 pb-10 pt-14 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-x-10">
          {/* Brand: logo, then description, then round social icons; a thin gold line
              separates this column from the link columns on desktop */}
          <div className="flex min-w-0 flex-col sm:col-span-2 lg:col-span-1 lg:border-r lg:border-[#D68921]/30 lg:pr-10">
            <Link href="/" aria-label="Royal Grain – Home" className="w-fit shrink-0">
              <Image
                src={data.logo || "/RoyalGrain_logo_1.webp"}
                alt={data.logoAlt || "Royal Grain"}
                width={300}
                height={300}
                className="h-auto w-[110px] lg:w-[130px]"
              />
            </Link>

            <div className="mt-7 min-w-0">
              <p className="max-w-[340px] text-[15px] leading-[1.6] text-[#f2e9dd]/90">
                {data.description || DEFAULTS.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                {social.map((s) => {
                  const brand = SOCIAL_ICONS[(s.platform ?? "").toLowerCase()];
                  return (
                    <FooterLink
                      key={`${s.platform}-${s.url}`}
                      href={s.url}
                      className={`group/social relative flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 ring-[#D68921]/70 ring-offset-2 ring-offset-[#301200] transition duration-300 hover:-translate-y-0.5 hover:ring-[#E3A035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921] motion-reduce:transition-none ${
                        brand ? `${brand.bg} ${brand.glow}` : "bg-[#D68921] text-[#301200]"
                      }`}
                    >
                      <span className="sr-only">{s.label}</span>
                      {brand ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-[22px] w-[22px] fill-current"
                          aria-hidden
                        >
                          {brand.icon}
                        </svg>
                      ) : (
                        <span aria-hidden className="text-sm font-bold">
                          {s.label.charAt(0)}
                        </span>
                      )}
                    </FooterLink>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-labelledby="footer-quick-links-heading">
            <h2 id="footer-quick-links-heading" className={headingCls}>
              {data.indexTitle || DEFAULTS.quickLinksTitle}
            </h2>
            <ul className="mt-[1.65rem] space-y-3">
              {quickLinks.map((l) => (
                <li key={`${l.label}-${l.url}`}>
                  <FooterLink href={l.url} className={linkCls}>
                    {l.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Our Expertise */}
          <nav aria-labelledby="footer-expertise-heading">
            <h2 id="footer-expertise-heading" className={headingCls}>
              {data.holidaysTitle || DEFAULTS.expertiseTitle}
            </h2>
            <ul className="mt-[1.65rem] space-y-3">
              {expertiseLinks.map((l) => (
                <li key={`${l.label}-${l.url}`}>
                  <FooterLink
                    href={resolveExpertiseHref(l.label, l.url)}
                    className={linkCls}
                  >
                    {l.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Our Collections */}
          <nav aria-labelledby="footer-collections-heading">
            <h2 id="footer-collections-heading" className={headingCls}>
              Our Collections
            </h2>
            <ul className="mt-[1.65rem] space-y-3">
              {collectionLinks.map((l) => (
                <li key={l.url}>
                  <FooterLink href={l.url} className={linkCls}>
                    {l.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#D68921]/40 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p className="text-[15px] text-[#f2e9dd]">
            {data.copyright || DEFAULTS.copyright}
          </p>
          <ul className="flex flex-wrap items-center gap-y-2">
            {legalLinks.map((l) => (
              <li
                key={`${l.label}-${l.url}`}
                className="border-l border-[#D68921]/40 px-4 first:border-l-0 first:pl-0 last:pr-0"
              >
                <FooterLink
                  href={l.url}
                  className="text-[15px] text-[#f2e9dd] transition-colors hover:text-[#D68921] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]"
                >
                  {l.label}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
