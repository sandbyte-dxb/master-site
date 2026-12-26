// Service schema for /office-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const officeCablingService = serviceSchema({
  path: "/office-cabling",
  name: "Office Cabling in Dubai",
  alternateName: "Office Network Cabling",
  serviceType: "Office Network Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT plans, installs and tests network cabling in Dubai for new offices, office upgrades and moves, and hands over a labeled, documented network.",
  audience: { audienceType: "Offices and commercial fit-outs" },
});

export const officeCablingServiceJsonLd = () =>
  JSON.stringify(officeCablingService).replace(/</g, "\\u003c");
