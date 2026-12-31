import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/yealink-partner-dubai";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Yealink Partner Dubai | Authorized Yealink Reseller | GS IT";
const DESCRIPTION =
  "GS IT is a Yealink Gold Video Conferencing Partner. We supply and install Yealink video systems, headsets and IP phones across the UAE. Book a demo.";

// Share image: the mobile banner (yealink-partner-dubai/banner.webp) with its own alt (mobbannerAlt), since the desktop banner is a different photo.
export async function yealinkPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ mobbanner: bannerData.mobbanner, backgroundImageAlt: bannerData.mobbannerAlt });
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: `${SITE}${PATH}`,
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
export function yealinkPartnerJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
