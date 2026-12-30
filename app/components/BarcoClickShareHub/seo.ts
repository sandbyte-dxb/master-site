import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /barco-clickshare-hub (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/barco-clickshare-hub";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Barco ClickShare Hub in Dubai | Teams Room System | GS IT";
const DESCRIPTION =
  "Barco ClickShare Hub: modular Microsoft Teams Rooms system with wireless 4K sharing. Compare Hub Core and Hub Pro and book an on-site demo with GS IT.";

// Share image: the banner (one picture for every screen size), with its real size and type and the banner alt.
export async function barcoClickShareHubMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      url: URL,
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

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function barcoClickShareHubJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
