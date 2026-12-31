import type { Metadata } from "next";
import { portfolioFormatted } from "@/app/components/common/data";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /qnap-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/qnap-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
// Handoff note: "Authorized QNAP Dealer" is an authorization claim. Keep it only if QNAP or its UAE distributor
// has authorized GS IT; otherwise use "QNAP Partner in Dubai | QNAP NAS Dealer | GS IT".
const TITLE = "QNAP Partner in Dubai | Authorized QNAP Dealer | GS IT";
const DESCRIPTION =
  `QNAP partner in Dubai for NAS and cloud storage. GS IT supplies, installs and supports QNAP for ${portfolioFormatted.clients}+ UAE clients. Talk to a storage specialist today.`;

// Share image: the mobile banner (qnap-partner-dubai/qnap-hero-v2-mobile.jpg), with its real size and type and the banner alt.
export async function qnapPartnerMetadata(): Promise<Metadata> {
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
export function qnapPartnerJsonLd() {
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
        { "@type": "ListItem", position: 2, name: "QNAP Partner in Dubai", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
