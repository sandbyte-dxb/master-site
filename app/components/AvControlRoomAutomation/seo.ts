// Service schema for /av-control-room-automation, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const avControlRoomService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AV Control and Room Automation Solutions in Dubai",
  alternateName: "AV Control Systems",
  serviceType: "AV Control and Room Automation",
  category: "Audio Visual Services",
  url: canonicalUrl("/av-control-room-automation"),
  description:
    "GS IT designs and delivers AV control systems and room automation for Dubai and UAE workplaces, running displays, cameras, audio, lighting and blinds from one panel.",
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
