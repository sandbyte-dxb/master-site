import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /qsc-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/qsc-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "QSC Partner Dubai | Q-SYS and QSC Audio Systems | GS IT";
const DESCRIPTION =
  "GS IT is a QSC partner in Dubai. We design, install and support Q-SYS meeting room AV and QSC loudspeakers across the UAE. Talk to an AV engineer today.";

// Share image: the mobile banner (qsc/qsc-hero-v2-mobile.jpg), with its real size and type and the banner alt.
export async function qscPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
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
export function qscPartnerJsonLd() {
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
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "QSC Partner Dubai", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
