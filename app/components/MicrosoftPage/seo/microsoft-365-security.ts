// Service schema for /microsoft-365-security, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-365-security";

export const m365SecurityService = serviceSchema({
  path: "/microsoft-365-security",
  name: "Microsoft 365 Security Solutions in Dubai",
  alternateName: "Microsoft Security Products",
  serviceType: "Microsoft 365 Security",
  category: "Microsoft Security Services",
  description:
    "GS IT licenses, deploys and supports Microsoft 365 security in Dubai, setting up Defender, Entra, Intune, Purview and Sentinel as one system for identities, devices and data.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Security Services",
    offers: offersFrom(sectionOfType(page.sections, "products", "products", "/microsoft-365-security").data.data, (c) => c.title, (c) => c.lead),
  },
});
