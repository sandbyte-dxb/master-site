// Service schema for /av-control-room-automation, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const avControlRoomService = serviceSchema({
  path: "/av-control-room-automation",
  name: "AV Control and Room Automation Solutions in Dubai",
  alternateName: "AV Control Systems",
  serviceType: "AV Control and Room Automation",
  category: "Audio Visual Services",
  description:
    "GS IT designs and delivers AV control systems and room automation for Dubai and UAE workplaces, running displays, cameras, audio, lighting and blinds from one panel.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});
