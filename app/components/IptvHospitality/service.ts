// Service schema for /hospitality-iptv, from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "Our Solutions" cards, so editing those cards updates the schema too.
// The zone and integration cards are left out: they show where it is used and what it connects to.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { solutionData } from "./data";

const PATH = "/hospitality-iptv";

export const hospitalityIptvService = serviceSchema({
  path: PATH,
  name: "IPTV Solutions for Hotels and Hospitals in the UAE",
  alternateName: "Hospitality and Healthcare IPTV",
  serviceType: "Hotel and Hospital IPTV Installation",
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports IPTV systems for hotels and hospitals in Dubai and across the UAE, connecting guest and patient screens with property management and clinical systems.",
  audience: { audienceType: "Hotels, serviced residences, hospitals and care homes" },
  catalog: {
    name: "Hotel and Hospital IPTV Solutions",
    offers: offersFrom(solutionData.items, (c) => c.title, (c) => c.description),
  },
});

export const hospitalityIptvServiceJsonLd = () => JSON.stringify(hospitalityIptvService).replace(/</g, "\\u003c");
