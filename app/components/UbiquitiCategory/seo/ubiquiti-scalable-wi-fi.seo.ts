import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData, PAGE_PATH } from "../data";

// Head tags and JSON-LD for /ubiquiti-scalable-wi-fi (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ../data.ts.

const PATH = PAGE_PATH;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Ubiquiti Access Points in Dubai, UniFi WiFi Range | GS IT";
const DESCRIPTION =
  "Ubiquiti access points in Dubai from GS IT, an Authorized Ubiquiti Partner. Compare UniFi WiFi 7 ceiling, wall, outdoor and bridge models for your site.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function ubiquitiWifiMetadata(): Promise<Metadata> {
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
export function ubiquitiWifiJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Ubiquiti", item: URL },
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
