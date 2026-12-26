import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import data from "./data";

// SEO for /xdr-solutions-dubai: head tags and JSON-LD, from the SEO handoff. Page content is in ./data.ts.
// Page URLs and @ids stay on the live domain (canonicalUrl).

const URL = canonicalUrl("/xdr-solutions-dubai");
const TITLE = "XDR Solutions in Dubai | Extended Detection & Response | GS IT";
const DESCRIPTION =
  "GS IT helps Dubai businesses connect endpoint, identity, email and cloud alerts into one incident view. Compare leading XDR platforms and get a free consultation.";
const OG_TITLE = "XDR Solutions for Dubai Businesses: Connected Threat Detection | GS IT";
const OG_DESCRIPTION =
  "See how XDR connects endpoint, identity, email, network and cloud signals into one incident, and which XDR platform fits your environment. Talk to GS IT in Dubai.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function xdrSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(data.hero);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US", // as given in the handoff
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Breadcrumb (hidden site-wide) and FAQPage; the Service block is below. The business is the shared ProfessionalService block, printed by the layout.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: canonicalUrl("/cyber-security-solutions-dubai") },
      { "@type": "ListItem", position: 3, name: "XDR Solutions", item: URL },
    ],
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
  },
];

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
const xdrService = serviceSchema({
  path: "/xdr-solutions-dubai",
  name: "XDR Solutions in Dubai",
  alternateName: "Extended Detection and Response",
  serviceType: "Extended Detection and Response (XDR)",
  category: "Cybersecurity Services",
  description:
    "GS IT provides XDR solutions in Dubai for connected threat detection and response, helping businesses connect security signals, investigate incidents and coordinate response.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const xdrSolutionsJsonLd = () =>
  JSON.stringify([...withVisibleFaq(blocks, section(data, "xd-faq", "faq").items), xdrService], schemaFilter).replace(/</g, "\\u003c");
