import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import HeadingTag from "@/app/components/common/HeadingTag";
import SectionTag from "@/app/components/common/SectionTag";
import type { ContactSectionData } from "../types";
import CablingContactForm from "./CablingContactForm";

export default function ContactSection({
  data,
  mobileImageHeight,
  mobileImagePosition,
  mobileImageClass,
  tabletOverlay = false,
  desktopImageOnly = false,
  imageBlockOnTablet = false,
}: {
  data: ContactSectionData;
  mobileImageHeight?: number; // phones, opt-in: photo height in px (e.g. 340); left off: 220px, 280px from 640px, as before
  mobileImagePosition?: string; // phones, opt-in: the part of the photo the crop keeps (CSS object-position), e.g. "center 35%"
  mobileImageClass?: string; // phones, opt-in: extra classes on the photo, e.g. wider than the screen to leave out a faded left edge
  tabletOverlay?: boolean; // opt-in: extra white fade on tablets (768–1023px), where the copy runs full width over the photo; default off
  desktopImageOnly?: boolean; // opt-in: no photo on phones and tablets (below 1024px), only the white section; default off
  imageBlockOnTablet?: boolean; // opt-in: tablets (768–1023px) show the photo as a block above the copy, like phones, instead of behind it; default off
}) {
  return (
    <section
      id="request"
      className="relative overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
    >
      {!desktopImageOnly && (
        <div
          className={`relative ${imageBlockOnTablet ? "lg:hidden" : "md:hidden"} ${mobileImageHeight ? "" : "h-[220px] sm:h-[280px]"}`}
          style={mobileImageHeight ? { height: `${mobileImageHeight}px` } : undefined}
        >
          <Image
            src={data.mobileImage ?? data.image}
            alt={data.imageAlt}
            fill
            sizes="100vw"
            className={`${data.mobileImage ? "object-cover object-center" : "object-cover object-right"}${mobileImageClass ? ` ${mobileImageClass}` : ""}`}
            style={mobileImagePosition ? { objectPosition: mobileImagePosition } : undefined}
          />
          <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
        </div>
      )}

      <div className={`absolute inset-0 hidden ${desktopImageOnly || imageBlockOnTablet ? "lg:block" : "md:block"}`}>
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />
        {tabletOverlay && (
          <div aria-hidden="true" className="absolute inset-0 lg:hidden bg-[linear-gradient(90deg,#fff_0%,#fff_55%,rgb(255_255_255/0.85)_75%,rgb(255_255_255/0.6)_100%)]" />
        )}
      </div>

      {/* grid-cols-1 (minmax(0,1fr)) + min-w-0: stop wide content such as the
          304px reCAPTCHA from stretching the column past the screen on mobile.
          From lg the form column never drops below 380px (two field columns and a
          full-size reCAPTCHA fit); on narrow desktops (1024–1200px) the copy column
          gives up the width instead. Below lg the copy stacks on top and the form sits under it (full width from md; max 542px, centered, on phones); from lg they sit side by side, form a little over half the row and aligned to its right edge. */}
      <div className="container relative z-[1] grid grid-cols-1 gap-10 py-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8 lg:py-82 xl:gap-10">
        <div className="min-w-0">
          <SectionTag text={data.tag} />
          <div className="mt-4 xl:mt-6.5">
            <HeadingTag
              as="h2"
              text={data.heading}
              highlightLast={data.highlightLast ?? 14}
              className="text-heading"
              titlebrake="hidden"
            />
          </div>
          <p className="mt-6 max-w-[65ch] text-[18px] leading-[1.45] text-paragraph">{data.description}</p>
          {/* Optional ticked points (same look as the FooterCta points): two columns while the copy is full width, one beside the form */}
          {data.points && data.points.length > 0 && (
            <ul className="mt-7 grid w-fit grid-cols-1 gap-3 md:grid-cols-[max-content_max-content] md:gap-x-10 lg:grid-cols-1">
              {data.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.75 2.75L2.75 4.75L6.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[18px] leading-[1.45] text-primary">{point}</span>
                </li>
              ))}
            </ul>
          )}
          {data.steps.length > 0 && (
          <ol className="mt-7 space-y-4">
            {data.steps.map(([title, copy], index) => (
              <li key={title} className="flex gap-5">
                <span className="text-[24px] leading-[1.25] text-primary">0{index + 1}</span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium leading-[1.45] text-primary">{title}</h3>
                  <p className="mt-1 text-[18px] leading-[1.45] text-paragraph">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
          )}
          {data.callLabel && (
            <p className="mt-7 text-[18px] leading-[1.45] text-paragraph">{data.callLabel}</p>
          )}
          <Link href={data.phoneHref} className={`${data.callLabel ? "mt-3" : "mt-7"} inline-flex min-h-[58px] max-w-full items-center gap-3 rounded-full border border-primary px-8 py-4 text-[18px] leading-none whitespace-nowrap text-primary sm:px-[52px] sm:text-[20px] md:max-lg:px-8`}>
            <Phone size={22} strokeWidth={1.5} className="shrink-0" />{data.phone}
          </Link>
        </div>

        <div className="mx-auto w-full min-w-0 lg:mr-0 lg:max-w-[542px] md:max-w-none rounded-2xl border border-[#E8E8E8] bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(0,0,0,0.08)] lg:border-white/80 lg:bg-white/90 lg:shadow-[0_8px_30px_rgb(0_0_0_/_0.12)] lg:backdrop-blur-md">
          <h3 className="text-[24px] font-medium leading-[1.35] tracking-[-0.03em] text-primary">{data.formTitle}</h3>
          {data.formSubtitle && (
            <p className="mt-1 text-[18px] leading-[1.45] text-paragraph">{data.formSubtitle}</p>
          )}
          <CablingContactForm data={data} />
        </div>
      </div>
    </section>
  );
}
