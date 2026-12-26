// Service schema for /migrate-to-exchange, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "methods", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/migrate-to-exchange";

export const migrateToExchangeService = serviceSchema({
  path: "/migrate-to-exchange",
  name: "On-Premises Exchange to Exchange Online Migration in Dubai",
  alternateName: "Exchange Online Migration",
  serviceType: "Exchange Online Migration",
  category: "Microsoft Services",
  description:
    "GS IT moves mailboxes, calendars, contacts and archives from on-premises Exchange Server to Exchange Online in Microsoft 365, using the method that fits the setup, and retires the old server safely.",
  audience: { audienceType: "Businesses running on-premises Exchange Server" },
  catalog: {
    name: "Exchange Online Migration Methods",
    offers: offersFrom(sectionOfType(content.sections, "methods", "products", "/migrate-to-exchange").data.data, (c) => c.title, (c) => c.lead),
  },
});
