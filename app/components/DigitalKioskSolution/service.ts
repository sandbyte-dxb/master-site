// Service schema for /digital-kiosks, from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "Our Solutions" cards, so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData } from "./data";

const PATH = "/digital-kiosks";

export const digitalKioskService = serviceSchema({
  path: PATH,
  name: "Digital Kiosk Solutions in Dubai",
  alternateName: "Interactive Touch Screen Kiosks",
  serviceType: "Digital Kiosk Installation",
  category: "Audio Visual Services",
  description:
    "GS IT supplies, installs and supports digital kiosks in Dubai and across the UAE, handling site preparation, mounting, software and system integration, with interfaces in Arabic and English.",
  audience: { audienceType: "Retail, hospitality, healthcare, government, education, corporate and banking sites" },
  catalog: {
    name: "Digital Kiosk Solutions",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});

export const digitalKioskServiceJsonLd = () => JSON.stringify(digitalKioskService).replace(/</g, "\\u003c");
