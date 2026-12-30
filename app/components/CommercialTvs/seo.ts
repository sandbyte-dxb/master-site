import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { portfolioData } from "@/app/components/common/data";
import { bannerData, faqHeaderData, PAGE_PATH } from "./data";

// Head tags and JSON-LD for /store/commercial-tvs (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.
// Store page: the shared layout leaves out the ProfessionalService block here (BUSINESS_SCHEMA_EXCLUDED).

const PATH = PAGE_PATH;
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Commercial TVs in Dubai: Samsung, LG, Sony & More | GS IT";
const DESCRIPTION =
  `Commercial and hotel TVs in Dubai from Samsung, LG, Sony and Panasonic, supplied, mounted and configured by GS IT. ${portfolioData.years}+ years in the UAE. Get a quote.`;
// Open Graph and Twitter keep their own description
const OG_DESCRIPTION =
  "Hotel and business TVs from Samsung, LG, Sony and Panasonic, supplied, mounted, configured and supported by GS IT across the UAE.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function commercialTvsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: TITLE,
      description: OG_DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: OG_DESCRIPTION,
      images,
    },
  };
}

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
export function commercialTvsJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
