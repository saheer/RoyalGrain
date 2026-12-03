import Link from "next/link";
import LeafAccent from "@/components/LeafAccent";
import { ArrowIcon } from "@/components/FeaturedParts";
import ExpertiseIcon from "@/components/ExpertiseIcon";
import { playfair } from "@/app/fonts";

type Entry = { slug: string; label: string; description: string; icon?: string | null };

// "Explore our expertise areas" on /our-expertise: one card per expertise page. The list comes
// from Sanity (Expertise Pages), so a new or renamed page shows up here automatically.
export default function ExpertiseLinksSection({ pages }: { pages: Entry[] }) {
  if (pages.length === 0) return null;

  return (
    <section
      aria-labelledby="expertise-areas"
      className="relative isolate overflow-hidden bg-[#FEF8F0] py-16 lg:py-24"
    >
      <LeafAccent corner="bottom-left" variant={2} />
      <div className="mx-auto max-w-[1338px] px-6 lg:px-12">
        <span aria-hidden className="mb-5 block h-0.5 w-12 bg-[#D68921]" />
        <h2
          id="expertise-areas"
          className={`${playfair.className} max-w-[640px] text-3xl font-bold leading-[1.15] tracking-tight text-[#2F1200] lg:text-[2.5rem]`}
        >
          Explore Our Expertise Areas
        </h2>

        {/* Cards wrap and the last row is centred (3 + 2 for the five built-in pages) */}
        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {pages.map((p) => (
            <li
              key={p.slug}
              className="w-full min-w-0 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <Link
                href={`/our-expertise/${p.slug}`}
                className="group flex h-full flex-col rounded-[22px] border border-[#D68921]/70 bg-[#FEF3E6] p-5 shadow-[0_22px_44px_-26px_rgba(47,18,0,0.35)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_28px_50px_-24px_rgba(47,18,0,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <span
                    aria-hidden
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F6DDB8] text-[#2F1200] sm:h-16 sm:w-16"
                  >
                    <ExpertiseIcon
                      name={p.icon || "leaf"}
                      className="h-7 w-7 sm:h-8 sm:w-8"
                    />
                  </span>
                  <span aria-hidden className="w-px shrink-0 self-stretch bg-[#D68921]/70" />
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`${playfair.className} break-words text-xl font-bold leading-snug text-[#2F1200] lg:text-[1.35rem]`}
                    >
                      {p.label}
                    </h3>
                    {p.description && (
                      <p className="mt-2 line-clamp-4 break-words text-[14.5px] leading-[1.65] text-[#432115]">
                        {p.description}
                      </p>
                    )}
                  </div>
                </div>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-[#2F1200]">
                  Learn more
                  <ArrowIcon className="h-4 w-4 text-[#D68921] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
