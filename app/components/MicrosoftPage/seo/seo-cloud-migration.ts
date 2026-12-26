import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { BANNER_ALT } from "../data/cloud-migration";

// SEO for /cloud-migration: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/cloud-migration.ts.

const URL = `${CANONICAL_SITE}/cloud-migration`; // schema addresses on the live domain, as in the SEO handoff
const SEO_TITLE = "Cloud Migration Services in Dubai & the UAE | GS IT";
const OG_TITLE = "Cloud Migration in Dubai: Tested Waves, Agreed Rollback | GS IT";
const OG_DESC =
  "Move servers and applications to Microsoft Azure in tested waves, with UAE-region hosting options and a rollback path agreed before every cutover.";
const SEO_DESC =
  "Cloud migration services in Dubai and the UAE. GS IT moves servers and apps in tested waves, with in-country hosting and a rollback plan for every cutover.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: SEO_TITLE,
    description: SEO_DESC,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESC,
    // Share image: the mobile banner (user's choice 2026-12-22); page.tsx reads it from the banner via bannerShareImage
    image: "/assets/images/cloud-migration/cloud-migration-mbl.webp", // was cloud-migration-og.jpg (920 x 765)
    imageWidth: 1086,
    imageHeight: 1448,
    imageType: "image/webp",
    imageAlt: BANNER_ALT,
  },
  // Schema from the SEO handoff, printed by app/(user)/cloud-migration/page.tsx (IDs on the live domain).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI Solutions", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Cloud Migration", item: URL },
      ],
    },
    {
      // Questions and answers are filled from the visible FAQ (withVisibleFaq), so the two always match
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ],
};
