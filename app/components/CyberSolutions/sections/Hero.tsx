import type { ReactNode } from "react";
import BannerMain, { type SideFadeVariant } from "@/app/components/common/Banner/BannerMain";
import type { CyberSolutionContent } from "../types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page banner: tag, heading, buttons and key figures over the hero photo (its own crop on phones)
// art: optional inline illustration in place of the hero photo (e.g. the IoT page's animated building SVG)
// darkTone: white copy on a fade in this hex colour, for dark navy banner photos (e.g. the IoT page), from 768px up; phones keep the light banner. Leave off for the usual white fade
// darkMode: optional (default off), white copy on the banner's standard navy fade, from 768px up; darkTone sets the fade colour and turns this on by itself
// desktopOverlay: the full-width fade over the desktop photo (default on); false uses the banner's standard side fade instead
// sideFadeWide: with desktopOverlay false, keep that side fade on wide screens (1715px+) too
// sideFadeVariant: with desktopOverlay false, look of that side fade: "default" (current), "medium" or "light" (lighter, spread wider)
// noFade: no fade over the desktop photo (1280px+); tablets keep a white fade from the left so the copy stays readable
// tabletFade: optional (default off), adds the banner's tablet fade (768–1279px) and keeps the copy to 65% width below 1024px, when the copy runs over the photo there; desktop stays as is
// hideOverlayFrom (or page.hideOverlayFrom): optional, the fade over the photo is hidden from this screen width up (px); smaller screens keep it
// pointsClass: optional, extra classes on each key figure under the buttons, e.g. to space them evenly (BCDR page)
// buttonsOneLine: optional (default off), with tabletFade: keeps each button label on one line below 1280px
// mobileImageHeight: optional, phones: the banner photo at this height in px (e.g. 340), cropped to fit; left off: the photo at its own shape
// mobileImagePosition: optional, with mobileImageHeight: the part of the photo kept on phones (CSS object-position, e.g. "center 20%"; default: center)
// mobileImageRatio: optional, phones: the banner photo at this shape (CSS aspect-ratio, e.g. "941/890"), so it grows with the screen; used when mobileImageHeight is left off
// mobileImageMaxHeight: optional, with mobileImageRatio: largest height in px on wide phones
// imageQuality: optional, compression quality of the banner photo: 75 (default) or 90 for a sharper photo
export default function Hero({
  page,
  art,
  darkMode = false,
  darkTone,
  desktopOverlay = true,
  sideFadeWide = false,
  sideFadeVariant = "default",
  noFade = false,
  hideOverlayFrom,
  tabletFade = false,
  pointsClass,
  buttonsOneLine = false,
  mobileImageHeight,
  mobileImagePosition,
  mobileImageRatio,
  mobileImageMaxHeight,
  imageQuality,
}: {
  page: CyberSolutionContent; // a full CyberSolutionPage fits too
  art?: ReactNode;
  darkMode?: boolean;
  darkTone?: string;
  desktopOverlay?: boolean;
  sideFadeWide?: boolean;
  sideFadeVariant?: SideFadeVariant;
  noFade?: boolean;
  hideOverlayFrom?: number;
  tabletFade?: boolean;
  pointsClass?: string;
  buttonsOneLine?: boolean;
  mobileImageHeight?: number;
  mobileImagePosition?: string;
  mobileImageRatio?: string;
  mobileImageMaxHeight?: number;
  imageQuality?: number;
}) {
  const h = page.hero;
  return (
    <BannerMain
      bannerData={{
        crumbs: h.crumbs,
        tag: h.tag,
        heading: h.heading,
        highlightLast: h.highlightLast,
        description: h.description,
        backgroundImage: h.image.src,
        backgroundImageAlt: h.image.alt,
        mobbanner: h.mobileImage ?? h.mobbanner ?? h.image.src,
        keypoints: h.keypoints,
        buttons: h.buttons.map((b) => ({
          text: b.text,
          shortText: b.shortText,
          href: b.href,
          icon: b.icon ? "" : ARROW,
          leadingIcon: b.icon,
          bgButton: b.outline ? "bg-white" : "bg-primary",
          dark: !b.outline,
          hideUrl: b.hideUrl,
        })),
        points: h.points,
      }}
      descstyle="md:max-w-[47ch] lg:max-w-[60ch]"
      keypointsColumns={1}
      desktopOverlay={desktopOverlay}
      hideOverlayFrom={hideOverlayFrom ?? page.hideOverlayFrom}
      sideFadeWide={sideFadeWide}
      sideFadeVariant={sideFadeVariant}
      customFade={noFade ? "none" : undefined}
      tabletOverlay={noFade || tabletFade}
      classpointdes={pointsClass}
      contentClass={tabletFade ? `md:max-lg:w-[65%]${buttonsOneLine ? " md:max-xl:[&_.btntext]:whitespace-nowrap md:max-xl:[&_:is(a,button):has(.btntext)]:shrink-0" : ""}` : undefined}
      darkMode={darkMode || !!darkTone} darkModeDesktopOnly
      darkTone={darkTone}
      contentWidthLg="60"
      mobileImageHeight={mobileImageHeight}
      mobileImagePosition={mobileImagePosition}
      mobileImageRatio={mobileImageRatio}
      mobileImageMaxHeight={mobileImageMaxHeight}
      imageQuality={imageQuality}
      art={art}
    />
  );
}
