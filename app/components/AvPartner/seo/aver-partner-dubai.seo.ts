import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { averPartner as data } from "../data/aver-partner-dubai";

// Head tags and JSON-LD for /aver-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ../data/aver-partner-dubai.ts.

const PATH = "/aver-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "AVer Partner Dubai | PTZ Cameras and Video Bars | GS IT";
const DESCRIPTION =
  "GS IT is an AVer partner in Dubai. We supply, install and support AVer PTZ cameras, video bars and ceiling speakerphones in the UAE. Talk to an engineer.";

// Share image: the mobile banner (aver/aver-hero-mobile-v2.jpg), with its real size and type and the banner alt.
export async function averPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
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
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function averPartnerJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(data.faqHeaderData.faqData),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "AVer Partner Dubai", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
