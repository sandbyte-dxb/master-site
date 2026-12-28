// Service schema for /microsoft-purview, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-purview";

export const purviewService = serviceSchema({
  path: "/microsoft-purview",
  name: "Microsoft Purview Services in Dubai",
  alternateName: "Microsoft Purview Data Protection and Compliance",
  serviceType: "Data Protection and Compliance",
  category: "Microsoft Security Services",
  description:
    "GS IT designs and rolls out Microsoft Purview in Dubai, covering sensitivity labels, data loss prevention, insider risk, eDiscovery and Copilot data protection for mail, files and Teams.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft Purview Services",
    offers: offersFrom(sectionOfType(content.sections, "products", "products", "/microsoft-purview").data.data, (c) => c.title, (c) => c.lead),
  },
});

// Product schema from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Image on SITE (staging) for now, like the rest of the site's schema; page url on the live domain.
export const purviewProduct = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Microsoft Purview",
  brand: { "@type": "Brand", name: "Microsoft" },
  category: "Data Protection and Compliance Software",
  description:
    "Microsoft data security, governance and compliance solutions for businesses.",
  url: canonicalUrl("/microsoft-purview"),
  image: `${SITE}/assets/images/microsoft/microsoft-purview-mob-banner.jpeg`,
};
