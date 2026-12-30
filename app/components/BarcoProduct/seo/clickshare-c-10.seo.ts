import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { c10Data } from "../products/c10";

// Head tags and JSON-LD for /barco/wireless-presentation/clickshare-c-10 (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ../products/c10.ts.

const PATH = "/barco/wireless-presentation/clickshare-c-10";
const TITLE = "Barco ClickShare C-10 in Dubai | Presentation | GS IT";
const DESCRIPTION =
  "Barco ClickShare C-10: wireless presentation for medium to large rooms with two sources and interactivity. See specs and book a demo with GS IT.";

// Share image: the mobile banner (barco/cx-20.jpg, the same file as the desktop banner), with its real size and type and the banner alt.
export async function clickshareC10Metadata(): Promise<Metadata> {
  const image = await bannerShareImage(c10Data.bannerData);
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
export const clickshareC10JsonLd = () => faqPageJsonLd(PATH, c10Data.faqHeaderData.faqData);
