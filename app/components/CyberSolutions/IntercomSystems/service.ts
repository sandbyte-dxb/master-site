// Service schema for /intercom-systems, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "intercom-types" (the photo cards, then the cards under them), so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { intercomSystems as page } from "./data";

const PATH = "/intercom-systems";
const types = sectionOfType(page.sections, "intercom-types", "choices", PATH);

export const intercomService = serviceSchema({
  path: PATH,
  name: "Intercom Systems in Dubai",
  alternateName: "Video Door Entry Systems",
  serviceType: "Intercom Installation",
  category: "ELV and Physical Security",
  description:
    "GS IT designs and installs audio and video intercom systems in Dubai and across the UAE for offices, apartment towers, villas, gates and industrial sites.",
  audience: { audienceType: "Offices, residential towers, villas and gated sites" },
  catalog: {
    name: "Intercom Systems by Property Type",
    offers: [
      ...offersFrom(types.groups.flatMap((g) => g.items), (c) => c.title, (c) => c.text?.text ?? ""),
      ...offersFrom((types.after ?? []).flatMap((a) => (a.kind === "cards" ? a.items : [])), (c) => c.title, (c) => c.description),
    ],
  },
});

export const intercomServiceJsonLd = () => JSON.stringify(intercomService).replace(/</g, "\\u003c");
