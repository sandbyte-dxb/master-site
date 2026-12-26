// Service schema for /cctv-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const cctvSolutionsService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "CCTV Solutions and Installation in Dubai",
  alternateName: "CCTV Company in Dubai",
  serviceType: "CCTV Installation",
  category: "ELV and Physical Security",
  url: canonicalUrl("/cctv-solutions"),
  description:
    "GS IT designs, supplies and installs CCTV systems in Dubai and across the UAE, with camera coverage and recording planned for each site and SIRA compliance managed for regulated facilities in Dubai.",
  provider: businessRef,
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "Commercial, residential, hospitality, retail, healthcare and education sites",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "CCTV Solutions by Site Type",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial Building CCTV",
          description:
            "Shared lobbies, busy car parks and many tenants make commercial buildings hard to cover evenly. We design one system for the whole building, monitored from your security room.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Office CCTV",
          description:
            "Offices need protection at the edges: who comes in, who reaches the server room, what leaves the building. We cover those points and keep cameras focused on entrances and shared areas.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Retail Store CCTV",
          description:
            "Shrinkage happens at the till, the high-value shelf and the back door. Cameras monitor those points in enough detail to help settle disputes, and head office can view every branch.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Warehouse CCTV",
          description:
            "Large floors, high racking and 24-hour operations need long-range cameras and clear night coverage. We cover goods from the gate to the rack and back out again.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Residential Building CCTV",
          description:
            "Residents expect safety without being watched. Coverage focuses on entrances, parking and shared amenities, and keeps cameras away from private spaces.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hospital CCTV",
          description:
            "Healthcare sites must protect patients, staff and medicines without recording where privacy matters most. The design prioritizes entrances, pharmacies and restricted zones, and keeps cameras out of treatment areas.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "School & Campus CCTV",
          description:
            "Campuses need to know who comes through the gate and keep students safe, without watching classrooms. Key coverage areas include entry points, corridors and outdoor grounds.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hotel CCTV",
          description:
            "Front desks, guest entrances and service areas all need clear monitoring without intruding on guests. Our hotel CCTV designs protect guest privacy and, for properties in Dubai, meet SIRA approval requirements.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Outdoor CCTV",
          description:
            "Outdoor cameras face heat, dust, glare and darkness. We choose housings, mounts and camera types for those conditions, so coverage holds at night and in summer.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Temporary Site CCTV",
          description:
            "Construction projects and events need coverage at short notice, often on sites that keep changing. We plan systems that install quickly, adapt to layout changes and are simple to remove.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home CCTV",
          description:
            "At home you want to see who is at the gate and know the property is secure when you travel. We install a discreet system you can check from your phone.",
        },
      },
    ],
  },
};

export const cctvSolutionsServiceJsonLd = () =>
  JSON.stringify(cctvSolutionsService).replace(/</g, "\\u003c");
