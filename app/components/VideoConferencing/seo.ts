// Service schema for /video-conferencing-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const videoConferencingService = serviceSchema({
  path: "/video-conferencing-solutions",
  name: "Video Conferencing Solutions in Dubai",
  alternateName: "Video Conferencing Systems",
  serviceType: "Video Conferencing Installation",
  category: "Audio Visual Services",
  description:
    "GS IT supplies and installs video conferencing systems for meeting rooms and boardrooms in Dubai and across the UAE, with Teams, Zoom and Webex integration.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});
