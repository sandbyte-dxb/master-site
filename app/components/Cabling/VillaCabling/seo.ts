// Service schema for /villa-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const villaCablingService = serviceSchema({
  path: "/villa-cabling",
  name: "Villa Cabling in Dubai",
  alternateName: "Home Network Cabling",
  serviceType: "Villa and Home Network Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT cables home networks in Dubai villas from one tidy cabinet to every room, every floor and the gate outside, in new villas and lived-in homes.",
  audience: { type: "Audience", audienceType: "Villa owners and residents" },
});

export const villaCablingServiceJsonLd = () =>
  JSON.stringify(villaCablingService).replace(/</g, "\\u003c");
