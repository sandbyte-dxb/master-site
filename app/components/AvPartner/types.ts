import type { FeatureItem, OverlayFadeStep } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";
import type { FeatureItem as FooterCtaData } from "@/app/components/common/Banner/FooterCta";

// One AV brand partner page (Jabra, Extron, AVer), on the QSC partner page pattern:
// dark hero, why <brand>, range, services, characteristics, why GS IT, FAQs and a dark CTA
export interface AvPartnerData {
  slug: string; // URL path without the leading slash
  seo: { title: string; description: string; image: string; imageAlt: string; imageWidth?: number; imageHeight?: number; imageType?: string }; // size and type optional: added to og:image when set
  bannerData: FeatureItem;
  bannerOverlay?: boolean; // black gradient over the hero photo behind the copy (e.g. Jabra); with bannerLight, a white fade instead
  bannerLight?: boolean; // opt-in: light hero (dark text, white fade) in place of the dark hero; default off
  bannerMobileImageHeight?: number; // opt-in: phone banner photo height in px (e.g. 340); left off: the banner default
  bannerContentWidthLg?: string; // opt-in: hero text column width from 1024px (BannerMain contentWidthLg: "65", "60", "57", "55" or "50"); left off: 65
  bannerOverlayFade?: OverlayFadeStep[]; // opt-in, with bannerOverlay + bannerLight: the soft white fade, set per screen width (BannerMain overlayFade)
  bannerImageQuality?: number; // opt-in: banner photo quality, e.g. 90 (BannerMain imageQuality); left off: 75
  whyData: BentoData;
  rangeData: CategoryGroupsData;
  servicesData: ServicesDataType;
  traitsData: FeatureGridData;
  whyGsitData: WhyDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string }[] };
  ctaData?: DarkCtaData; // closing dark CTA (default layout)
  // opt-in: the common photo CTA (FooterCta) in place of the dark CTA; steps show as stacked points.
  // The other fields are FooterCta's own opt-in props of the same name, all off when left out.
  footerCta?: {
    data: FooterCtaData;
    mobileImageHeight?: number;
    lightOverlay?: boolean;
    tabletOverlay?: boolean;
    hideOverlay3xl?: boolean;
    hideMobileFade?: boolean;
    imageQuality?: number;
  };
  footNote: string;
}

// A page's visible content only: its head tags and schema live in its own SEO file (AvPartner/seo/<slug>.seo.ts)
export type AvPartnerContent = Omit<AvPartnerData, "seo">;
