import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { shareTags } from "@/app/components/common/shareTags";
import { catalogueData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-wireless-presentation-system (AGENTS.md "SEO files: one per page"). Visible page content is in ./data.ts.

const PATH = "/yealink-wireless-presentation-system";
const TITLE = "Yealink Wireless Presentation System Dubai | RoomCast E2, WPP30, PA20 | GS IT";
const DESCRIPTION =
  "Yealink wireless presentation in Dubai: RoomCast E2, WPP30 and PA20 presentation pods and the MB-Remote. Share up to four screens in 4K. Supplied and installed by GS IT.";

// Share image: the photo of the first product card on the page, with the product's name as alt text.
export async function yealinkWirelessPresentationMetadata(): Promise<Metadata> {
  const [first] = catalogueData.data;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    ...(await shareTags(PATH, TITLE, DESCRIPTION, { src: first.image, alt: first.title })),
  };
}

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function yealinkWirelessPresentationJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
