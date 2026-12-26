// Service schema for /data-center-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const dataCenterCablingService = serviceSchema({
  path: "/data-center-cabling",
  name: "Data Center Cabling in Dubai",
  alternateName: "Data Center Fiber and Copper Cabling",
  serviceType: "Data Center Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the fiber and copper links between racks in Dubai data centers, keeps them clear of the cooling and labels every port, working in agreed time windows in live rooms.",
  audience: { audienceType: "Businesses with data centers and server rooms" },
});

export const dataCenterCablingServiceJsonLd = () =>
  JSON.stringify(dataCenterCablingService).replace(/</g, "\\u003c");
