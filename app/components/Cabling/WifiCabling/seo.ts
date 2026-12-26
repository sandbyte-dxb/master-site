// Service schema for /wifi-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const wifiCablingService = serviceSchema({
  path: "/wifi-cabling",
  name: "Wi-Fi Cabling in Dubai",
  alternateName: "Access Point Cabling",
  serviceType: "Wi-Fi Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the wired connections behind business Wi-Fi in Dubai, covering access-point cable routes, copper links, PoE-ready network infrastructure and fiber uplinks where required.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

export const wifiCablingServiceJsonLd = () =>
  JSON.stringify(wifiCablingService).replace(/</g, "\\u003c");
