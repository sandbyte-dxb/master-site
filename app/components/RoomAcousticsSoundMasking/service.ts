// Service schema for /room-acoustics-sound-masking-solutions, from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "One Acoustic Environment" cards, so editing those cards updates the schema too.
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const PATH = "/room-acoustics-sound-masking-solutions";
const data = fillPortfolio(rawData);

export const roomAcousticsService = serviceSchema({
  path: PATH,
  name: "Room Acoustics and Sound Masking Solutions in Dubai",
  alternateName: "Acoustic Treatment and Sound Masking",
  serviceType: "Room Acoustic Treatment and Sound Masking",
  category: "Audio Visual Services",
  description:
    "GS IT assesses, designs and installs room acoustic treatment, soundproofing and sound masking for offices, meeting rooms and open workspaces in Dubai and across the UAE, improving speech clarity and privacy.",
  audience: { audienceType: "Offices, healthcare, financial services and other businesses that need speech privacy" },
  catalog: {
    name: "Room Acoustics and Sound Masking Solutions",
    offers: offersFrom(data.solutionsData.items, (c) => c.title, (c) => c.description),
  },
});

export const roomAcousticsServiceJsonLd = () => JSON.stringify(roomAcousticsService).replace(/</g, "\\u003c");
