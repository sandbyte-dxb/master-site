// Service schema for /virtualization, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "offer", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { virtualization as page } from "./data";

const PATH = "/virtualization";

export const virtualizationService = serviceSchema({
  path: PATH,
  name: "Virtualization Services in Dubai",
  alternateName: "Server, Storage and Desktop Virtualization",
  serviceType: "Virtualization",
  category: "IT Infrastructure Services",
  description:
    "GS IT plans, builds and supports server, storage, network and desktop virtualization in Dubai and across the UAE, turning underused servers into a shared pool of virtual machines.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Virtualization Services",
    offers: offersFrom(sectionOfType(page.sections, "offer", "grid", PATH).items, (c) => c.title, (c) => c.description),
  },
});

export const virtualizationServiceJsonLd = () => JSON.stringify(virtualizationService).replace(/</g, "\\u003c");
