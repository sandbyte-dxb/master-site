import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /fortinet-virtual-cloud-firewalls (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/fortinet-virtual-cloud-firewalls";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "FortiGate VM Virtual and Cloud Firewalls in Dubai | GS IT";
const DESCRIPTION =
  "FortiGate VM firewalls from 1 to 32 vCPU for Azure, AWS, Google Cloud, VMware and Hyper-V, plus FortiFlex, from GS IT in Dubai.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "FortiGate VM Virtual and Cloud Firewalls | GS IT";
const OG_DESCRIPTION =
  "The same FortiGate protection for Azure, AWS, Google Cloud and private clouds, sized, licensed and supported by GS IT.";

// Share image: the banner (one picture for every screen size), with its real size and type and the banner alt.
export async function fortinetVirtualCloudFirewallsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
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
export function fortinetVirtualCloudFirewallsJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "FortiGate VM Virtual and Cloud Firewalls", item: URL },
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
