import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// SEO for /soc-as-a-service: head tags and JSON-LD, from the SEO handoff. Page content is in ./data.ts.
// Page URLs and @ids stay on the live domain (canonicalUrl).

const URL = canonicalUrl("/soc-as-a-service");
const TITLE = "SOC as a Service in Dubai | Managed SOC & MDR | GS IT";
const DESCRIPTION =
  "GS IT delivers SOC as a Service in Dubai, with analysts who investigate threats and coordinate incident response using your existing security tools. Get a quote.";
const OG_TITLE = "Managed SOC & MDR Services in Dubai | GS IT";
const OG_DESCRIPTION =
  "Outsourced security operations for Dubai businesses, covering alert triage, threat investigation and incident escalation with your existing tools.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function socAsAServiceMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(data.hero);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Breadcrumb (hidden site-wide) and FAQPage. The business is the shared ProfessionalService block, printed by the layout.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: canonicalUrl("/cyber-security-solutions-dubai") },
      { "@type": "ListItem", position: 3, name: "Managed SOC & MDR", item: URL },
    ],
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
  },
];

export const socAsAServiceJsonLd = () =>
  JSON.stringify(withVisibleFaq(blocks, section(data, "sm-faq", "faq").items), schemaFilter).replace(/</g, "\\u003c");
