// Service schema for /video-wall-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const videoWallService = serviceSchema({
  path: "/video-wall-solutions",
  name: "Video Wall Solutions in Dubai",
  alternateName: "Indoor and Outdoor Video Walls",
  serviceType: "Video Wall Installation",
  category: "Audio Visual Services",
  description:
    "GS IT delivers video wall solutions for indoor spaces and outdoor facades across the UAE, handling display sourcing, signal processing and full installation under a single contract.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const videoWallServiceJsonLd = () =>
  JSON.stringify(videoWallService).replace(/</g, "\\u003c");
