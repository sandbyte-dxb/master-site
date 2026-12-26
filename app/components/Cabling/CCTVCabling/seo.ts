// Service schema for /cctv-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const cctvCablingService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CCTV Cabling in Dubai",
  alternateName: "CCTV Cabling Services",
  serviceType: "CCTV Cabling",
  category: "Structured Cabling Services",
  url: canonicalUrl("/cctv-cabling"),
  description:
    "GS IT plans, installs and tests the cabling behind business CCTV in Dubai, with solid-copper runs to every camera, concealed and labelled routes, PoE and UPS at the recorder and fibre for distant cameras.",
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
    name: "CCTV Cabling Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Indoor camera cabling",
          description:
            "One dedicated solid-copper Cat6 run from each indoor camera back to the CCTV rack, concealed above the ceiling or in plastic conduit.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Outdoor camera cabling",
          description:
            "Weatherproof cable runs to cameras on facades, entrances, gates and loading bays, protected from sun, water and tampering.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Fibre cabling for distant cameras",
          description:
            "Fibre links to cameras beyond the 100 m copper limit, such as car parks, perimeter poles or a second building.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rack termination, PoE & UPS",
          description:
            "Every camera cable terminated, labelled and patched at the CCTV rack, with power planned so recording continues in a power cut.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Re-cabling existing CCTV",
          description:
            "Testing and replacing cabling on existing systems: CCA or Cat5e runs, coax from old DVRs, or cables nobody can trace.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cabling in hard-to-reach areas",
          description:
            "Cable routes to cameras in lifts, basement car decks, warehouses and atriums, planned with the lift contractor and site team.",
        },
      },
    ],
  },
};

export const cctvCablingServiceJsonLd = () =>
  JSON.stringify(cctvCablingService).replace(/</g, "\\u003c");
