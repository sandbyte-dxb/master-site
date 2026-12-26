// Service schema for /server-and-storage, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "What we offer" cards with the AMC card under them, then the storage cards of "Data Management".
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData, serverChoicesData } from "./data";

export const serverStorageService = serviceSchema({
  path: "/server-and-storage",
  name: "Server and Storage Solutions in Dubai",
  alternateName: "Server and Storage Infrastructure",
  serviceType: "Server and Storage Installation",
  category: "IT Infrastructure Services",
  description:
    "GS IT assesses, delivers and supports server and storage infrastructure across the UAE, handling hardware sizing, installation, network integration and ongoing support.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Server and Storage Solutions",
    offers: offersFrom(
      [...servicesData.servicesData, servicesData.cta, ...serverChoicesData.items.filter((c) => c.type === "card")],
      (c) => c.title,
      (c) => c.description ?? "",
    ),
  },
});

export const serverStorageServiceJsonLd = () =>
  JSON.stringify(serverStorageService).replace(/</g, "\\u003c");
