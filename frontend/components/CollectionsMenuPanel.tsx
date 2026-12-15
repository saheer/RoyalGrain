"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { playfair } from "@/app/fonts";
import ExpertiseIcon from "@/components/ExpertiseIcon";
import { isExpertiseIcon } from "@/lib/expertiseIcons";
import { hotspotStyle, type Hotspot } from "@/lib/collections";

// One card of a header dropdown (collections or expertise pages)
export type MenuItem = {
  id?: string;
  title: string;
  href: string;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: Hotspot;
  /** ExpertiseIcon key, shown on the card while it has no photo */
  icon?: string | null;
};

// Cards per view: 4 on wide desktops (xl), 3 on laptops / small desktops (lg).
// Below lg the header uses the hamburger menu instead.
function usePerView() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const update = () => setN(mq.matches ? 4 : 3);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return n;
}

// Drops entries without a link and repeated links, so every card has a unique key
export function cleanMenuItems(list: MenuItem[] | null | undefined): MenuItem[] {
  const seen = new Set<string>();
  const out: MenuItem[] = [];
  for (const c of list ?? []) {
    if (!c?.href || !c?.title || seen.has(c.href)) continue;
    seen.add(c.href);
    out.push(c);
  }
  return out;
}

const navBtn =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[#D68921]/70 text-[#301200] transition-colors hover:bg-[#D68921] hover:text-[#301200] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D68921] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";

// Full-width dropdown under "Explore Collections": a slider of collection cards.
export default function CollectionsMenuPanel({
  title,
  viewAllHref,
  items: rawItems,
  onNavigate,
}: {
  title: string;
  viewAllHref: string;
  items: MenuItem[];
  onNavigate: () => void;
}) {
  const perView = usePerView();
  const items = useMemo(() => cleanMenuItems(rawItems), [rawItems]);
  const [start, setStart] = useState(0);
  const count = items.length;
  const maxStart = Math.max(0, count - perView);
  const at = Math.min(start, maxStart);
  const pages = Math.max(1, Math.ceil(count / perView));
  const page = Math.min(pages - 1, Math.floor(at / perView) + (at % perView ? 1 : 0));
  const slider = count > perView;

  const go = (next: number) => setStart(Math.max(0, Math.min(maxStart, next)));

  return (
    <div className="mx-auto max-w-[1280px] px-8 py-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link
          href={viewAllHref}
          onClick={onNavigate}
          className={`${playfair.className} text-xl font-bold text-[#301200] hover:text-[#D68921]`}
        >
          {title}
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={viewAllHref}
            onClick={onNavigate}
            className="text-sm font-semibold text-[#D68921] hover:underline"
          >
            View all →
          </Link>
          {slider && (
            <>
              <button
                type="button"
                className={navBtn}
                onClick={() => go(at - perView)}
                disabled={at <= 0}
                aria-label="Previous collections"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                className={navBtn}
                onClick={() => go(at + perView)}
                disabled={at >= maxStart}
                aria-label="Next collections"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="-mx-2.5 overflow-hidden">
        <ul
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${at * (100 / perView)}%)` }}
        >
          {items.map((c, i) => {
            const visible = i >= at && i < at + perView;
            return (
              <li
                key={`${c.href}-${i}`}
                aria-hidden={!visible}
                style={{ width: `${100 / perView}%` }}
                className="min-w-0 flex-none px-2.5"
              >
                <Link
                  href={c.href}
                  onClick={onNavigate}
                  tabIndex={visible ? 0 : -1}
                  className="group/card block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D68921]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#EBD3AE] bg-gradient-to-br from-[#4a2410] via-[#301200] to-[#280F01] transition-colors group-hover/card:border-[#D68921]">
                    {!c.image && isExpertiseIcon(c.icon) && (
                      <span className="absolute inset-0 flex items-center justify-center text-[#E3A035]">
                        <ExpertiseIcon name={c.icon} className="h-12 w-12" />
                      </span>
                    )}
                    {c.image && (
                      <Image
                        src={c.image}
                        alt={c.imageAlt || ""}
                        fill
                        sizes="(min-width: 1280px) 300px, 240px"
                        style={hotspotStyle(c.hotspot)}
                        className="object-cover transition-transform duration-500 group-hover/card:scale-105 motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <span
                    className={`${playfair.className} mt-3 block break-words text-[15px] font-bold leading-snug text-[#301200] transition-colors group-hover/card:text-[#D68921]`}
                  >
                    {c.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {slider && (
        <div className="mt-4 flex justify-center gap-2" aria-hidden>
          {Array.from({ length: pages }, (_, p) => (
            <span
              key={p}
              className={`h-1.5 rounded-full transition-all ${
                p === page ? "w-6 bg-[#D68921]" : "w-1.5 bg-[#D68921]/35"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
