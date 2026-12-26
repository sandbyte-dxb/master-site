// Service schema for /resident-it-engineer-amc, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const residentEngineerService = serviceSchema({
  path: "/resident-it-engineer-amc",
  name: "Resident IT Engineer AMC in Dubai",
  alternateName: "Resident IT Engineer Service",
  serviceType: "Resident IT Engineer",
  category: "Managed IT Services",
  description:
    "GS IT places a qualified, dedicated IT engineer on site for businesses across the UAE to manage daily IT support, preventive maintenance and hands-on infrastructure tasks.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});
