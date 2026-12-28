import type { Metadata } from "next";
import { CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { page as data } from "../data/microsoft-perception";

// Head tags and JSON-LD for /microsoft-perception, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ../data/microsoft-perception.ts.
// The shared ../metadata.ts (microsoftMetadata, microsoftJsonLd) is left for the other Microsoft pages.

const PATH = `/${data.slug}`;
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Microsoft Perception in Dubai | AI Security Agents | GS IT";
const DESCRIPTION =
  "Microsoft Perception in Dubai: AI agents that test, investigate and fix security gaps, with your approval. Setup and cost control for UAE teams by GS IT.";
const OG_TITLE = "Microsoft Perception Setup in Dubai | GS IT";
const OG_DESCRIPTION =
  "Red, blue and green AI agents inside Microsoft Defender, set up by GS IT. We check your licenses, set the budget and roll it out in stages.";

// Share image: follows the banner by itself (mobile banner, its real size and type, with the banner's own alt, via
// bannerShareImage). Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// The handoff's tag list also has twitter:image:type, width and height, so Twitter gets the whole image too.
export async function microsoftPerceptionMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(data.hero);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
  };
}

// The handoff for this update has no schema, so the page keeps its existing blocks: the FAQPage, whose questions follow
// the visible FAQ, BreadcrumbList (hidden site-wide by schemaFilter for now) and the Service from the 27 Dec doc.
// The Product block was removed on main with the other page-level product schemas. The ProfessionalService block is printed site-wide by the
// shared layout (common/BusinessJsonLd.tsx).
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Microsoft",
          item: `${CANONICAL_SITE}/microsoft-partner-dubai`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Microsoft security",
          item: `${CANONICAL_SITE}/microsoft-365-security`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Microsoft Perception",
          item: URL,
        },
      ],
    },
    // Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc (url on the live domain,
    // provider points at the shared ProfessionalService). Service only: the cards are parts of one Microsoft product.
    serviceSchema({
      path: PATH,
      name: "Microsoft Perception Setup and Support in Dubai",
      alternateName: "Project Perception",
      serviceType: "Microsoft Perception Deployment",
      category: "Microsoft Security Services",
      description:
        "GS IT checks your Microsoft 365 E5 or E7 licenses, sets up Microsoft Perception AI agents in the Microsoft Defender portal and keeps usage costs under control for businesses in Dubai and the UAE.",
      audience: { audienceType: "Security teams using Microsoft 365 E5 or E7" },
    }),
  ],
  data.faq.faqData,
);

export const microsoftPerceptionJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
