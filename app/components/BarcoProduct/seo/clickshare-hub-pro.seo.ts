import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { hubProData } from "../products/hubPro";

// Head tags and JSON-LD for /barco/room-systems/clickshare-hub-pro (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/hubPro.ts.

const PATH = "/barco/room-systems/clickshare-hub-pro";
const TITLE = "Barco ClickShare Hub Pro in Dubai | Teams Rooms | GS IT";
const DESCRIPTION =
  "Barco ClickShare Hub Pro is a Microsoft Teams Rooms system for medium rooms, with dual display and two ClickShare Buttons. Book a demo with GS IT in Dubai.";

// Share image: the mobile banner (barco/barco_hub_pro.jpeg, the same file as the desktop banner), with its real size and type and the banner alt.
export async function clickshareHubProMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(hubProData.bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: `${SITE}${PATH}`, // follows SITE: staging for now, the live domain once SITE changes at go-live
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ. The ProfessionalService block is printed on every page by the shared layout,
// and the Product block by PageSchema.
export const clickshareHubProJsonLd = () => faqPageJsonLd(PATH, hubProData.faqHeaderData.faqData);
