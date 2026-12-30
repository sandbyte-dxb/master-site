import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-headsets-and-speakerphones (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/yealink-headsets-and-speakerphones";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Yealink Headsets & Speakerphones in Dubai | GS IT";
const DESCRIPTION =
  "Yealink headsets and speakerphones in Dubai: Bluetooth, DECT and USB headsets, plus SP96, SP92, CP900 and CP700 speakerphones, supplied by GS IT.";

// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkHeadsetsMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function yealinkHeadsetsJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
