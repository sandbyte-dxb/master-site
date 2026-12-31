/* eslint-disable @next/next/no-img-element */
import PillLink from "./PillLink";
import { keepCaseWords } from "@/app/components/common/KeepCase";

export interface PartnerHeroData {
  art?: string; // product art on the right, faded at the edges
  // wide photo instead of the centred product art (Sophos category pages): its width/height ratio and
  // the point of the photo (0 to 1 across and down) placed at the centre of the art box
  artFocus?: { ratio: string; x: number; y: number };
  // opt-in light banner: a bright photo behind the whole hero with dark text over its empty left side
  // (smaller and faded to white beside the copy below xl), and its own crop above the copy on phones.
  // wideFrom1440 (optional, default off): keep that smaller photo (at the bottom right, faded at the top) up to 1439px
  // and show the wide photo from 1440px instead of 1280px, for a photo whose logo would sit behind the text at 1280–1439px
  photo?: { desktop: string; mobile: string; alt: string; wideFrom1440?: boolean };
  badge?: { src: string; alt: string }; // partner badge above the tag; category pages show crumbs instead
  crumbs?: { label: string; href?: string }[]; // href only where the page exists; the last one is white
  tag: string;
  heading: [string, string]; // white line, light-blue line
  sub: string;
  // hideUrl (optional, off by default): same-page target ("#…") as a button, so no address shows on hover
  primary: { text: string; href: string; hideUrl?: boolean };
  secondary: { text: string; href: string; hideUrl?: boolean };
  stats: { value: string; label: string }[];
}

