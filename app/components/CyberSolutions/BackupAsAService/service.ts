// Service schema for /backup-as-a-service, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "offer", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { backupAsAService as page } from "./data";

const PATH = "/backup-as-a-service";

export const backupService = serviceSchema({
  path: PATH,
  name: "Managed Backup as a Service (BaaS) in Dubai",
  alternateName: "BaaS in Dubai",
  serviceType: "Backup as a Service (BaaS)",
  category: "Data Protection and Recovery",
  description:
    "GS IT delivers fully managed Backup as a Service in Dubai, covering scheduled protection, monitored backups, verified restores and agreed recovery targets.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Backup as a Service Offerings",
    offers: offersFrom(sectionOfType(page.sections, "offer", "choices", PATH).groups.flatMap((g) => g.items), (c) => c.title, (c) => c.text?.text ?? ""),
  },
});

export const backupServiceJsonLd = () => JSON.stringify(backupService).replace(/</g, "\\u003c");
