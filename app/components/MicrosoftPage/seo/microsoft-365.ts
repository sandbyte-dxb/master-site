// Service schema for /microsoft-365, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "plans", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-365";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const m365Service = serviceSchema({
  path: "/microsoft-365",
  name: "Microsoft 365 Licensing and Support in Dubai",
  alternateName: "Microsoft 365 Plans in Dubai",
  serviceType: "Microsoft 365 Licensing",
  category: "Microsoft Services",
  description:
    "GS IT licenses Business, Enterprise and Frontline Microsoft 365 plans for UAE teams, moves mail and files across, and supports users after go-live.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Plans and Services",
    offers: offersFrom(sectionOfType(page.sections, "plans", "products", "/microsoft-365").data.data, (c) => c.title, (c) => c.lead),
  },
});

// CollectionPage + ItemList from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Page image is the mobile banner (same as the share image) instead of the doc's desktop banner, as decided; image on SITE (staging) for now.
export const m365Collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Microsoft 365 in Dubai | Licensing, Setup & Support | GS IT",
  description:
    "Microsoft 365 is a complete solution that creates a seamless work environment, accessible anytime and on any device. Get free expert consulting in Dubai.",
  url: canonicalUrl("/microsoft-365"),
  inLanguage: "en-US",
  publisher: businessRef,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE}/assets/images/microsoft/microsoft-365-mob-banner.jpeg`,
    width: 980,
    height: 817,
    caption: "Three colleagues working together on Microsoft 365 at a laptop and monitor",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Microsoft 365 Business Basic", url: canonicalUrl("/microsoft-365#business-basic") },
      { "@type": "ListItem", position: 2, name: "Microsoft 365 Business Standard", url: canonicalUrl("/microsoft-365#business-standard") },
      { "@type": "ListItem", position: 3, name: "Microsoft 365 Business Premium", url: canonicalUrl("/microsoft-365#business-premium") },
      { "@type": "ListItem", position: 4, name: "Microsoft 365 Copilot for business plans", url: canonicalUrl("/microsoft-365#copilot-business") },
      { "@type": "ListItem", position: 5, name: "Microsoft 365 E3 and E5", url: canonicalUrl("/microsoft-365#e3-e5") },
      { "@type": "ListItem", position: 6, name: "Microsoft 365 E7", url: canonicalUrl("/microsoft-365#e7") },
      { "@type": "ListItem", position: 7, name: "Microsoft 365 F1 and F3", url: canonicalUrl("/microsoft-365#frontline") },
      { "@type": "ListItem", position: 8, name: "Standalone apps and add-ons", url: canonicalUrl("/microsoft-365#add-ons") },
    ],
  },
};
