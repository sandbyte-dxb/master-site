// Service schema for /projection-mapping, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible solution cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { WifiServicesData } from "./data";

export const projectionMappingService = serviceSchema({
  path: "/projection-mapping",
  name: "Projection Mapping Services in Dubai",
  alternateName: "Projection Mapping Solutions",
  serviceType: "Projection Mapping",
  category: "Audio Visual Services",
  description:
    "GS IT deploys projection mapping across the UAE for architectural facades and indoor environments, using frame-synced projection, specialized optics and media control.",
  audience: { audienceType: "Hotels, exhibition halls, malls, museums, events and corporate venues" },
  catalog: {
    name: "Projection Mapping Services",
    offers: offersFrom(WifiServicesData.items, (c) => c.title, (c) => c.description),
  },
});

export const projectionMappingServiceJsonLd = () =>
  JSON.stringify(projectionMappingService).replace(/</g, "\\u003c");
