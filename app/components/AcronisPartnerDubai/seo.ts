import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /acronis-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/acronis-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Acronis Partner in Dubai | Authorized Acronis Reseller | GS IT";
const DESCRIPTION =
  "GS IT is an Acronis partner and MSP in Dubai for backup, cyber protection and disaster recovery. We license it, set it up or run it for you across the UAE.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Acronis Partner in Dubai";
const OG_DESCRIPTION =
  "Get Acronis cybersecurity solutions from GS IT to safeguard your business and gain unmatched protection against cyber threats.";

// Share image: the mobile banner (acronis/acronis-partner-dubai-banner-mobile-v2.jpg), with its real size and type and the banner alt.
export async function acronisPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: `${SITE}${PATH}`, // follows SITE: staging for now, the live domain once SITE changes at go-live
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function acronisPartnerJsonLd() {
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
        { "@type": "ListItem", position: 1, name: "Technology Partners", item: canonicalUrl("/technology-partners") },
        { "@type": "ListItem", position: 2, name: "Acronis", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
