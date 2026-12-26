// Service schema for /auditorium-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const auditoriumService = serviceSchema({
  path: "/auditorium-solutions",
  name: "Auditorium AV Solutions in Dubai",
  alternateName: "Auditorium Audio Visual Solutions",
  serviceType: "Auditorium AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT provides auditorium AV solutions in Dubai, covering sound, displays, cameras, streaming and stage control matched to the venue's seating capacity and layout.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const auditoriumServiceJsonLd = () =>
  JSON.stringify(auditoriumService).replace(/</g, "\\u003c");
