"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import CollectionsMenuPanel, {
  cleanMenuItems,
  type MenuItem,
} from "@/components/CollectionsMenuPanel";
import { FALLBACK_COLLECTIONS } from "@/lib/collections";
import { EXPERTISE_PAGES } from "@/lib/expertisePages";

const NAV = [
  { label: "About Us", href: "/about-us" },
  { label: "Explore Collections", href: "/explore-collections" },
  { label: "Our Expertise", href: "/our-expertise" },
  { label: "Instagram Feed", href: "/instagram-feed" },
  { label: "Design Guide", href: "/design-guide" },
  { label: "Contact Us", href: "/contact-us" },
];

// Desktop / laptop (lg and up): logo in the centre, three links on each side.
// Mobile and tablet keep using the full NAV list in the hamburger menu.
const LEFT_NAV = NAV.slice(0, 3);
const RIGHT_NAV = NAV.slice(3);

const LOGO_WHITE = "/RoyalGrain_logo_1.webp";
const LOGO_BLUE = "/RoyalGrain_logo_1.webp";

// The sticky bar appears after SHOW_AT and hides again at HIDE_AT (hysteresis).
const SHOW_AT = 80;
const HIDE_AT = 80;

type Variant = "top" | "sticky";

type MenuKey = "collections" | "expertise";

// Nav items that open the full-width dropdown slider
const MENUS: Record<string, { key: MenuKey; title: string; href: string }> = {
  "Explore Collections": {
    key: "collections",
    title: "Explore Collections",
    href: "/explore-collections",
  },
  "Our Expertise": {
    key: "expertise",
    title: "Our Expertise",
    href: "/our-expertise",
  },
};
const MENU_KEYS: MenuKey[] = ["collections", "expertise"];
const MENU_API: Record<MenuKey, string> = {
  collections: "/api/collections-menu",
  expertise: "/api/expertise-menu",
};

// Shown until the lists load (and whenever Sanity has nothing)
const FALLBACK_MENUS: Record<MenuKey, MenuItem[]> = {
  collections: FALLBACK_COLLECTIONS.map((c) => ({
    id: c._id,
    title: c.title,
    href: `/explore-collections/${c.slug}`,
    image: c.image,
    imageAlt: c.imageAlt,
    hotspot: c.hotspot,
  })),
  expertise: EXPERTISE_PAGES.map((p) => ({
    id: p.slug,
    title: p.label,
    href: `/our-expertise/${p.slug}`,
    icon: p.menuIcon,
  })),
};

type MenuControl = {
  open: boolean;
  panelId: string;
  onEnter: () => void;
  onLeave: () => void;
  onToggle: () => void;
};

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const linkCls =
  "flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

