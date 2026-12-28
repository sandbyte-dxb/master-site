// Service schema for /microsoft-intune, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-intune";

export const intuneService = serviceSchema({
  path: "/microsoft-intune",
  name: "Microsoft Intune Services in Dubai",
  alternateName: "Microsoft Intune Device Management",
  serviceType: "Cloud Device Management",
  category: "Microsoft Security Services",
  description:
    "GS IT sets up Microsoft Intune in Dubai, moves company laptops and phones onto it and manages them after go-live, so devices are enrolled, configured, secured and updated from the cloud.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft Intune Services",
    offers: offersFrom(sectionOfType(content.sections, "products", "products", "/microsoft-intune").data.data, (c) => c.title, (c) => c.lead),
  },
});

// Product schema from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Image on SITE (staging) for now, like the rest of the site's schema; page url on the live domain.
export const intuneProduct = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Microsoft Intune",
  brand: { "@type": "Brand", name: "Microsoft" },
  category: "Endpoint Management Software",
  description:
    "Cloud-based device and application management for businesses.",
  url: canonicalUrl("/microsoft-intune"),
  image: `${SITE}/assets/images/microsoft/microsoft-intune-mob-banner.jpeg`,
};
