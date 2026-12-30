import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";

// Head tags for /yealink-product-demo (AGENTS.md "SEO files: one per page"). Visible page content,
// including the page text, is in ../data.ts.

const PATH = "/yealink-product-demo";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Book a Yealink Product Demo in Dubai | GS IT";
const DESCRIPTION =
  "Book a Yealink demo with GS IT, an authorized Yealink Gold partner in Dubai. See video conferencing, room control, headsets and phones working before you buy.";

// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkDemoMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};

