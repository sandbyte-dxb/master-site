// Service schema for /microsoft-copilot, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "options", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-copilot";

export const copilotService = serviceSchema({
  path: "/microsoft-copilot",
  name: "Microsoft 365 Copilot Setup and Licensing in Dubai",
  alternateName: "Microsoft 365 Copilot in Dubai",
  serviceType: "Microsoft 365 Copilot Deployment",
  category: "Microsoft Services",
  description:
    "GS IT helps businesses across the UAE choose the right Microsoft 365 Copilot license, secure sensitive files before rollout and train teams to use Copilot effectively.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Copilot Licensing Options",
    offers: offersFrom(sectionOfType(page.sections, "options", "products", "/microsoft-copilot").data.data, (c) => c.title, (c) => c.lead),
  },
});
