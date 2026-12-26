// Service schema for /podcast-room-av-solutions, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Our Solutions" cards, in page order.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { OurSolutionData } from "./data";

export const podcastRoomService = serviceSchema({
  path: "/podcast-room-av-solutions",
  name: "Podcast Room AV Solutions in Dubai",
  alternateName: "Professional Podcast Room Solutions",
  serviceType: "Podcast Room AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs podcast rooms in Dubai with integrated audio, video, acoustics, lighting, recording and control systems planned around the recording workflow.",
  audience: { audienceType: "Podcast creators, corporate teams, agencies and educators" },
  catalog: {
    name: "Podcast Room AV Solutions",
    offers: offersFrom(OurSolutionData.items, (c) => c.title, (c) => c.description),
  },
});

export const podcastRoomServiceJsonLd = () =>
  JSON.stringify(podcastRoomService).replace(/</g, "\\u003c");
