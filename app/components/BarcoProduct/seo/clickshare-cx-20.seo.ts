import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { cx20Data } from "../products/cx20";

// Head tags and JSON-LD for /barco/wireless-conferencing/clickshare-cx-20 (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/cx20.ts.

const PATH = "/barco/wireless-conferencing/clickshare-cx-20";
const TITLE = "Barco ClickShare CX-20 in Dubai | Conferencing | GS IT";
const DESCRIPTION =
  "Barco ClickShare CX-20: one-click wireless conferencing for small meeting rooms. See specs, compare with CX-30 and CX-50, and book a demo with GS IT.";

// Share image: the mobile banner (barco/cx-20-mob-banner.jpeg), with its real size and type and the banner alt.
export async function clickshareCx20Metadata(): Promise<Metadata> {
  const image = await bannerShareImage(cx20Data.bannerData);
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
export const clickshareCx20JsonLd = () => faqPageJsonLd(PATH, cx20Data.faqHeaderData.faqData);
