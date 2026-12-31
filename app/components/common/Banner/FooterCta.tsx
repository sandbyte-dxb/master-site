"use client";


import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag"; 
import CustomButton from "../CustomButton";
import Image from "next/image";
import type { CSSProperties } from "react";
 

export interface FeatureItem { 
    backgroundImage: string;
    backgroundImageAlt?: string;
    mobbanner: string;
    // Opt-in: tablets (768–1279px), a photo of its own at the right, at the section's full height (or fitted in the
    // box set by the tabletImageBox prop), in place of the desktop photo and its white gradient; use one with white
    // space on its left, so the text stays on white. Off by default.
    tabletImage?: string;
    tag: string;
    heading: string;
    highlightLast: number;
    description?: string;
    cta: string;
    ctaHref?: string;
    ctaHideUrl?: boolean; // same-page ctaHref ("#…"): a button instead of a link, so no address shows on hover (default off)
    secondaryCta?: string;
    secondaryCtaHref?: string;
    secondaryIcon?: string; // lucide icon shown before the second button's text (e.g. "Phone"); the button then has no arrow
    tertiaryCta?: string; // optional third button, styled like the second (e.g. the email address)
    tertiaryCtaHref?: string;
    tertiaryIcon?: string; // lucide icon shown before the third button's text (e.g. "Mail"); the button then has no arrow
    points?: string[];
}

interface ctaProps {
  data: FeatureItem; 
  descclass?:string;
  sectionspace?:string; // spacing of the text block; its top padding applies from 768px (phones show the photo above the text)
  mobileImageRatio?: string; // phones: shape of the photo block above the text, cropped to fit (default "4/3")
  mobileImagePosition?: string; // phones: which part of the photo the crop keeps (default "center"), e.g. "top"
  mobileImageHeight?: number; // phones, opt-in: a fixed height in px for the photo block (e.g. 340), in place of mobileImageRatio
  mobileImageMaxHeight?: number; // phones, opt-in, with mobileImageRatio: largest height in px (e.g. 440); wider phones crop the photo to it
  smoothMobileFade?: boolean; // phones, opt-in: a taller, gradual fade from the photo into the white text area (default: short fade)
  hideOverlay?: boolean; // from 768px: leave out the white gradient over the photo (default off)
  hideMobileFade?: boolean; // phones, opt-in: leave out the white fade at the bottom of the photo (default off)
  hideOverlay3xl?: boolean; // opt-in: keep the white gradient below 3xl (1715px) and leave it out from 3xl up
  lightOverlay?: boolean; // opt-in: from 1280px a shorter white gradient that ends before the right side, so the subject there stays clear; 768-1279px: points in one column (default off)
  // Opt-in: tablets (768–1279px), a white gradient that reaches further right behind the text, so lines that run over
  // the photo stay readable; 1024–1279px it ends sooner, so more of the photo shows. No effect with hideOverlay. Default off.
  tabletOverlay?: boolean;
  stackPoints?: boolean; // opt-in: points in one column at every width, for longer points such as next steps (default: two columns from 768px)
  // Opt-in: image quality of the CTA photos (mobile and desktop <Image>), e.g. 90. Must be listed in
  // images.qualities in next.config.ts. Off by default: 75, as before.
  imageQuality?: number;
  // Opt-in, with data.tabletImage: Tailwind classes for the left edge of a box the tablet photo is fitted into, at its
  // right (e.g. "md:left-[540px] lg:left-[564px]", just past the text), so its size follows the free width and it keeps
  // clear of the text at any screen height. Off by default: the photo fills the section height at the right.
  tabletImageBox?: string;
  // Opt-in: leave out the white gradient over the photo from this screen width up, in px, e.g. 1280 (xl), for photos
  // whose empty side keeps the text readable on its own; smaller screens keep it. As in BannerMain. Off by default.
  hideOverlayFrom?: number;
  // Opt-in, for photos with a dark empty side: from 768px up, light text and a dark gradient in place of the white one
  // (hideOverlay and hideOverlayFrom still apply). Phones keep the light layout. Same idea as in BannerMain. Off by default.
  darkModeDesktopOnly?: boolean;
  darkTone?: string; // with darkModeDesktopOnly: six-digit hex colour of the dark gradient, taken from the photo's empty side (default "#1f1f1f")
  // Opt-in: a CSS background image, usually a gradient (e.g. "linear-gradient(90deg, #f5eae4 0%, #f5eae4 74%,
  // rgb(245 234 228 / 0) 86%)"), that replaces the white gradient over the photo from 768px; hideOverlay and
  // hideOverlayFrom still apply. Off by default.
  customFade?: string;
  // No longer used: phones now show the photo as its own block above the text. Kept so existing pages still compile.
  mobileBgSize?: string;
  mobileFadeRatio?: string;
}

