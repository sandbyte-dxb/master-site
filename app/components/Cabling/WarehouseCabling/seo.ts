// Service schema for /warehouse-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const warehouseCablingService = serviceSchema({
  path: "/warehouse-cabling",
  name: "Warehouse Cabling in Dubai",
  alternateName: "Warehouse Network Cabling",
  serviceType: "Warehouse Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT cables warehouses and distribution centers in Dubai for Wi-Fi, scanners, dock readers, cameras and sensors, planned around racking, roof height and live operations.",
  audience: { audienceType: "Warehouses and distribution centers" },
});

export const warehouseCablingServiceJsonLd = () =>
  JSON.stringify(warehouseCablingService).replace(/</g, "\\u003c");
