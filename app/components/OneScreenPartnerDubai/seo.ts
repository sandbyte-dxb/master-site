import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /onescreen-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/onescreen-partner-dubai";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "OneScreen Partner in Dubai & the UAE | GS IT";
const DESCRIPTION =
  "GS IT is a OneScreen partner in Dubai, supplying and installing OneScreen touchscreens and LED video walls for schools and businesses in the UAE.";

// Share image: the banner photo (the mobile banner is the same file as the desktop one), with its real size and type and the banner alt.
export async function onescreenPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [{ ...image, secureUrl: image.url }] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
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
export function onescreenPartnerJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
