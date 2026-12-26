// Service schema for /cable-rearrangement-issue-fixing-and-maintenance, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const cableRearrangementService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cable Rearrangement, Repair and Maintenance in Dubai",
  alternateName: "Cabling Repair and Maintenance",
  serviceType: "Cable Rearrangement and Repair",
  category: "IT Infrastructure Services",
  url: canonicalUrl("/cable-rearrangement-issue-fixing-and-maintenance"),
  description:
    "GS IT rearranges, repairs and maintains existing copper and fiber cabling in Dubai, in racks, comms rooms and ceilings, whoever installed it, with tracing, testing and relabeling.",
  provider: businessRef,
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Businesses in Dubai and the UAE",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cable Rearrangement and Repair Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cable rearrangement",
          description:
            "Racks and comms rooms re-dressed, traced and relabeled while your office keeps working.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cabling repair",
          description:
            "Copper and fiber faults located with test equipment and fixed at the source.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cabling maintenance",
          description:
            "Regular visits that keep racks tidy, records current and problem links in check.",
        },
      },
    ],
  },
};
