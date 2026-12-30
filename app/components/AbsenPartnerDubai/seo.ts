import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /absen-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/absen-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Absen LED Partner in Dubai | Absen LED Display Supplier | GS IT";
const DESCRIPTION =
  "GS IT is an Absen partner in Dubai, supplying and installing Absen LED video walls, all-in-one meeting room displays, control room and outdoor LED across the UAE.";
// Open Graph and Twitter keep their own texts
const OG_TITLE = "Absen LED Partner in Dubai | GS IT";
const OG_DESCRIPTION =
  "Absen LED video walls, meeting room, control room and outdoor displays from GS IT, with survey, on-site demo, installation and support across the UAE.";

// Share image: the mobile banner (absen-partner/mob-banner-v4.jpg), with its real size and type and the banner alt.
export async function absenPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// Breadcrumb (hidden site-wide by schemaFilter) and the FAQPage from the visible FAQ.
// The ProfessionalService block is printed on every page by the shared layout.
export function absenPartnerJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Absen Partner Dubai", item: URL },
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
