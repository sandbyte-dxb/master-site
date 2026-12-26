// Service schema for /iot-services, from the "Service and OfferCatalog schema code - 25 Dec" doc.
// The offers are read from the visible cards of the section with id "services", so editing those cards updates the schema too.
// Kept apart from the page's data file so it can read the page data without a circular import.
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { iotSolutionsDubai as page } from "./data";

const PATH = "/iot-services";

export const iotService = serviceSchema({
  path: PATH,
  name: "IoT Smart Building Services in Dubai",
  alternateName: "Smart Building Automation",
  serviceType: "IoT System Integration",
  category: "IT Infrastructure Services",
  description:
    "GS IT designs and integrates IoT systems that bring HVAC, lighting, access control and fire monitoring onto one connected smart building platform for facilities across Dubai and the UAE.",
  audience: { audienceType: "Offices, hotels, retail sites, hospitals, schools, government buildings and industrial sites" },
  catalog: {
    name: "IoT Smart Building Services",
    offers: offersFrom(sectionOfType(page.sections, "services", "roles", PATH).items, (c) => c.title, (c) => c.text),
  },
});

export const iotServiceJsonLd = () => JSON.stringify(iotService).replace(/</g, "\\u003c");
