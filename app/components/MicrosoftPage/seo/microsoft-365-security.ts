// Service schema for /microsoft-365-security, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-365-security";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const m365SecurityService = serviceSchema({
  path: "/microsoft-365-security",
  name: "Microsoft 365 Security Solutions in Dubai",
  alternateName: "Microsoft Security Products",
  serviceType: "Microsoft 365 Security",
  category: "Microsoft Security Services",
  description:
    "GS IT licenses, deploys and supports Microsoft 365 security in Dubai, setting up Defender, Entra, Intune, Purview and Sentinel as one system for identities, devices and data.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Security Services",
    offers: offersFrom(sectionOfType(page.sections, "products", "products", "/microsoft-365-security").data.data, (c) => c.title, (c) => c.lead),
  },
});

// CollectionPage + ItemList from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Image on SITE (staging) for now; page and list addresses on the live domain; publisher points at the shared ProfessionalService.
export const m365SecurityCollection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Microsoft 365 Security Solutions in Dubai | GS IT",
  description:
    "Secure your business with Microsoft 365 security solutions in Dubai. GS IT provides licensing, deployment, threat protection and ongoing support. Get a quote.",
  url: canonicalUrl("/microsoft-365-security"),
  inLanguage: "en-US",
  publisher: businessRef,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE}/assets/images/microsoft/365-security.webp`,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Microsoft Defender", url: canonicalUrl("/microsoft-defender") },
      { "@type": "ListItem", position: 2, name: "Microsoft Entra", url: canonicalUrl("/microsoft-entra") },
      { "@type": "ListItem", position: 3, name: "Microsoft Intune", url: canonicalUrl("/microsoft-intune") },
      { "@type": "ListItem", position: 4, name: "Microsoft Purview", url: canonicalUrl("/microsoft-purview") },
      { "@type": "ListItem", position: 5, name: "Microsoft Sentinel", url: canonicalUrl("/microsoft-sentinel") },
      { "@type": "ListItem", position: 6, name: "Microsoft Security Copilot", url: canonicalUrl("/microsoft-copilot-for-security") },
      { "@type": "ListItem", position: 7, name: "Microsoft Perception", url: canonicalUrl("/microsoft-perception") },
    ],
  },
};
