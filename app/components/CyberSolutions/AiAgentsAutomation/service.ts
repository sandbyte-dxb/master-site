// Service schema for /ai-agents-automation, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// Kept apart from the page's data and SEO files so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { aiAgentsAutomation as page } from "./data";

export const aiAgentsService = serviceSchema({
  path: "/ai-agents-automation",
  name: "AI Agents and Automation Services in Dubai",
  alternateName: "AI Agent Development Services",
  serviceType: "AI Agent Development and Workflow Automation",
  category: "Cloud Services",
  description:
    "GS IT delivers AI agent development and workflow automation services in Dubai and across the UAE, customized to business processes and connected to existing applications.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "AI Agent and Automation Services",
    offers: offersFrom(sectionOfType(page.sections, "services", "choices", "/ai-agents-automation").groups.flatMap((g) => g.items), (c) => c.title, (c) => c.text?.text ?? ""),
  },
});

export const aiAgentsServiceJsonLd = () => JSON.stringify(aiAgentsService).replace(/</g, "\\u003c");
