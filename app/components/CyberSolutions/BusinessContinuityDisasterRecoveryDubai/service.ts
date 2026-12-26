// Service schema for /business-continuity-disaster-recovery-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "offer", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { businessContinuityDisasterRecovery as page } from "./data";

const PATH = "/business-continuity-disaster-recovery-dubai";

export const bcdrService = serviceSchema({
  path: PATH,
  name: "Business Continuity and Disaster Recovery Solutions in Dubai",
  alternateName: "BCDR Solutions",
  serviceType: "Business Continuity and Disaster Recovery",
  category: "Data Protection and Recovery",
  description:
    "GS IT provides business continuity and disaster recovery solutions in Dubai, covering continuity planning, IT disaster recovery and disaster recovery as a service (DRaaS).",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Business Continuity and Disaster Recovery Services",
    offers: offersFrom(sectionOfType(page.sections, "offer", "services", PATH).items, (c) => c.title, (c) => c.paragraphs.join(" ")),
  },
});

export const bcdrServiceJsonLd = () => JSON.stringify(bcdrService).replace(/</g, "\\u003c");
