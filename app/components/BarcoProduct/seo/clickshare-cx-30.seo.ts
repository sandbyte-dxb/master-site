import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { cx30Data } from "../products/cx30";

// Head tags and JSON-LD for /barco/wireless-conferencing/clickshare-cx-30 (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/cx30.ts.

const PATH = "/barco/wireless-conferencing/clickshare-cx-30";
const TITLE = "Barco ClickShare CX-30 Wireless Conferencing System Dubai - GS IT";
const DESCRIPTION =
  "Barco ClickShare CX-30: wireless conferencing for medium meeting rooms with two Buttons, two sources and interactivity. Book a demo with GS IT.";

// Share image: the mobile banner (barco/cx-30-mob-banner.jpeg), with its real size and type and the banner alt.
export async function clickshareCx30Metadata(): Promise<Metadata> {
  const image = await bannerShareImage(cx30Data.bannerData);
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
export const clickshareCx30JsonLd = () => faqPageJsonLd(PATH, cx30Data.faqHeaderData.faqData);
