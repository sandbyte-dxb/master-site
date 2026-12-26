// Service schema for /av-design-and-consulting, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const avDesignService = serviceSchema({
  path: "/av-design-and-consulting",
  name: "AV Consulting and Design Services in Dubai",
  alternateName: "Audio-Visual Consulting Services",
  serviceType: "AV Consulting and Design",
  category: "Audio Visual Services",
  description:
    "GS IT provides AV consulting and design in Dubai and across the UAE, planning AV environments around spaces, users, existing IT and long-term objectives, with the full design approved before equipment is purchased.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});
