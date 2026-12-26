// Service schema for /av-design-and-consulting, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const avDesignService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AV Consulting and Design Services in Dubai",
  alternateName: "Audio-Visual Consulting Services",
  serviceType: "AV Consulting and Design",
  category: "Audio Visual Services",
  url: canonicalUrl("/av-design-and-consulting"),
  description:
    "GS IT provides AV consulting and design in Dubai and across the UAE, planning AV environments around spaces, users, existing IT and long-term objectives, with the full design approved before equipment is purchased.",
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
