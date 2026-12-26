// Service schema for /it-consulting, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// The navy card that links to another page (it has an href) is not a service and is left out.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { itConsulting as page } from "./data";

const PATH = "/it-consulting";

export const itConsultingService = serviceSchema({
  path: PATH,
  name: "IT Consulting Services in Dubai",
  alternateName: "IT Consultancy in Dubai",
  serviceType: "IT Consulting",
  category: "IT Consulting Services",
  description:
    "GS IT assesses a business's systems, security and IT spend in Dubai, then provides a prioritized roadmap covering IT strategy, infrastructure, cybersecurity, compliance and cloud planning.",
  audience: { audienceType: "Growing companies and IT managers in the UAE" },
  catalog: {
    name: "IT Consulting Services",
    offers: offersFrom(sectionOfType(page.sections, "services", "tagCards", PATH).items.filter((c) => !c.href), (c) => c.title, (c) => c.description),
  },
});

export const itConsultingServiceJsonLd = () => JSON.stringify(itConsultingService).replace(/</g, "\\u003c");
