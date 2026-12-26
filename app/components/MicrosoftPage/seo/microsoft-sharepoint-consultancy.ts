// Service schema for /microsoft-sharepoint-consultancy, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-sharepoint-consultancy";

export const sharepointConsultancyService = serviceSchema({
  path: "/microsoft-sharepoint-consultancy",
  name: "SharePoint Consulting Services in Dubai",
  alternateName: "Microsoft SharePoint Consulting",
  serviceType: "SharePoint Consulting",
  category: "Microsoft Services",
  description:
    "GS IT provides SharePoint consulting in Dubai covering intranets, document management, migration, permissions, governance and Copilot readiness.",
  audience: { audienceType: "Businesses using Microsoft 365 in the UAE" },
  catalog: {
    name: "SharePoint Consulting Services",
    offers: offersFrom(sectionOfType(content.sections, "services", "products", "/microsoft-sharepoint-consultancy").data.data, (c) => c.title, (c) => c.lead),
  },
});
