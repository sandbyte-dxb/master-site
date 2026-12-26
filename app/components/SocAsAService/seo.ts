import type { Metadata } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /soc-as-a-service: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Managed SOC & MDR Services in Dubai | 24/7 Security Monitoring | GS IT",
  description: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  ogTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  ogDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
  image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
  imageWidth: 1600,
  imageHeight: 841,
  imageAlt: "Glowing security shield over a network of data signals",
  twitterTitle: "Managed SOC & MDR Services in Dubai | GS IT",
  twitterDescription: "Managed SOC and MDR services in Dubai for security monitoring, threat investigation, threat hunting and incident response support.",
};

export const socAsAServiceMetadata: Metadata = cyberMetadata(data.slug, seo);

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/soc-as-a-service#breadcrumb",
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
        name: "Managed SOC & MDR",
        item: "https://www.gs-it.ae/soc-as-a-service",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/soc-as-a-service#faq",
  },
];

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
// Offers: the visible cards of the section with id "sm-services", so editing those cards updates the schema too.
const socService = serviceSchema({
  path: "/soc-as-a-service",
  name: "Managed SOC and MDR Services in Dubai",
  alternateName: "SOC as a Service",
  serviceType: "Managed SOC and Managed Detection and Response (MDR)",
  category: "Cybersecurity Services",
  description:
    "GS IT provides managed Security Operations Center (SOC) and Managed Detection and Response (MDR) services in Dubai, covering security monitoring, threat investigation, threat hunting and incident response support.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Managed SOC and MDR Services",
    offers: offersFrom(section(data, "sm-services", "cards").items, (c) => c.title, (c) => c.text),
  },
});

// The Service is added after cyberJsonLd, which points the page's other addresses at the staging site; its url stays the live address.
export const socAsAServiceJsonLd = () =>
  JSON.stringify([...JSON.parse(cyberJsonLd(jsonLd, section(data, "sm-faq", "faq").items)), socService]).replace(/</g, "\\u003c");
