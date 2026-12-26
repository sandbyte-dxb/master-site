// Service schema for /smart-classroom-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const smartClassroomService = serviceSchema({
  path: "/smart-classroom-av-solutions",
  name: "Smart Classroom AV Solutions in Dubai",
  alternateName: "Smart Classroom Systems",
  serviceType: "Smart Classroom AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT delivers smart classroom systems for schools and universities across the UAE, setting up the audio-visual systems alongside the core network for single rooms or full campuses.",
  audience: { audienceType: "Schools and universities" },
});

export const smartClassroomServiceJsonLd = () =>
  JSON.stringify(smartClassroomService).replace(/</g, "\\u003c");
