import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /fortinet-endpoint-sase (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/fortinet-endpoint-sase";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Fortinet Endpoint Security, DLP and SASE in Dubai | GS IT";
const DESCRIPTION =
  "FortiClient, FortiEDR, FortiDLP and FortiSASE from GS IT, a Fortinet Authorized Partner in Dubai. Protect devices, data and remote users wherever they work.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Fortinet Endpoint Security, DLP and SASE | GS IT";
const OG_DESCRIPTION =
  "Endpoint protection, EDR, data loss prevention and SASE from one Fortinet partner in Dubai.";

// Share image: the banner (one picture for every screen size), with its real size and type and the banner alt.
export async function fortinetEndpointSaseMetadata(): Promise<Metadata> {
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
export function fortinetEndpointSaseJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Fortinet Endpoint, Data and SASE", item: URL },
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
