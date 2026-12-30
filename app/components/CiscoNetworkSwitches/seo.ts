import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /cisco-network-switches (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/cisco-network-switches";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Cisco Network Switches in Dubai | GS IT";
const DESCRIPTION =
  "Shop Cisco Catalyst and Meraki network switches in Dubai, from small business to campus core, with PoE, stacking and cloud management.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Cisco Catalyst and Meraki Network Switches in Dubai | GS IT";
const OG_DESCRIPTION =
  "Cisco Catalyst 1200 to 9500 and Meraki MS130 and MS150 switches for businesses in the UAE, supplied, installed and supported by GS IT.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function ciscoNetworkSwitchesMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [{ ...image, secureUrl: image.url }] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function ciscoNetworkSwitchesJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Cisco Network Switches", item: URL },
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
