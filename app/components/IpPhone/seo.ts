// Service schema for /ip-telephone-solutions-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const ipTelephoneService = serviceSchema({
  path: "/ip-telephone-solutions-dubai",
  name: "IP Phone Solutions in Dubai",
  alternateName: "IP Telephony Solutions",
  serviceType: "IP Telephony",
  category: "Business Communication Services",
  description:
    "GS IT supplies and installs IP phone systems and IP telephony solutions for businesses in Dubai and across the UAE, from small offices to enterprises.",
  audience: { audienceType: "Small offices and enterprises" },
});

export const ipTelephoneServiceJsonLd = () => JSON.stringify(ipTelephoneService).replace(/</g, "\\u003c");
