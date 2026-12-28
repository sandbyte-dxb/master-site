// Service schema for /new-office-it-setup-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Complete IT Services for Your New Office" cards.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesGridData } from "./data";

export const newOfficeService = serviceSchema({
  path: "/new-office-it-setup-dubai",
  name: "New Office IT Setup in Dubai",
  alternateName: "Complete IT Setup for New Offices",
  serviceType: "New Office IT Setup",
  category: "IT Infrastructure Services",
  description:
    "GS IT delivers new office IT setup in Dubai, deploying network, cabling, security, AV, ELV and cloud as one unified system from planning and installation to handover and ongoing support.",
  audience: { audienceType: "Corporate offices, regional offices, growing businesses and multi-location businesses" },
  catalog: {
    name: "New Office IT Setup Services",
    offers: offersFrom(servicesGridData.cards, (c) => c.title, (c) => c.description),
  },
});
