// Service schema for /microsoft-defender, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "products", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-defender";

export const defenderService = serviceSchema({
  path: "/microsoft-defender",
  name: "Microsoft Defender Services in Dubai",
  alternateName: "Microsoft Defender Licensing and Setup",
  serviceType: "Threat Protection",
  category: "Microsoft Security Services",
  description:
    "GS IT licenses, deploys and tunes Microsoft Defender in Dubai to protect laptops, servers, phones, email, user accounts and cloud apps.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft Defender Services",
    offers: offersFrom(sectionOfType(content.sections, "products", "products", "/microsoft-defender").data.data, (c) => c.title, (c) => c.lead),
  },
});
