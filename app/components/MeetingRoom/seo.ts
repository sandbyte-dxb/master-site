import { CANONICAL_SITE } from "../common/site";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { offersData } from "./data";

// og:url and schema addresses on the live domain, as in the SEO handoff
const PAGE = `${CANONICAL_SITE}/meeting-room-solutions`;
const TITLE = "Meeting Room Solutions Dubai | Modern Meeting Room Technology";
const DESCRIPTION =
  "GS IT designs, installs and supports meeting room solutions in Dubai, from huddle rooms to boardrooms: video conferencing, scheduling panels and AV.";
const SOCIAL_TITLE = "Meeting Room Solutions in Dubai | GS IT";
const SOCIAL_DESCRIPTION =
  "Smart meeting room technology in Dubai: video conferencing, interactive displays, room scheduling and AV integration, designed, installed and supported by GS IT.";

// Share image (og:image, twitter:image): page.tsx builds it from the
// banner (bannerShareImage: mobile banner, its real size and type, the banner alt), so they follow the banner.
export const seo = {
  url: PAGE,
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    siteName: "GS IT",
    locale: "en_AE",
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    type: "website" as const,
    url: PAGE,
  },
  twitter: {
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
  },
  // Breadcrumb (hidden site-wide); the GS IT ProfessionalService block is printed site-wide by the (user) layout
  structuredData: {
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Meeting Room Solutions", item: PAGE },
      ],
    },
  },
};

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
// Offers: the visible solution cards; a card title is its two lines joined
export const meetingRoomService = serviceSchema({
  path: "/meeting-room-solutions",
  name: "Meeting Room Solutions in Dubai",
  alternateName: "Smart Meeting Room Solutions",
  serviceType: "Meeting Room AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports meeting room solutions in Dubai and across the UAE, from huddle rooms to boardrooms, covering video conferencing, displays, scheduling panels, audio and room control.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Meeting Room Solutions",
    offers: offersFrom(offersData.cardsitem, (c) => `${c.titleLine1} ${c.titleLine2}`, (c) => c.description),
  },
});
