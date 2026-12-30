import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
<<<<<<< HEAD
import { shareTags } from "@/app/components/common/shareTags";
import { catalogueData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-ip-phones (AGENTS.md "SEO files: one per page"). Visible page content is in ./data.ts.

const PATH = "/yealink-ip-phones";
=======
import { faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-ip-phones (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/yealink-ip-phones";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
const TITLE = "Yealink IP Phones Dubai | T8, T7 Series and DECT Phones | GS IT";
const DESCRIPTION =
  "New Yealink IP phones in Dubai: SIP-T88V Pro, T88W Pro, T87W, T85W, T7 series, T31W, W79P Pro and W59R Pro DECT. Supplied, configured and supported by GS IT.";

<<<<<<< HEAD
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
=======
// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkIpPhonesMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function yealinkIpPhonesJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
