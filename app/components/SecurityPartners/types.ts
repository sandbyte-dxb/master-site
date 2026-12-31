import type { ComponentProps } from "react";
import type BannerMain from "@/app/components/common/Banner/BannerMain";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { BundleCardsData } from "@/app/components/common/Sections/BundleCards";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";

// One security partner page (Safetica, CrowdStrike, SentinelOne, Palo Alto Networks, Veeam, Mimecast, ESET)
// or the Safetica DLP page. Built on the Fortinet partner page pattern; sections are skipped when their data is missing.
export interface SecurityPartnerData {
  slug: string; // URL path without the leading slash
  // light: photo behind a white fade; dark: light text on a dark photo; inset: photo framed on the right
  heroStyle: "light" | "dark" | "inset";
  seo: { title: string; description: string; image: string; imageAlt: string };
  bannerData: FeatureItem;
  // optional: extra BannerMain settings for this page's banner (e.g. overlayFade, contentWidthLg), on top of the ones
  // heroStyle sets; off by default, so pages without it keep the shared banner
  bannerProps?: Partial<Omit<ComponentProps<typeof BannerMain>, "bannerData">>;
  whyData?: BentoData; // "Why <brand>"
  rangeData?: FamilyGroupsData; // products we supply
  licensingData?: BundleCardsData; // licensing and renewals
  howData?: ServicesDataType; // Safetica DLP: how it works
  featuresData?: ServicesDataType; // Safetica DLP: key features
  deploymentData?: FamilyGroupsData; // Safetica DLP: deployment and beyond DLP
  servicesData: ServicesDataType; // what GS IT delivers
  whyGsitData: WhyDataType;
  faqHeaderData: { tag: string; heading: string; highlightLast: number; faqData: { question: string; answer: string; links?: { text: string; href?: string }[] }[] };
  enquiryData: EnquiryTabsData;
  footNote: string;
}

// A page's visible content only: its head tags and schema live in its own SEO file (SecurityPartners/seo/<slug>.seo.ts)
export type SecurityPartnerContent = Omit<SecurityPartnerData, "seo">;
