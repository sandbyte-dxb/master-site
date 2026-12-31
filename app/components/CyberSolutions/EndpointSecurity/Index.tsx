import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import CardsSection from "../sections/CardsSection";
import CompareSection from "../sections/CompareSection";
import StepsSection from "../sections/StepsSection";
import LogosSection from "../sections/LogosSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { ComponentProps } from "react";
import type { CyberSolutionPage } from "../types";

// Banner options, set in page.tsx and passed on to the Hero; all optional (full notes: ../sections/Hero.tsx):
// - desktopOverlay: the full-width white fade over the photo (default on); false uses the side fade instead
// - sideFadeVariant: "default", "medium" or "light" side fade; needs desktopOverlay={false}, no effect in dark mode
// - sideFadeWide: keeps that side fade on screens from 1715px up too
// - hideOverlayFrom: hides the fade from this screen width up, in px (e.g. 1280)
// - noFade: no fade on desktop; tablets keep a white fade so the text stays readable
// - tabletFade: adds the tablet fade (768 to 1279px)
// - darkMode / darkTone: white text on a navy fade, or on a fade in your own hex color; for dark photos
// - mobileImageHeight / mobileImagePosition: phones only, photo height in px and the part of the photo kept
// - imageQuality: 75 (default) or 90 for a sharper photo
type BannerOptions = Pick<
  ComponentProps<typeof Hero>,
  | "desktopOverlay"
  | "sideFadeVariant"
  | "sideFadeWide"
  | "hideOverlayFrom"
  | "noFade"
  | "tabletFade"
  | "darkMode"
  | "darkTone"
  | "mobileImageHeight"
  | "mobileImagePosition"
  | "imageQuality"
>;

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/endpoint-security/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page, ...banner }: { page: CyberSolutionPage } & BannerOptions) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} {...banner} />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <CardsSection s={section(page, 1, "cards")} /> {/* #problem */}
    <CardsSection s={section(page, 2, "cards")} /> {/* #offer */}
    <CompareSection s={section(page, 3, "compare")} /> {/* #epp-edr */}
    <CardsSection s={section(page, 4, "cards")} /> {/* #coverage */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #flow */}
    <CardsSection s={section(page, 6, "cards")} /> {/* #features */}
    <LogosSection s={section(page, 7, "logos")} /> {/* partner logos */}
    <CardsSection s={section(page, 8, "cards")} /> {/* #why */}
    <FaqBlock s={section(page, 9, "faq")} /> {/* #faq */}
    <Enquiry page={page} /> {/* #hero-form: closing CTA with the form */}
  </>
);

export default Index;
