import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /huawei-ideahub-interactive-display-products (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/huawei-ideahub-interactive-display-products";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Huawei IdeaHub Interactive Displays in Dubai | GS IT";
const DESCRIPTION =
  "Huawei IdeaHub meeting boards, interactive whiteboards and classroom displays from GS IT in Dubai, with room design, installation and support.";
// The page keeps its own OG file as the share image, with the banner alt
const OG_FILE = "/assets/images/huawei/og/og-huawei-ideahub-interactive-display-products.jpg";

// Share image: the page's own OG file, with its real size and type and the banner alt.
export async function huaweiIdeaHubMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ mobbanner: OG_FILE, backgroundImageAlt: bannerData.backgroundImageAlt });
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function huaweiIdeaHubJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Huawei IdeaHub", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
