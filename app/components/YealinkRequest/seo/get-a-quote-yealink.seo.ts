import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
<<<<<<< HEAD
import { shareTags } from "@/app/components/common/shareTags";
import { bannerData } from "@/app/components/YealinkPartnerDubai/data";

// Head tags for /get-a-quote-yealink (AGENTS.md "SEO files: one per page"). Visible page content is in ../data.ts.

const PATH = "/get-a-quote-yealink";
=======

// Head tags for /get-a-quote-yealink (AGENTS.md "SEO files: one per page"). Visible page content,
// including the page text, is in ../data.ts.

const PATH = "/get-a-quote-yealink";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
const TITLE = "Get a Yealink Quote in Dubai | GS IT";
const DESCRIPTION =
  "Get a quote for Yealink video conferencing, headsets, IP phones and accessories from GS IT, an authorized Yealink Gold partner in Dubai.";

<<<<<<< HEAD
// Share image: the form page has no photo of its own, so it uses the Yealink partner page's banner and its alt text.
export async function yealinkQuoteMetadata(): Promise<Metadata> {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    ...(await shareTags(PATH, TITLE, DESCRIPTION, { src: bannerData.mobbanner, alt: bannerData.mobbannerAlt })),
  };
}
=======
// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkQuoteMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};

>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