export default function FooterCta({ data, descclass, sectionspace = "", mobileImageRatio = "4/3", mobileImagePosition = "center", mobileImageHeight, mobileImageMaxHeight, smoothMobileFade = false, hideMobileFade = false, hideOverlay = false, hideOverlay3xl = false, lightOverlay = false, tabletOverlay = false, stackPoints = false, imageQuality = 75, tabletImageBox, hideOverlayFrom, darkModeDesktopOnly = false, darkTone = "#1f1f1f", customFade }: ctaProps) {
  // hideOverlayFrom: one class per width, hidden by a media query printed once (see the <style> below)
  const hidePx = hideOverlayFrom && hideOverlayFrom > 0 ? Math.round(hideOverlayFrom) : 0;
  const hideCls = hidePx ? ` cta-overlay-hide-${hidePx}` : "";
  return (
    <section
      className={`relative flex w-full flex-col overflow-hidden rounded-2xl bg-white md:min-h-[60dvh] md:flex-row md:items-center md:bg-cover md:bg-right md:bg-no-repeat md:bg-[image:var(--cta-bg)] xl:min-h-[81.913dvh]${darkModeDesktopOnly ? " md:bg-[color:var(--cta-tone)]" : ""}`}
      style={{
        ...(data.backgroundImageAlt ? {} : { "--cta-bg": `url('${data.backgroundImage}')` }),
        ...(darkModeDesktopOnly ? { "--cta-tone": darkTone } : {}), // behind the photo, so the light text is readable while it loads
      } as CSSProperties}
    >
      {/* Phones: the mobile photo as its own block at the top, cropped to fit, fading into the white text area below */}
      <div className="relative w-full overflow-hidden rounded-t-2xl md:hidden" style={mobileImageHeight ? { height: `${mobileImageHeight}px` } : { aspectRatio: mobileImageRatio, ...(mobileImageMaxHeight ? { maxHeight: `${mobileImageMaxHeight}px` } : {}) }}>
        <Image
          src={data.mobbanner}
          alt={data.backgroundImageAlt ?? ""}
          fill
          sizes="(max-width: 767px) 100vw, 1px"
          quality={imageQuality}
          className="object-cover"
          style={{ objectPosition: mobileImagePosition }}
        />
        {hideMobileFade ? null : smoothMobileFade ? (
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.12)_25%,rgba(255,255,255,0.4)_50%,rgba(255,255,255,0.75)_72%,rgba(255,255,255,0.94)_88%,#fff_100%)]" />
        ) : (
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-transparent to-white" />
        )}
      </div>
      {/* From 768px: the desktop photo fills the section behind the text */}
      {data.backgroundImageAlt && (
        <Image
          src={data.backgroundImage}
          alt={data.backgroundImageAlt}
          fill
          sizes="(min-width: 768px) 100vw, 1px"
          quality={imageQuality}
          className={`hidden object-cover object-right ${data.tabletImage ? "xl:block" : "md:block"}`}
        />
      )}
      {/* Tablets, opt-in: the tablet photo at the right, at full height or fitted in tabletImageBox (the desktop photo and its gradient show from 1280px) */}
      {data.tabletImage && (
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 right-0 hidden bg-white bg-no-repeat md:block xl:hidden ${tabletImageBox ?? "left-0"}`}
          style={{ backgroundImage: `url('${data.tabletImage}')`, backgroundSize: tabletImageBox ? "contain" : "auto 100%", backgroundPosition: "right center" }}
        />
      )}
      {/* Opt-in: the page's own fade in place of the white (or dark) one */}
      {!hideOverlay && customFade && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 hidden ${data.tabletImage ? "xl:block" : "md:block"}${hideOverlay3xl ? " 3xl:hidden" : ""}${hideCls}`}
          style={{ backgroundImage: customFade }}
        />
      )}
      {/* White behind the text, fading to transparent on the right (desktop) */}
      {!hideOverlay && !customFade && darkModeDesktopOnly && (
        <>
          {/* Tablets: reaches further right, as the text takes up more of the width */}
          {!data.tabletImage && (
            <div
              aria-hidden="true"
              className={`absolute inset-0 hidden md:block xl:hidden${hideCls}`}
              style={{ backgroundImage: `linear-gradient(90deg, ${darkTone} 0%, ${darkTone} 45%, ${darkTone}b3 65%, ${darkTone}00 92%)` }}
            />
          )}
          {/* From 1280px: ends sooner, so the subject at the right stays clear */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 hidden xl:block${hideOverlay3xl ? " 3xl:hidden" : ""}${hideCls}`}
            style={{ backgroundImage: `linear-gradient(90deg, ${darkTone} 0%, ${darkTone} 36%, ${darkTone}d9 47%, ${darkTone}00 66%)` }}
          />
        </>
      )}
      {!hideOverlay && !customFade && !darkModeDesktopOnly && (
        <div className={`hidden ${data.tabletImage ? "xl:block" : "md:block"} ${hideOverlay3xl ? "3xl:hidden " : ""}absolute inset-0 bg-linear-to-r from-white from-40% via-white/80 via-60% to-transparent${lightOverlay ? " xl:from-36% xl:via-white/60 xl:via-50% xl:to-68%" : ""}${tabletOverlay ? " md:max-lg:from-60% md:max-lg:via-white/85 md:max-lg:via-76% md:max-lg:to-96% lg:max-xl:from-52% lg:max-xl:via-white/80 lg:max-xl:via-62% lg:max-xl:to-74%" : ""}${hideCls}`} />
      )}
      {hidePx > 0 && (
        // React puts this in <head> once per width, however many CTAs use it
        <style href={`cta-overlay-hide-${hidePx}`} precedence="default">{`@media (min-width: ${hidePx}px) { .cta-overlay-hide-${hidePx} { display: none !important; } }`}</style>
      )}
      <div className="container relative z-[1] rounded-2xl">
        <div className="" >
          <div className={`${sectionspace} py-52 relative w-fit max-md:pt-2!`}>
            <div className="relative flex flex-col gap-6 2xl:gap-6">
            <div className={darkModeDesktopOnly ? "darkstle-md" : undefined}>
              {data.tag && (
                <SectionTag text={data.tag} />
              )}
            <div className={`${data.tag ?'mt-4 md:mt-6.5':''}   ${darkModeDesktopOnly ? "headingstyle-md" : ""}`}>
              <HeadingTag
                as="h2"
                highlightLast={data.highlightLast}
                className="text-heading  md:whitespace-pre-line"
                text={data.heading}
                titlebrake="hidden " 
              />
            </div>
             {data.description &&(<div><p className={`text-18 text-paragraph ${darkModeDesktopOnly ? "md:!text-white" : ""} ${descclass} mt-4 2xl:mt-6`}>{data.description}</p></div>)}
            </div>
            {data?.points && data?.points.length > 0 &&(
            <div className={`grid grid-cols-1 w-fit gap-2 ${stackPoints ? "md:gap-3" : "md:grid-cols-[max-content_max-content] md:gap-6 xl:md:gap-x-[52px]"}${lightOverlay ? " md:max-xl:grid-cols-1! md:max-xl:gap-3!" : ""}`}>
              {data.points.map((item, i) => (
                <div className="flex gap-2 items-center" key={i}>
                  <div className="flex shrink-0 gap-2 items-center w-5 h-5 rounded-full bg-primary justify-center">
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.75 2.75L2.75 4.75L6.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className={`text-primary text-18${darkModeDesktopOnly ? " md:!text-white" : ""}`}>{item}</p>
                </div>
              ))}
            </div>
            )}
            </div>
            <div className={`pt-6 md:pt-8 flex flex-col md:flex-row md:items-center gap-4`}>
              <CustomButton  text={data.cta} dark={true} href={data.ctaHref} hideUrl={data.ctaHideUrl}
              icon="/assets/images/icons/fullarrow.svg"/>
              {data.secondaryCta && (
                <CustomButton text={data.secondaryCta} dark={false} bgButton="bg-white" href={data.secondaryCtaHref}
                leadingIcon={data.secondaryIcon}
                icon={data.secondaryIcon ? "" : "/assets/images/icons/fullarrow.svg"}/>
              )}
              {data.tertiaryCta && (
                <CustomButton text={data.tertiaryCta} dark={false} bgButton="bg-white" href={data.tertiaryCtaHref}
                leadingIcon={data.tertiaryIcon}
                icon={data.tertiaryIcon ? "" : "/assets/images/icons/fullarrow.svg"}/>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
