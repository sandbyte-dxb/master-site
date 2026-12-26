// Service schema for /it-relocation, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { itRelocation as page } from "./data";

const PATH = "/it-relocation";

export const itRelocationService = serviceSchema({
  path: PATH,
  name: "Office IT Relocation Services in Dubai",
  alternateName: "IT Moving Services",
  serviceType: "Office IT Relocation",
  category: "Managed IT Services",
  description:
    "GS IT plans and carries out office IT relocation in Dubai and across the UAE, transporting, reconnecting and testing servers, networks, workstations and phones, with after-hours cutovers that help limit downtime.",
  audience: { audienceType: "Businesses moving offices, floors or server rooms in the UAE" },
  catalog: {
    name: "IT Relocation Services",
    offers: offersFrom(sectionOfType(page.sections, "services", "tagCards", PATH).items, (c) => c.title, (c) => c.description),
  },
});

export const itRelocationServiceJsonLd = () => JSON.stringify(itRelocationService).replace(/</g, "\\u003c");
