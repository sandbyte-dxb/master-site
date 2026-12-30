import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { shareTags } from "@/app/components/common/shareTags";
import { catalogueData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-accessories (AGENTS.md "SEO files: one per page"). Visible page content is in ./data.ts.

const PATH = "/yealink-accessories";
const TITLE = "Yealink Accessories in Dubai | Mics, Modules & Dongles | GS IT";
const DESCRIPTION =
  "Yealink accessories in Dubai from GS IT: VCM35 and VCM36-W microphones, EXP50 and EXP43 expansion modules, BT41 and WF50 dongles and DECT repeaters.";

// Share image: the photo of the first product card on the page, with the product's name as alt text.
export async function yealinkAccessoriesMetadata(): Promise<Metadata> {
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
export function yealinkAccessoriesJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
