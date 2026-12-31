import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import RisksSection from "../sections/RisksSection";
import FlowSection from "../sections/FlowSection";
import PlatformSection from "../sections/PlatformSection";
import CardsSection from "../sections/CardsSection";
import StepsSection from "../sections/StepsSection";
import ChoicesSection from "../sections/ChoicesSection";
import PartnersSection from "../sections/PartnersSection";
import RolesSection from "../sections/RolesSection";
import RelatedSection from "../sections/RelatedSection";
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
// - tabletFade: adds the tablet fade (768 to 1279px); buttonsOneLine: with it, keeps each button label on one line
// - darkMode / darkTone: white text on a navy fade, or on a fade in your own hex color; for dark photos
// - mobileImageHeight / mobileImagePosition: phones only, photo height in px and the part of the photo kept
// - mobileImageRatio / mobileImageMaxHeight: phones only, photo shape (e.g. "941/890") and its largest height in px
// - imageQuality: 75 (default) or 90 for a sharper photo
type BannerOptions = Omit<ComponentProps<typeof Hero>, "page">;

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/dlp-solutions/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page, ...banner }: { page: CyberSolutionPage } & BannerOptions) => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
    <Hero page={page} {...banner} />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <RisksSection s={section(page, 1, "risks")} /> {/* #problem */}
    <FlowSection s={section(page, 2, "flow")} /> {/* #offer */}
    <PlatformSection s={section(page, 3, "platform")} /> {/* #activity */}
    <CardsSection s={section(page, 4, "cards")} /> {/* #features */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #process */}
    <ChoicesSection s={section(page, 6, "choices")} /> {/* #impact */}
    <PartnersSection s={section(page, 7, "partners")} /> {/* #partners */}
    <RolesSection s={section(page, 8, "roles")} /> {/* #why */}
    <RelatedSection s={section(page, 9, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 10, "faq")} /> {/* #faq */}
    <Enquiry page={page} /> {/* #get-in-touch: closing CTA with the form */}
  </>
);

export default Index;
