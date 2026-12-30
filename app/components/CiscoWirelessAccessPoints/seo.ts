import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /cisco-wireless-access-points (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/cisco-wireless-access-points";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Cisco Wireless Access Points in Dubai | GS IT";
const DESCRIPTION =
  "Shop Cisco Catalyst and Meraki wireless access points in Dubai, from Wi-Fi 6 to Wi-Fi 7, indoor and outdoor, with site surveys and support.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Cisco Wi-Fi 6, 6E and Wi-Fi 7 Access Points in Dubai | GS IT";
const OG_DESCRIPTION =
  "Catalyst, Cisco Wireless and Meraki access points for offices, campuses and outdoor sites in the UAE, supplied, installed and supported by GS IT.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function ciscoWirelessAccessPointsMetadata(): Promise<Metadata> {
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
export function ciscoWirelessAccessPointsJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Cisco Wireless Access Points", item: URL },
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
