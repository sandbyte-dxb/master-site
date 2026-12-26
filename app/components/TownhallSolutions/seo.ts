// Service schema for /townhall-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const townhallService = serviceSchema({
  path: "/townhall-av-solutions",
  name: "Corporate Townhall AV Solutions in Dubai",
  alternateName: "Townhall AV",
  serviceType: "Townhall AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports townhall AV in Dubai, covering audio, displays, cameras and streaming that keep presenters audible, slides readable and remote participants engaged.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const townhallServiceJsonLd = () =>
  JSON.stringify(townhallService).replace(/</g, "\\u003c");
