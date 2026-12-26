// Service schema for /microsoft-365-migration-service, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "types", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-365-migration-service";

export const m365MigrationService = serviceSchema({
  path: "/microsoft-365-migration-service",
  name: "Microsoft 365 Migration Services in Dubai",
  alternateName: "Office 365 Migration",
  serviceType: "Microsoft 365 Migration",
  category: "Microsoft Services",
  description:
    "GS IT moves businesses in Dubai onto Microsoft 365 from Google Workspace, on-premises Exchange, file servers and other Microsoft 365 tenants, switching over outside working hours and supporting users after the move.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Migration Services",
    offers: offersFrom(sectionOfType(page.sections, "types", "services", "/microsoft-365-migration-service").data.data, (c) => c.title, (c) => c.description),
  },
});
