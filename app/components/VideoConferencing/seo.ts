// Service schema for /video-conferencing-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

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

// VideoObject from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page);
// publisher points at the shared ProfessionalService
export const videoConferencingVideo = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Meeting Room Solutions in Dubai",
  description:
    "Discover GS IT's video conferencing and meeting room solutions designed to enable seamless communication and business collaboration.",
  thumbnailUrl: "https://i.ytimg.com/vi/54vSCMJ7piE/hqdefault.jpg",
  uploadDate: "2021-09-05",
  duration: "PT1M41S",
  embedUrl: "https://www.youtube.com/embed/54vSCMJ7piE",
  url: "https://www.youtube.com/watch?v=54vSCMJ7piE",
  publisher: businessRef,
};
