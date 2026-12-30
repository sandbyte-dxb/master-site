import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-accessories (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/yealink-accessories";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Yealink Accessories in Dubai | Mics, Modules & Dongles | GS IT";
const DESCRIPTION =
  "Yealink accessories in Dubai from GS IT: VCM35 and VCM36-W microphones, EXP50 and EXP43 expansion modules, BT41 and WF50 dongles and DECT repeaters.";

// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkAccessoriesMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function yealinkAccessoriesJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
