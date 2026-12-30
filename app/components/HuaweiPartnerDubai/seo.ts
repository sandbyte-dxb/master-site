import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /huawei-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/huawei-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Huawei Partner in Dubai | Huawei Authorized Dealer | GS IT";
const DESCRIPTION =
  "GS IT is a Huawei partner in Dubai for campus networking, Wi-Fi 7, OceanStor storage, IdeaHub boards and eKit, with design, deployment and support.";
// The page keeps its own OG file as the share image, instead of the mobile banner
const OG_FILE = "/assets/images/huawei/og/og-huawei-partner-dubai.jpg";

// Share image: the 1200 x 630 social card (huawei/og/og-huawei-partner-dubai.jpg), with its real size and type and the banner alt.
export async function huaweiPartnerMetadata(): Promise<Metadata> {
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
export function huaweiPartnerJsonLd() {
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
        { "@type": "ListItem", position: 2, name: "Huawei partner in Dubai", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
