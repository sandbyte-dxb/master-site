import type { Metadata } from "next";
import { SITE, CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/faqSchema";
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

// The handoff for this update has no schema, so the page keeps its earlier blocks, moved here unchanged: Product and
// BreadcrumbList (hidden site-wide by schemaFilter for now), and the FAQPage, whose questions follow the visible FAQ.
// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx).
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Perception",
      brand: {
        "@type": "Brand",
        name: "Microsoft",
      },
      category: "Security software",
      description: DESCRIPTION,
      url: URL,
      image: `${SITE}/assets/images/microsoft/microsoft-perception-banner.jpeg`,
    },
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
  ],
  data.faq.faqData,
);

export const microsoftPerceptionJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
