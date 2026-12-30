import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";

// Head tags for /get-a-quote-yealink (AGENTS.md "SEO files: one per page"). Visible page content,
// including the page text, is in ../data.ts.

const PATH = "/get-a-quote-yealink";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Get a Yealink Quote in Dubai | GS IT";
const DESCRIPTION =
  "Get a quote for Yealink video conferencing, headsets, IP phones and accessories from GS IT, an authorized Yealink Gold partner in Dubai.";

// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkQuoteMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};

