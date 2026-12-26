// Service schema for /immersive-room-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const immersiveRoomService = serviceSchema({
  path: "/immersive-room-av-solutions",
  name: "Immersive Room Solutions in Dubai",
  alternateName: "Immersive Room AV",
  serviceType: "Immersive Room AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs immersive room solutions in Dubai that turn walls and floors into one responsive space, integrating displays, audio-visual systems and interactive technologies.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const immersiveRoomServiceJsonLd = () => JSON.stringify(immersiveRoomService).replace(/</g, "\\u003c");
