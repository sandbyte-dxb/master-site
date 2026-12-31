import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LogoSlider from "@/app/components/common/LogoSlider";
import type { PartnerTile } from "./types";
import { TINT } from "./ui";

// Logo sizes: files cropped to the logo itself, and files with white space around the logo (as on the home page)
const TIGHT = "h-auto max-h-[26px] max-w-full lg:max-h-[34px] lg:max-w-[140px] 2xl:max-h-[44px] 2xl:max-w-[165px]";
const BOXED = "h-auto max-h-[38px] max-w-full lg:max-h-[50px] 2xl:max-h-[73px]";

const TILE = "flex min-h-[110px] items-center justify-center rounded-xl border border-dashed border-[#cfd6e4] bg-[#fdfdfd] p-5";

// Two or three logos: wide dashed tiles in one row (three: from 768px; on phones two, then the third full width)
function Tiles({ logos }: { logos: PartnerTile[] }) {
  return (
    <div className={`mt-52 grid grid-cols-2 gap-4 xl:gap-6 ${logos.length === 3 ? "md:grid-cols-3 max-md:[&>*:last-child]:col-span-2" : ""}`}>
      {logos.map((l) => {
        const logo = <Image src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-auto max-h-10 w-auto max-w-full object-contain" />;
        return l.href ? (
          <Link key={l.src} href={l.href} aria-label={l.alt.replace(/ logo$/, "")} className={TILE}>
            {logo}
          </Link>
        ) : (
          <div key={l.src} className={TILE}>
            {logo}
          </div>
        );
      })}
    </div>
  );
}

// Brand logos under a section heading (e.g. "DLP Technology Partners").
// Three logos or fewer: dashed tiles (Tiles). Four or more: same look as the home page's clients section,
// up to five in a row (three on phones); when there are more, they fade in and out in turn.
// A logo can link to the partner page.
// boxedLogos: optional, for logo files with white space around the logo, like the home page's
// links: tinted cards to partner pages under the logos, two to a row from 768px
export default function PartnerTiles({
  logos,
  links,
  boxedLogos = false,
}: {
  logos: PartnerTile[];
  links?: { title: string; text: string; href: string }[];
  boxedLogos?: boolean;
}) {
  return (
    <>
      {logos.length <= 3 ? (
        <Tiles logos={logos} />
      ) : (
        <div className="mt-4 py-4 md:mt-10.5 md:py-5 xl:py-6 3xl:mt-[66px]">
          <LogoSlider
            partnersData={logos.map((l) => ({ src: l.src, alt: l.alt, href: l.href, className: boxedLogos ? BOXED : TIGHT }))}
            keepColumns
          />
        </div>
      )}
      {links && (
        <ul className="mt-4 grid list-none grid-cols-1 gap-4 p-0 md:mt-10 md:grid-cols-2 3xl:mt-[66px]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#ebf2fd] px-6 py-[22px] ${TINT}`}>
                <span className="self-start">
                  <b className="block text-24 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{l.title}</b>
                  <span className="mt-1 block text-18 leading-[1.6] text-paragraph">{l.text}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-primary transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#1a2e6e_0%,#1a3fa0_100%)] group-hover:text-white"
                >
                  <ArrowRight className="size-5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
