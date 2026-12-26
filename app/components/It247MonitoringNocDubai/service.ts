// Service schema for /24-7-it-monitoring-noc-dubai, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// Kept apart from the page's data and SEO files so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { it247MonitoringNocDubai as page } from "./data";

export const nocService = serviceSchema({
  path: "/24-7-it-monitoring-noc-dubai",
  name: "24/7 IT Monitoring and NOC Services in Dubai",
  alternateName: "Managed NOC Services",
  serviceType: "IT Monitoring and Network Operations Center (NOC)",
  category: "Managed IT Services",
  description:
    "GS IT runs its own network operations center (NOC), staffed by engineers 24/7, monitoring networks, servers, cloud services, backups and business applications for businesses across the UAE and fixing most issues remotely.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "IT Monitoring and NOC Services",
    // The last card ends with its "Learn more" link label, which is not part of the description
    offers: offersFrom(sectionOfType(page.sections, "services", "tagCards", "/24-7-it-monitoring-noc-dubai").items, (c) => c.title, (c) => c.description.replace(/\s*Learn more$/, "")),
  },
});

export const nocServiceJsonLd = () => JSON.stringify(nocService).replace(/</g, "\\u003c");
