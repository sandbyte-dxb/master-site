// Service schema for /wireless-presentation, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Our Services" cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData } from "./data";

export const wirelessPresentationService = serviceSchema({
  path: "/wireless-presentation",
  name: "Wireless Presentation Systems in Dubai",
  alternateName: "Wireless Presentation System Installation",
  serviceType: "Wireless Presentation System Installation",
  category: "Audio Visual Services",
  description:
    "GS IT supplies, installs and supports wireless presentation systems for meeting rooms in Dubai and across the UAE, letting compatible laptops and phones share to the room display in a single step.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Wireless Presentation Services",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});
