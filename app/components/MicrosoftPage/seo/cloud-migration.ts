// Service schema for /cloud-migration, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "solutions", so editing those cards updates the schema too.
// Kept apart from the page's data and SEO files so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/cloud-migration";

export const cloudMigrationService = serviceSchema({
  path: "/cloud-migration",
  name: "Cloud Migration Services in Dubai",
  alternateName: "Cloud Migration Solutions",
  serviceType: "Cloud Migration",
  category: "Cloud Services",
  description:
    "GS IT moves servers, applications and data to the cloud for businesses in Dubai and the UAE, in tested waves with UAE region options for data residency and a rollback path agreed before each cutover.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Cloud Migration Services",
    offers: offersFrom(sectionOfType(page.sections, "solutions", "services", "/cloud-migration").data.data, (c) => c.title, (c) => c.description),
  },
});

export const cloudMigrationServiceJsonLd = () => JSON.stringify(cloudMigrationService).replace(/</g, "\\u003c");
