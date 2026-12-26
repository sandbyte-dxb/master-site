// Service schema for /cctv-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { cctvCablingData } from "./data";

export const cctvCablingService = serviceSchema({
  path: "/cctv-cabling",
  name: "CCTV Cabling in Dubai",
  alternateName: "CCTV Cabling Services",
  serviceType: "CCTV Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT plans, installs and tests the cabling behind business CCTV in Dubai, with solid-copper runs to every camera, concealed and labelled routes, PoE and UPS at the recorder and fibre for distant cameras.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "CCTV Cabling Services",
    offers: offersFrom(cctvCablingData.services.services, (c) => c.title, (c) => c.description),
  },
});

export const cctvCablingServiceJsonLd = () =>
  JSON.stringify(cctvCablingService).replace(/</g, "\\u003c");
