// Service schema for /audio-video-cabling, from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

export const audioVideoCablingService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Audio Video Cabling in Dubai",
  alternateName: "AV Cabling Services",
  serviceType: "Audio Video Cabling",
  category: "Structured Cabling Services",
  url: canonicalUrl("/audio-video-cabling"),
  description:
    "GS IT installs the cabling behind meeting rooms, boardrooms, video walls and audio systems in Dubai, covering Cat6A, HDBaseT and AV-over-IP runs, floor boxes, speaker lines and the AV rack.",
  provider: businessRef,
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Businesses in Dubai and the UAE",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Audio Video Cabling Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Meeting & video room cabling",
          description:
            "Rooms that join Teams or Zoom calls every day, with a display, camera, ceiling microphones and guest connections.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Boardroom & training room cabling",
          description:
            "Larger rooms with two displays or a projector, a lectern and audio that has to reach every seat.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Display, video wall & signage cabling",
          description:
            "Screens and players across a floor or building, fed point to point or over an AV network.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Microphone & speaker cabling",
          description:
            "Ceiling microphones, background music, paging zones and stage audio in halls and lobbies.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AV rack & control cabling",
          description:
            "The rack or credenza every run returns to, with extenders, switch, amplifiers and control processor.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Re-cabling rooms in use",
          description:
            "Rooms that drop video or audio, use VGA at the table or have cables taped across the floor.",
        },
      },
    ],
  },
};

export const audioVideoCablingServiceJsonLd = () =>
  JSON.stringify(audioVideoCablingService).replace(/</g, "\\u003c");
