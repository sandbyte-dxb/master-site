// Service schema for /auditorium-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const auditoriumService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Auditorium AV Solutions in Dubai",
  alternateName: "Auditorium Audio Visual Solutions",
  serviceType: "Auditorium AV Integration",
  category: "Audio Visual Services",
  url: canonicalUrl("/auditorium-solutions"),
  description:
    "GS IT provides auditorium AV solutions in Dubai, covering sound, displays, cameras, streaming and stage control matched to the venue's seating capacity and layout.",
  provider: businessRef,
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Businesses in Dubai and the UAE",
  },
};

export const auditoriumServiceJsonLd = () =>
  JSON.stringify(auditoriumService).replace(/</g, "\\u003c");
