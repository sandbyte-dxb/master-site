import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { shareTags } from "@/app/components/common/shareTags";
import { bannerData } from "@/app/components/YealinkPartnerDubai/data";

// Head tags for /yealink-product-demo (AGENTS.md "SEO files: one per page"). Visible page content is in ../data.ts.

const PATH = "/yealink-product-demo";
const TITLE = "Book a Yealink Product Demo in Dubai | GS IT";
const DESCRIPTION =
  "Book a Yealink demo with GS IT, an authorized Yealink Gold partner in Dubai. See video conferencing, room control, headsets and phones working before you buy.";

// Share image: the form page has no photo of its own, so it uses the Yealink partner page's banner and its alt text.
export async function yealinkDemoMetadata(): Promise<Metadata> {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    ...(await shareTags(PATH, TITLE, DESCRIPTION, { src: bannerData.mobbanner, alt: bannerData.backgroundImageAlt })),
  };
}
