// Service schema for /ballroom-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// Service only: the doc gives no OfferCatalog for this page. To add one later, add `catalog` with offersFrom(<the cards>).
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

export const ballroomService = serviceSchema({
  path: "/ballroom-av-solutions",
  name: "Ballroom AV Solutions in Dubai",
  alternateName: "Ballroom Audio Visual Systems",
  serviceType: "Ballroom AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT delivers ballroom AV solutions in Dubai, covering LED screens, projection, zoned audio and room combining for galas, banquets and formal events.",
  audience: { audienceType: "Ballroom and event venues" },
});

export const ballroomServiceJsonLd = () => JSON.stringify(ballroomService).replace(/</g, "\\u003c");
