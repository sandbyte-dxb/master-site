import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { shareTags } from "@/app/components/common/shareTags";
import { catalogueData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-ip-phones (AGENTS.md "SEO files: one per page"). Visible page content is in ./data.ts.

const PATH = "/yealink-ip-phones";
const TITLE = "Yealink IP Phones Dubai | T8, T7 Series and DECT Phones | GS IT";
const DESCRIPTION =
  "New Yealink IP phones in Dubai: SIP-T88V Pro, T88W Pro, T87W, T85W, T7 series, T31W, W79P Pro and W59R Pro DECT. Supplied, configured and supported by GS IT.";

// Share image: the photo of the first product card on the page, with the product's name as alt text.
export async function yealinkIpPhonesMetadata(): Promise<Metadata> {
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
export function yealinkIpPhonesJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
