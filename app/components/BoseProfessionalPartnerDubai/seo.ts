import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /bose-professional-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page
// content, including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/bose-professional-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Bose Professional Partner in Dubai | Reseller UAE | GS IT";
const DESCRIPTION =
  "GS IT is an authorized Bose Professional reseller in Dubai. We design, install and support loudspeakers, amplifiers, ControlSpace and videobars.";

// Share image: the mobile banner (bose-professional-partner-dubai/mob-banner-v2.jpg), with its real size and type and the banner alt.
export async function boseProfessionalPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [{ ...image, secureUrl: image.url }] : undefined;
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

// Breadcrumb (hidden site-wide by schemaFilter) and the FAQPage from the visible FAQ.
// The ProfessionalService block is printed on every page by the shared layout.
export function boseProfessionalPartnerJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Bose Professional Partner Dubai", item: URL },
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
