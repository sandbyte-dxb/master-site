// Service schema for /marine-iptv, from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "Our Solutions" cards, so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData } from "./data";

const PATH = "/marine-iptv";

export const marineIptvService = serviceSchema({
  path: PATH,
  name: "Marine IPTV Solutions for Cruise Ships in the UAE",
  alternateName: "Maritime IPTV Solutions",
  serviceType: "Marine IPTV Installation",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs maritime IPTV systems for cruise operators in the UAE, running cabin screens and public displays from a single onboard headend, with support available under an AMC.",
  audience: { audienceType: "Cruise ship operators and fleets" },
  catalog: {
    name: "Marine IPTV Solutions",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});

export const marineIptvServiceJsonLd = () => JSON.stringify(marineIptvService).replace(/</g, "\\u003c");
