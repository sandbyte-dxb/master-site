// Service schema for /cctv-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import data from "./data";

export const cctvSolutionsService = serviceSchema({
  path: "/cctv-solutions",
  name: "CCTV Solutions and Installation in Dubai",
  alternateName: "CCTV Company in Dubai",
  serviceType: "CCTV Installation",
  category: "ELV and Physical Security",
  description:
    "GS IT designs, supplies and installs CCTV systems in Dubai and across the UAE, with camera coverage and recording planned for each site and SIRA compliance managed for regulated facilities in Dubai.",
  audience: { audienceType: "Commercial, residential, hospitality, retail, healthcare and education sites" },
  catalog: {
    name: "CCTV Solutions by Site Type",
    offers: offersFrom(data.environmentData.items, (c) => c.title, (c) => c.description),
  },
});

export const cctvSolutionsServiceJsonLd = () =>
  JSON.stringify(cctvSolutionsService).replace(/</g, "\\u003c");
