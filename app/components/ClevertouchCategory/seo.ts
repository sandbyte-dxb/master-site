import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { CT_CATEGORY } from "@/app/components/ClevertouchProduct/products/shared";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /clevertouch-interactive-display-products (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = CT_CATEGORY;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Clevertouch Interactive Displays in Dubai & UAE | GS IT";
const DESCRIPTION =
  "Clevertouch interactive displays in Dubai from GS IT, an Authorized Clevertouch Partner. Compare CORE, Pro Series 3, IMPACT Lux 2, Edge and more models.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function clevertouchCategoryMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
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
export function clevertouchCategoryJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Clevertouch", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
