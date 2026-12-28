// Service schema for /microsoft-entra, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-entra";

export const entraService = serviceSchema({
  path: "/microsoft-entra",
  name: "Microsoft Entra ID Services in Dubai",
  alternateName: "Microsoft Entra Identity and Access",
  serviceType: "Identity and Access Management",
  category: "Microsoft Security Services",
  description:
    "GS IT designs and rolls out Microsoft Entra ID in Dubai, covering MFA, Conditional Access, passkeys and identity governance that control who can sign in, from which device and to which app.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft Entra Services",
    offers: offersFrom(sectionOfType(content.sections, "products", "products", "/microsoft-entra").data.data, (c) => c.title, (c) => c.lead),
  },
});

// Product schema from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Image on SITE (staging) for now, like the rest of the site's schema; page url on the live domain.
export const entraProduct = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Microsoft Entra",
  brand: { "@type": "Brand", name: "Microsoft" },
  category: "Identity and Access Management Software",
  description:
    "Microsoft identity and network access solutions for businesses.",
  url: canonicalUrl("/microsoft-entra"),
  image: `${SITE}/assets/images/microsoft/microsoft-entra-mob-banner.jpeg`,
};
