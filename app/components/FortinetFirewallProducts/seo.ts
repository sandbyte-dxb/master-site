import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /fortinet-firewall-products (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/fortinet-firewall-products";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Fortinet FortiGate Next-Gen Firewalls in Dubai | GS IT";
const DESCRIPTION =
  "Compare current FortiGate next-generation firewalls for branch, campus and data center, with sizing, installation and support from GS IT in Dubai.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Fortinet FortiGate Firewalls in Dubai | GS IT";
const OG_DESCRIPTION =
  "Compare current FortiGate firewall models from branch to data center, supplied, installed and supported by GS IT in Dubai.";

// Share image: the mobile banner with its own alt (mobbannerAlt: it shows access points, the desktop banner shows firewalls),
// with its real size and type.
export async function fortinetFirewallProductsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ mobbanner: bannerData.mobbanner, backgroundImageAlt: bannerData.mobbannerAlt });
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
export function fortinetFirewallProductsJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Fortinet FortiGate Firewalls", item: URL },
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
