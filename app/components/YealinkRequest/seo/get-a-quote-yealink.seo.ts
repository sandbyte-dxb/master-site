import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { shareTags } from "@/app/components/common/shareTags";
import { bannerData } from "@/app/components/YealinkPartnerDubai/data";

// Head tags for /get-a-quote-yealink (AGENTS.md "SEO files: one per page"). Visible page content is in ../data.ts.

const PATH = "/get-a-quote-yealink";
const TITLE = "Get a Yealink Quote in Dubai | GS IT";
const DESCRIPTION =
  "Get a quote for Yealink video conferencing, headsets, IP phones and accessories from GS IT, an authorized Yealink Gold partner in Dubai.";

// Share image: the form page has no photo of its own, so it uses the Yealink partner page's banner and its alt text.
export async function yealinkQuoteMetadata(): Promise<Metadata> {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    ...(await shareTags(PATH, TITLE, DESCRIPTION, { src: bannerData.mobbanner, alt: bannerData.backgroundImageAlt })),
  };
}
