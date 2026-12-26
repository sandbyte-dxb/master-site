// Service schema for /av-installation-and-integration, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const avInstallationService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AV Installation and Integration in Dubai",
  alternateName: "AV Integration Services",
  serviceType: "AV Installation and Integration",
  category: "Audio Visual Services",
  url: canonicalUrl("/av-installation-and-integration"),
  description:
    "GS IT delivers AV installation and integration for businesses across the UAE, mounting displays, audio, cameras and control systems and connecting them to the network and meeting platform.",
  provider: businessRef,
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Businesses in Dubai and the UAE",
  },
};
