// Service schema for /switching-and-routing-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "solutions", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { switchingAndRoutingSolutions as page } from "./data";

const PATH = "/switching-and-routing-solutions";

export const switchingService = serviceSchema({
  path: PATH,
  name: "Switching and Routing Solutions in Dubai",
  alternateName: "Managed Switching and Enterprise Routing",
  serviceType: "Switching and Routing",
  category: "IT Infrastructure Services",
  description:
    "GS IT designs, deploys and supports switching and routing networks in Dubai and across the UAE, with managed Layer 2 and Layer 3 switches, enterprise routers, VLANs, PoE and QoS for offices, campuses and branches.",
  audience: { audienceType: "Offices, campuses and multi-branch businesses in the UAE" },
  catalog: {
    name: "Switching and Routing Services",
    offers: offersFrom(sectionOfType(page.sections, "solutions", "grid", PATH).items, (c) => c.title, (c) => c.description),
  },
});

export const switchingServiceJsonLd = () => JSON.stringify(switchingService).replace(/</g, "\\u003c");
