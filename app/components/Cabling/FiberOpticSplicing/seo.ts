// Service schema for /optic-fiber-splicing, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Our fiber services" cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { services } from "./data";

export const fiberSplicingService = serviceSchema({
  path: "/optic-fiber-splicing",
  name: "Fiber Optic Splicing in Dubai",
  alternateName: "Fiber Splicing Services",
  serviceType: "Fiber Optic Splicing and Termination",
  category: "Structured Cabling Services",
  description:
    "GS IT fusion splices, terminates and tests the fiber that links floors, buildings and data rooms in Dubai, with loss measured on each fiber before handover.",
  audience: { audienceType: "Buildings, campuses, warehouses and data rooms" },
  catalog: {
    name: "Fiber Splicing Services",
    offers: offersFrom(services.services, (c) => c.title, (c) => c.description),
  },
});

export const fiberSplicingServiceJsonLd = () =>
  JSON.stringify(fiberSplicingService).replace(/</g, "\u003c");
