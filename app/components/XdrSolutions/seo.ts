import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /xdr-solutions-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "XDR Solutions in Dubai, UAE | GS IT",
  description: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  ogTitle: "XDR Solutions in Dubai, UAE | GS IT",
  ogDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
  image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
  imageWidth: 2000,
  imageHeight: 1150,
  imageAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
  twitterTitle: "XDR Solutions in Dubai, UAE | GS IT",
  twitterDescription: "Understand XDR solutions in Dubai. Compare Sophos, Microsoft Defender, CrowdStrike and Cortex XDR for connected threat detection and response.",
};

export const xdrSolutionsMetadata: Metadata = cyberMetadata(data.slug, seo);

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.gs-it.ae/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cybersecurity",
        item: "https://www.gs-it.ae/cyber-security-solutions-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "XDR Solutions",
        item: "https://www.gs-it.ae/xdr-solutions-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/xdr-solutions-dubai#faq",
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

// The Service is added after cyberJsonLd, which points the page's other addresses at the staging site; its url stays the live address.
export const xdrSolutionsJsonLd = () =>
  JSON.stringify([...JSON.parse(cyberJsonLd(jsonLd, section(data, "xd-faq", "faq").items)), xdrService]).replace(/</g, "\\u003c");
