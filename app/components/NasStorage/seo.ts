// Service schema for /nas-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Storage Systems We Supply & Deploy" cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData } from "./data";

export const nasService = serviceSchema({
  path: "/nas-solutions",
  name: "NAS Solutions in Dubai",
  alternateName: "Network-Attached Storage (NAS)",
  serviceType: "NAS Supply and Installation",
  category: "IT Infrastructure Services",
  description:
    "GS IT supplies and deploys NAS storage in Dubai, scoped on site and configured to each workload, from a single-site shared drive to a multi-site replicated storage environment.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "NAS Solutions",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});

export const nasServiceJsonLd = () =>
  JSON.stringify(nasService).replace(/</g, "\\u003c");