// Navy hero: partner badge (or crumbs), two-line heading, intro, two buttons and a row of stats; art on the right
// (behind the copy, dimmed, up to 1000px; a strip above the copy on phones)
export default function PartnerHero({ data }: { data: PartnerHeroData }) {
  const photo = data.photo;
  return (
    <section className={`relative overflow-clip rounded-2xl ${photo ? "bg-white" : "bg-[#000c27] text-white"}`}>
      {photo ? (
        <div className="absolute inset-x-0 top-0 h-[340px] min-[761px]:bottom-0 min-[761px]:h-auto">
          <picture>
            <source media="(min-width: 761px)" srcSet={photo.desktop} />
            <img
              src={photo.mobile}
              alt={photo.alt}
              fetchPriority="high"
              className={
                photo.wideFrom1440
                  ? "size-full object-cover min-[761px]:max-[1440px]:absolute min-[761px]:max-[1440px]:bottom-0 min-[761px]:max-[1440px]:right-0 min-[761px]:max-[1440px]:h-auto min-[761px]:max-[1440px]:w-[112%] min-[761px]:max-[1440px]:max-w-none min-[761px]:max-[1440px]:[mask-image:linear-gradient(180deg,transparent,#000_35%)] min-[1440px]:object-right"
                  : "size-full object-cover min-[761px]:max-xl:absolute min-[761px]:max-xl:bottom-0 min-[761px]:max-xl:right-0 min-[761px]:max-xl:h-auto min-[761px]:max-xl:w-[112%] min-[761px]:max-xl:max-w-none min-[761px]:max-xl:[mask-image:linear-gradient(180deg,transparent,#000_35%)] xl:object-right"
              }
            />
          </picture>
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-[linear-gradient(0deg,#fff_0%,transparent_22%)] min-[761px]:bg-[linear-gradient(90deg,#fff_25%,transparent_55%)] ${photo.wideFrom1440 ? "min-[1440px]:bg-none" : "xl:bg-none"}`}
          />
        </div>
      ) : (
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[240px] overflow-hidden [mask-image:linear-gradient(180deg,#000_70%,transparent)] min-[761px]:bottom-0 min-[761px]:h-auto min-[761px]:opacity-25 min-[761px]:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_94%,transparent)] min-[1001px]:left-auto min-[1001px]:w-1/2 min-[1001px]:opacity-100"
      >
        {data.artFocus ? (
          <i
            className="absolute left-1/2 top-1/2 h-full bg-[length:100%_100%] bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${data.art}')`,
              aspectRatio: data.artFocus.ratio,
              translate: `${-data.artFocus.x * 100}% ${-data.artFocus.y * 100}%`,
            }}
          />
        ) : (
          <i
            className="absolute left-1/2 top-1/2 aspect-[900/604] h-full -translate-x-1/2 -translate-y-1/2 bg-[length:100%_100%] bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${data.art}')` }}
          />
        )}
      </div>
      )}

      <div className={`container relative pb-12 min-[761px]:pt-[59px] ${photo ? "pt-[356px]" : "pt-[230px]"}`}>
        <div className={photo ? "min-[761px]:max-w-[52%] xl:max-w-[min(860px,46%)]" : "min-[1001px]:max-w-[min(860px,50%)]"}>
          {/* Breadcrumb hidden for now; uncomment to show it again
{data.crumbs && (
            <nav aria-label="Breadcrumb" className="mb-[51px] text-[13px] leading-[1.5] text-[#afc0e4]">
              {data.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i > 0 && <span className="mx-2 opacity-60">/</span>}
                  {i === data.crumbs!.length - 1 ? (
                    <span className="text-white" aria-current="page">
                      {c.label}
                    </span>
                  ) : c.href ? (
                    <a href={c.href} className="hover:text-white">
                      {c.label}
                    </a>
                  ) : (
                    c.label
                  )}
                </span>
              ))}
            </nav>
          )} */}
          {data.badge && (
            <div className="mb-7 inline-flex items-center rounded-xl bg-white px-4 py-2.5">
              <img src={data.badge.src} alt={data.badge.alt} width={152} height={36} fetchPriority="high" className="block h-auto w-[150px]" />
            </div>
          )}
          <div className="flex gap-2">
            <span aria-hidden="true" className={`relative top-2 size-2.5 min-w-2.5 ${photo ? "bg-primary" : "bg-[#7fb2ff]"}`} />
            <span className={`text-[12px] uppercase leading-[2.167] md:text-18 md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445] ${photo ? "text-[#4f4f4f]" : "text-[#c9d5ee]"}`}>{keepCaseWords(data.tag)}</span>
          </div>
          <h1 className={`mt-4 text-[30px] font-normal leading-[1.067] tracking-[-0.01em] text-balance md:mt-[26px] lg:text-[46px] lg:leading-[1.3045] 3xl:text-[56px] 3xl:leading-[1.0715] ${photo ? "text-[#4f4f4f]" : ""}`}>
            <span className="block">{data.heading[0]}</span> <span className={`block ${photo ? "text-primary" : "text-[#7fb2ff]"}`}>{data.heading[1]}</span>
          </h1>
          {/* wideFrom1440: a narrower description from 1440 to 1599px, where the wide photo starts and its logo would
              otherwise sit behind the last words */}
          <p className={`mt-4 text-[18px] leading-[1.78] tracking-[-0.03em] min-[1800px]:text-[24px] min-[1800px]:leading-[1.67] ${photo ? "text-[#4f4f4f]" : "text-[#d3dcf0]"}${photo?.wideFrom1440 ? " min-[1440px]:max-[1600px]:max-w-[480px]" : ""}`}>{data.sub}</p>
          <div className="flex flex-wrap gap-4 pt-12">
            <PillLink href={data.primary.href} text={data.primary.text} arrow hideUrl={data.primary.hideUrl} />
            <PillLink href={data.secondary.href} text={data.secondary.text} kind={photo ? "light" : "outline"} hideUrl={data.secondary.hideUrl} />
          </div>
        </div>

        <div className={`mt-[47px] grid grid-cols-2 gap-5 min-[761px]:gap-x-7 min-[761px]:gap-y-4 ${photo ? "min-[761px]:max-w-[50%] xl:max-w-[min(690px,43%)] xl:grid-cols-3 xl:gap-x-4 2xl:max-w-[min(690px,46%)] 2xl:gap-x-7" : "min-[761px]:grid-cols-[repeat(auto-fill,minmax(0,202px))]"}`}>
          {data.stats.map((s) => (
            <div key={s.label}>
              <b className={`block font-medium leading-[1.33] tracking-[-0.03em] min-[761px]:whitespace-nowrap ${photo ? "text-[22px] text-primary xl:text-[18px] 2xl:text-[24px]" : "text-[24px] text-[#7fb2ff]"}`}>{s.value}</b>
              <span className={`mt-2 block text-[16px] leading-[1.2] ${photo ? "text-[#4f4f4f]" : "text-[#c9d5ee]"}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
