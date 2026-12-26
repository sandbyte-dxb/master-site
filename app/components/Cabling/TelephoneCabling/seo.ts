// Service schema for /telephonic-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "What we provide" service cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { telephoneCablingData } from "./data";

export const telephoneCablingService = serviceSchema({
  path: "/telephonic-cabling",
  name: "Telephone Cabling in Dubai",
  alternateName: "Telephone Cabling Services",
  serviceType: "Telephone Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the cabling behind business phones in Dubai, covering Cat6 runs to desks and meeting rooms, PoE and UPS power, the voice frame and analogue lines.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Telephone Cabling Services",
    offers: offersFrom(telephoneCablingData.services.services, (c) => c.title, (c) => c.description),
  },
});

export const telephoneCablingServiceJsonLd = () =>
  JSON.stringify(telephoneCablingService).replace(/</g, "\\u003c");
