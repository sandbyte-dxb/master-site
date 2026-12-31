import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { clientLogos } from "@/app/components/CctvAmc/data";
import { EnvSectionView } from "./Sections";
import ConsultCta from "./ConsultCta";
import type { ComponentProps } from "react";
import type { EnvPageContent } from "./types";

// Banner options, set on <Index> in a page's page.tsx; all optional. An option set there wins over the same setting in
// the page's data file (bannerDark, bannerNoFade, bannerOverlayHideFrom, …); left off, the page keeps its data setting.
// - desktopOverlay: the full-width fade over the photo (default on); false uses the side fade instead
// - sideFadeVariant: "light" (default here), "medium" or "default" side fade; needs desktopOverlay={false}, no effect in dark mode
// - sideFadeWide: keeps that side fade on screens from 1715px up too
// - hideOverlayFrom: hides the fade from this screen width up, in px (e.g. 1280)
// - noFade: no fade on desktop; tablets keep a white fade so the text stays readable
// - tabletFade: adds the tablet fade (768 to 1279px)
// - darkMode / darkTone: white text on a navy fade, or on a fade in your own hex color; for dark photos
// - darkAccentPrimary: with dark mode, the heading highlight and stats in the primary color
// - contentWidth3xl: text width on very large screens, in % ("65", "60", "57" or "50")
// - mobileImageHeight / mobileImagePosition: phones only, photo height in px and the part of the photo kept
// - imageQuality: 75 (default) or 90 for a sharper photo
type BannerOptions = Pick<
  ComponentProps<typeof BannerMain>,
  | "desktopOverlay"
  | "sideFadeVariant"
  | "sideFadeWide"
  | "hideOverlayFrom"
  | "darkMode"
  | "darkTone"
  | "darkAccentPrimary"
  | "contentWidth3xl"
  | "mobileImageHeight"
  | "mobileImagePosition"
  | "imageQuality"
> & { noFade?: boolean; tabletFade?: boolean };

// CCTV environment page (split-hero template from the CCTV handoff): hero, clients, the page's sections in order, FAQs, consultation form.
// Takes the visible content only (it never reads seo or service), so pages with or without their own SEO file both fit.
const Index = ({ data: raw, ...banner }: { data: EnvPageContent } & BannerOptions) => {
  const data = fillPortfolio(raw); // {phone}, {phone_href}, {years} tokens
  const noFade = banner.noFade ?? data.bannerNoFade;
  const dark = banner.darkMode ?? (!!banner.darkTone || data.bannerDark); // darkTone turns dark mode on by itself
  const logos = Array.isArray(data.clients) ? clientLogos.filter((l) => (data.clients as string[]).includes(l.alt)) : clientLogos;
  return (
    <>
      <BannerMain
        bannerData={data.banner}
        descstyle="max-w-[65ch]"
        desktopOverlay={banner.desktopOverlay ?? true}
        sideFadeVariant={banner.sideFadeVariant ?? "light"}
        sideFadeWide={banner.sideFadeWide}
        contentWidth3xl={banner.contentWidth3xl ?? data.contentWidth3xl}
        customFade={noFade ? "none" : undefined}
        tabletOverlay={banner.tabletFade ?? (noFade && !dark)}
        darkMode={dark}
        darkModeDesktopOnly
        darkTone={banner.darkTone}
        darkAccentPrimary={banner.darkAccentPrimary ?? data.bannerAccentPrimary}
        hideOverlayFrom={banner.hideOverlayFrom ?? data.bannerOverlayHideFrom}
        mobileImageHeight={banner.mobileImageHeight ?? data.bannerMobileImageHeight}
        mobileImagePosition={banner.mobileImagePosition ?? data.bannerMobileImagePosition}
        imageQuality={banner.imageQuality}
      />
      {data.clients && (
        <TrustedBy TrustedbyData={logos} label="Our clients" fit />
      )}
      {data.sections.map((s) => (
        // heading look: the section's own head.variant, else the page's headVariant
        <EnvSectionView
          key={s.id}
          section={{
            ...s,
            head: { ...s.head, variant: s.head.variant ?? data.headVariant },
          }}
        />
      ))}
      <FaqSection
        faqHeaderData={data.faq}
        faqData={data.faq.faqData}
        variant={"default"}
      />
      <ConsultCta data={data.consult} />
    </>
  );
};

export default Index;