// One side of the desktop nav. At the top of the page (variant "top") the links sit in a
// translucent dark panel with thin gold dividers; in the sticky bar they are plain links.
function NavGroup({
  items,
  variant,
  side,
  menus,
}: {
  items: typeof NAV;
  variant: Variant;
  side: "left" | "right";
  menus: Record<MenuKey, MenuControl>;
}) {
  const top = variant === "top";
  return (
    <nav
      aria-label={side === "left" ? "Main left" : "Main right"}
      className={[
        "hidden items-center text-[15px] lg:flex xl:text-[17px]",
        side === "left" ? "justify-self-start" : "justify-self-end",
        top ? "h-14 gap-5 xl:gap-8" : "gap-6 xl:gap-10",
      ].join(" ")}
    >
      {items.map((item, i) => {
        const m = MENUS[item.label] ? menus[MENUS[item.label].key] : null;
        return (
          <span key={item.label} className="contents">
            {top && i > 0 && (
              <span
                aria-hidden
                className="h-4 w-px shrink-0 bg-brand-gold/50"
              />
            )}
            {m ? (
              <span
                className="relative flex items-center gap-1"
                onMouseEnter={m.onEnter}
                onMouseLeave={m.onLeave}
              >
                {/* invisible hover bridge from the trigger down to the dropdown panel, so a slow
                  pointer never leaves the hover area on its way to the cards */}
                {m.open && (
                  <span
                    aria-hidden
                    className="absolute -inset-x-6 top-full hidden h-16 lg:block"
                  />
                )}
                <Link href={item.href} className={linkCls} onFocus={m.onEnter}>
                  {item.label}
                </Link>
                <button
                  type="button"
                  onClick={m.onToggle}
                  aria-expanded={m.open}
                  aria-controls={m.panelId}
                  aria-label={`Show ${item.label} menu`}
                  className="rounded p-1 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                  <Chevron open={m.open} />
                </button>
              </span>
            ) : (
              <Link href={item.href} className={linkCls}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

// Mobile / tablet only: round gold-ringed buttons beside the menu toggle (44px tap area)
const CONTACT_EMAIL_HREF = "mailto:royalgrainwood@gmail.com";
const roundCls =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E3A035] text-[#F5C47A] transition-colors hover:bg-[#E3A035]/15 active:bg-[#E3A035]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A035]";

type BarProps = {
  phoneHref: string | null;
  variant: Variant;
  open: boolean; // mobile menu
  onToggle: () => void;
  onNavigate: () => void;
  active: boolean; // this layer is the visible one
  menuItems: Record<MenuKey, MenuItem[]>;
  onIntent: (key: MenuKey) => void; // first hover / focus: load that list
};

// One bar (logo + nav + mobile menu), rendered once per layer
function HeaderBar({
  phoneHref,
  variant,
  open,
  onToggle,
  onNavigate,
  active,
  menuItems,
  onIntent,
}: BarProps) {
  const sticky = variant === "sticky";
  const menuId = `mobile-menu-${variant}`;

  // Desktop dropdowns: open on hover / focus, close shortly after the pointer leaves both the
  // trigger AND the panel (the delay + the invisible bridge under the trigger keep it open while
  // the pointer travels down to the cards). Only one dropdown is open at a time.
  const [openKey, setOpenKey] = useState<MenuKey | null>(null);
  const [mobileKey, setMobileKey] = useState<MenuKey | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const openMenu = useCallback(
    (key: MenuKey) => {
      window.clearTimeout(timer.current);
      onIntent(key);
      setOpenKey(key);
    },
    [onIntent],
  );
  const closeSoon = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenKey(null), 250);
  }, []);
  const closeNow = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpenKey(null);
  }, []);

  useEffect(() => {
    if (!active) closeNow();
  }, [active, closeNow]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeNow();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openKey, closeNow]);

  const menus = Object.fromEntries(
    MENU_KEYS.map((key) => [
      key,
      {
        open: openKey === key,
        panelId: `${key}-menu-${variant}`,
        onEnter: () => openMenu(key),
        onLeave: closeSoon,
        onToggle: () => (openKey === key ? closeNow() : openMenu(key)),
      } satisfies MenuControl,
    ]),
  ) as Record<MenuKey, MenuControl>;

  return (
    <>
      {/* < lg: logo left; email, call and menu buttons right.
          >= lg: 3-column grid, [left links] [centred logo] [right links]. */}
      <div
        className={[
          "mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-3 py-3 min-[360px]:px-4",
          "lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-0 lg:px-8 lg:py-0",
          sticky ? "lg:h-[82px]" : "lg:h-[82px]",
        ].join(" ")}
      >
        <NavGroup
          items={LEFT_NAV}
          variant={variant}
          side="left"
          menus={menus}
        />

        {/* Logo cell: its width reserves the space in the middle of the bar. */}
        <div
          className={[
            "shrink-0 lg:relative lg:h-[70px]",
            sticky ? "lg:w-[70px]" : "lg:w-[70px]",
          ].join(" ")}
        >
          <Link
            href="/"
            aria-label="Royal Grain – Home"
            className="block shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:absolute lg:left-0 lg:top-[5px] lg:z-10"
          >
            {/* Eager (not `priority`): no <link rel="preload">, so the hidden sticky logo
                isn't preloaded on every page. */}
            {/* Top of the page: logo sits inside the bar (80px). Scrolled: the logo grows
                to 128px and hangs ~50px below the bottom edge of the 82px bar. */}
            <Image
              src={sticky ? LOGO_BLUE : LOGO_WHITE}
              alt="Royal Grain"
              width={300}
              height={300}
              loading="eager"
              className={[
                "h-auto w-[70px]",
                sticky
                  ? "lg:w-[70px] lg:drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]"
                  : "lg:w-[70px]",
              ].join(" ")}
            />
          </Link>
        </div>

        <NavGroup
          items={RIGHT_NAV}
          variant={variant}
          side="right"
          menus={menus}
        />

        <div className="flex items-center gap-2 min-[360px]:gap-3 lg:hidden">
          <a
            href={CONTACT_EMAIL_HREF}
            aria-label="Email Royal Grain"
            className={roundCls}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
              aria-hidden
            >
              <path d="M3 5h18a1 1 0 0 1 .6.2L12 12.4 2.400 5.2A1 1 0 0 1 3 5Zm-1 2.500 6.200 4.700L2 17.800V7.500Zm20 0v10.300l-6.200-5.600L22 7.500ZM9.400 13.100l2.600 2 2.600-2 6.500 5.900H2.900l6.500-5.900Z" />
            </svg>
          </a>
          {phoneHref && (
            <a
              href={phoneHref}
              aria-label="Call Royal Grain"
              className={roundCls}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
                aria-hidden
              >
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1l-2.3 2.2Z" />
              </svg>
            </a>
          )}
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#FDF3E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3A035]"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden
            >
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop dropdowns: full width, directly under the bar. z-0 keeps them below the logo
          (z-10), whose bottom edge hangs a few px under the bar. */}
      {MENU_KEYS.map((key) => {
        const meta = Object.values(MENUS).find((m) => m.key === key)!;
        const isOpen = openKey === key;
        return (
          <div
            key={key}
            id={menus[key].panelId}
            inert={!isOpen}
            onMouseEnter={() => openMenu(key)}
            onMouseLeave={closeSoon}
            className={[
              "absolute inset-x-0 top-full z-0 hidden border-t border-[#EBD3AE] bg-[#FEF8F0] shadow-[0_24px_40px_-24px_rgba(47,18,0,0.45)] lg:block",
              "transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none",
              isOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-1 opacity-0",
            ].join(" ")}
          >
            <CollectionsMenuPanel
              title={meta.title}
              viewAllHref={meta.href}
              items={menuItems[key]}
              onNavigate={closeNow}
            />
          </div>
        );
      })}

      {/* Mobile menu panel */}
      {open && (
        <nav
          id={menuId}
          aria-label="Mobile"
          className={`mx-6 mb-4 flex flex-col gap-4 rounded-xl p-6 text-lg lg:hidden ${
            sticky
              ? "border border-[#EBD3AE] bg-[#FEF8F0] text-[#2F1200] shadow-lg"
              : "bg-[#2F1200]/95 text-[#f2e9dd]"
          }`}
        >
          {NAV.map((item) => {
            const meta = MENUS[item.label];
            if (!meta) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onNavigate}
                  className="transition-opacity hover:opacity-70"
                >
                  {item.label}
                </Link>
              );
            }
            const expanded = mobileKey === meta.key;
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      onIntent(meta.key);
                      setMobileKey(expanded ? null : meta.key);
                    }}
                    aria-expanded={expanded}
                    aria-label={`Show ${item.label} menu`}
                    className="-m-2 p-2"
                  >
                    <Chevron open={expanded} />
                  </button>
                </div>
                {expanded && (
                  <ul className="mt-3 flex flex-col gap-3 border-l border-[#D68921]/50 pl-4 text-base">
                    {cleanMenuItems(menuItems[meta.key]).map((c, i) => (
                      <li key={`${c.href}-${i}`}>
                        <Link
                          href={c.href}
                          onClick={onNavigate}
                          className="block break-words transition-opacity hover:opacity-70"
                        >
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </>
  );
}

export default function HeaderClient({
  phoneHref,
}: {
  phoneHref: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const stuckRef = useRef(false);

  // Lists for the dropdowns: the built-in items at first, replaced by the Sanity lists the
  // first time a menu is used (one request per menu, shared by both header layers).
  const [menuItems, setMenuItems] =
    useState<Record<MenuKey, MenuItem[]>>(FALLBACK_MENUS);
  const loadedRef = useRef<Record<MenuKey, boolean>>({
    collections: false,
    expertise: false,
  });
  const loadMenu = useCallback((key: MenuKey) => {
    if (loadedRef.current[key]) return;
    loadedRef.current[key] = true;
    fetch(MENU_API[key])
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list: MenuItem[]) => {
        const clean = cleanMenuItems(Array.isArray(list) ? list : []);
        if (clean.length > 0)
          setMenuItems((prev) => ({ ...prev, [key]: clean }));
      })
      .catch(() => {
        loadedRef.current[key] = false; // try again on the next hover
      });
  }, []);

  // Sticky bar: appears after SHOW_AT, hides at HIDE_AT
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const next = stuckRef.current ? y > HIDE_AT : y > SHOW_AT;
      if (next !== stuckRef.current) {
        stuckRef.current = next;
        setStuck(next);
        setOpen(false); // never leave a menu open on the layer that just left
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  const shared = {
    phoneHref,
    onToggle: toggle,
    onNavigate: close,
    menuItems,
    onIntent: loadMenu,
  };

  return (
    <>
      {/* Layer 1: top of the page, transparent with white text + white logo */}
      <header
        data-header
        inert={stuck}
        className="absolute inset-x-0 top-0 z-40 bg-[#2F1200]/90 text-[#f2e9dd] lg:bg-transparent"
      >
        <HeaderBar
          variant="top"
          open={open && !stuck}
          active={!stuck}
          {...shared}
        />
      </header>

      {/* Layer 2: sticky white bar + blue logo (hidden = slid up, transparent, no shadow) */}
      <header
        data-header
        inert={!stuck}
        aria-hidden={!stuck}
        className={[
          "fixed inset-x-0 top-0 z-50  bg-[#2F1200] text-[#f2e9dd]",
          "transition-[transform,opacity,visibility,box-shadow] duration-300 ease-out will-change-transform motion-reduce:transition-none",
          stuck
            ? "visible translate-y-0  opacity-100 shadow-[0_4px_20px_rgba(47,18,0,0.08)]"
            : "invisible -translate-y-full border-transparent opacity-0 shadow-none",
        ].join(" ")}
      >
        <HeaderBar
          variant="sticky"
          open={open && stuck}
          active={stuck}
          {...shared}
        />
      </header>
    </>
  );
}
