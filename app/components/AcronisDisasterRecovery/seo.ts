import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /acronis-disaster-recovery (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/acronis-disaster-recovery";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Acronis Disaster Recovery in Dubai | GS IT";
const DESCRIPTION =
  "Acronis Disaster Recovery in Dubai restarts critical servers in the Acronis Cloud when your own go down. GS IT builds the plan and tests it every quarter.";

// Share image: the mobile banner (acronis-disaster-recovery-banner-mobile.webp), with its real size and type and the banner alt.
export async function acronisDisasterRecoveryMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: `${SITE}${PATH}`, // follows SITE: staging for now, the live domain once SITE changes at go-live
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
export function acronisDisasterRecoveryJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Technology Partners", item: canonicalUrl("/technology-partners") },
        { "@type": "ListItem", position: 2, name: "Acronis", item: canonicalUrl("/acronis-partner-dubai") },
        { "@type": "ListItem", position: 3, name: "Disaster Recovery", item: URL },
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
