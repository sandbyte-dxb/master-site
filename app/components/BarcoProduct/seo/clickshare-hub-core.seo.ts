import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { hubCoreData } from "../products/hubCore";

// Head tags and JSON-LD for /barco/room-systems/clickshare-hub-core (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/hubCore.ts.

const PATH = "/barco/room-systems/clickshare-hub-core";
const TITLE = "Barco ClickShare Hub Core in Dubai | Teams Rooms | GS IT";
const DESCRIPTION =
  "Barco ClickShare Hub Core: modular Microsoft Teams Rooms system for small meeting rooms, with one 5th-gen ClickShare Button. See specs and book a demo with GS IT.";

// Share image: the mobile banner (barco/barco_hub_core_mob.jpeg), with its real size and type and the banner alt.
export async function clickshareHubCoreMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(hubCoreData.bannerData);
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
export const clickshareHubCoreJsonLd = () => faqPageJsonLd(PATH, hubCoreData.faqHeaderData.faqData);
