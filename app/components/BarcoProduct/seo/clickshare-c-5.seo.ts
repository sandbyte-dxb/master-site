import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { c5Data } from "../products/c5";

// Head tags and JSON-LD for /barco/wireless-presentation/clickshare-c-5 (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/c5.ts.

const PATH = "/barco/wireless-presentation/clickshare-c-5";
const TITLE = "Barco ClickShare C-5 in Dubai | Presentation | GS IT";
const DESCRIPTION =
  "Barco ClickShare C-5: wireless presentation for huddle spaces and small rooms. Share from the ClickShare app, see specs and book a demo with GS IT.";

// Share image: the mobile banner (barco/c-5-mob-banner.jpeg), with its real size and type and the banner alt.
export async function clickshareC5Metadata(): Promise<Metadata> {
  const image = await bannerShareImage(c5Data.bannerData);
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
export const clickshareC5JsonLd = () => faqPageJsonLd(PATH, c5Data.faqHeaderData.faqData);
