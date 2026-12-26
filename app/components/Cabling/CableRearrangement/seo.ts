// Service schema for /cable-rearrangement-issue-fixing-and-maintenance, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { services } from "./data";

export const cableRearrangementService = serviceSchema({
  path: "/cable-rearrangement-issue-fixing-and-maintenance",
  name: "Cable Rearrangement, Repair and Maintenance in Dubai",
  alternateName: "Cabling Repair and Maintenance",
  serviceType: "Cable Rearrangement and Repair",
  category: "IT Infrastructure Services",
  description:
    "GS IT rearranges, repairs and maintains existing copper and fiber cabling in Dubai, in racks, comms rooms and ceilings, whoever installed it, with tracing, testing and relabeling.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Cable Rearrangement and Repair Services",
    offers: offersFrom(services, (c) => c.title, (c) => c.description),
  },
});
