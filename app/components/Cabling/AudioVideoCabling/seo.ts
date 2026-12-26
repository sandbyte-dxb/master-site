// Service schema for /audio-video-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { audioVideoCablingData } from "./data";

export const audioVideoCablingService = serviceSchema({
  path: "/audio-video-cabling",
  name: "Audio Video Cabling in Dubai",
  alternateName: "AV Cabling Services",
  serviceType: "Audio Video Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the cabling behind meeting rooms, boardrooms, video walls and audio systems in Dubai, covering Cat6A, HDBaseT and AV-over-IP runs, floor boxes, speaker lines and the AV rack.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Audio Video Cabling Services",
    offers: offersFrom(audioVideoCablingData.services.services, (c) => c.title, (c) => c.description),
  },
});

export const audioVideoCablingServiceJsonLd = () =>
  JSON.stringify(audioVideoCablingService).replace(/</g, "\\u003c");
