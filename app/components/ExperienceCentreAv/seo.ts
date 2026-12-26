// Service schema for /experience-centre-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible system cards, grouped under their tab names; a card title is its two lines joined.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import rawData from "./data.json";

export const experienceCentreService = serviceSchema({
  path: "/experience-centre-av-solutions",
  name: "Experience Centre AV Solutions in Dubai",
  alternateName: "Showroom and Experience Centre AV",
  serviceType: "Experience Centre AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs, programs and supports experience centre and showroom AV in Dubai, and runs the cabling, network and security behind every zone.",
  audience: { audienceType: "Showrooms, sales galleries, visitor centres and executive briefing centres" },
  catalog: {
    name: "Experience Centre AV Solutions",
    groups: rawData.systemData.cardData.map((tab) => ({ name: tab.label, offers: offersFrom(tab.cards, (c) => `${c.titleLine1} ${c.titleLine2}`, (c) => c.description) })),
  },
});

export const experienceCentreServiceJsonLd = () =>
  JSON.stringify(experienceCentreService).replace(/</g, "\\u003c");
