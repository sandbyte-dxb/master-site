// Service schema for /microsoft-365, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "plans", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page } from "../data/microsoft-365";

export const m365Service = serviceSchema({
  path: "/microsoft-365",
  name: "Microsoft 365 Licensing and Support in Dubai",
  alternateName: "Microsoft 365 Plans in Dubai",
  serviceType: "Microsoft 365 Licensing",
  category: "Microsoft Services",
  description:
    "GS IT licenses Business, Enterprise and Frontline Microsoft 365 plans for UAE teams, moves mail and files across, and supports users after go-live.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft 365 Plans and Services",
    offers: offersFrom(sectionOfType(page.sections, "plans", "products", "/microsoft-365").data.data, (c) => c.title, (c) => c.lead),
  },
});
