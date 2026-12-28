// Service schema for /it-outsourcing-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// Offers: the three delivery models (section "models": each model's short line and its "How it runs" line, joined),
// then the service cards (section "services"), without the navy card that links to another page (it has an href).
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { itOutsourcingDubai as page } from "./data";

const PATH = "/it-outsourcing-dubai";

export const itOutsourcingService = serviceSchema({
  path: PATH,
  name: "IT Outsourcing Services in Dubai",
  alternateName: "Outsourced IT Department",
  serviceType: "IT Outsourcing",
  category: "Managed IT Services",
  description:
    "GS IT provides IT outsourcing services in Dubai and across the UAE, running IT end to end or supporting in-house staff with helpdesk, 24/7 monitoring, on-site engineers, security and procurement.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "IT Outsourcing Services",
    offers: [
      ...offersFrom(sectionOfType(page.sections, "models", "tiers", PATH).data.priorityLevels, (m) => m.title, (m) => `${m.description} ${m.resolutionApproachDesc}`),
      ...offersFrom(sectionOfType(page.sections, "services", "tagCards", PATH).items.filter((c) => !c.href), (c) => c.title, (c) => c.description),
    ],
  },
});

export const itOutsourcingServiceJsonLd = () => JSON.stringify(itOutsourcingService).replace(/</g, "\\u003c");
