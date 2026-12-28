import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

// SEO for /room-acoustics-sound-masking-solutions: meta, OG/Twitter and JSON-LD. The page content is in ./data.json.
// The ProfessionalService block is printed site-wide by the shared layout; the Service points at it (businessRef).
const PATH = "/room-acoustics-sound-masking-solutions";
const URL = canonicalUrl(PATH);
const data = fillPortfolio(rawData);

const TITLE = "Room Acoustics & Sound Masking Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Room acoustic treatment and sound masking solutions in Dubai. GS IT designs quieter offices, meeting rooms and open workspaces with better speech privacy.";
const OG_TITLE = "Room Acoustic Treatment & Sound Masking for Dubai Offices | GS IT";
const OG_DESCRIPTION =
  "Reduce echo and noise, protect speech privacy and keep open offices, meeting rooms and glass-walled spaces focused. Request an acoustic assessment from GS IT.";

// Share image: the mobile banner, its real size and type, and the banner alt (bannerShareImage).
// Async because bannerShareImage reads the file; the route uses this as its generateMetadata.
export async function roomAcousticsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "One Acoustic Environment" cards, so editing those cards updates the schema too.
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

/** One JSON string per block: the FAQPage (from the visible FAQ) and the Service. */
export const roomAcousticsJsonLd = () => [
  faqPageJsonLd(PATH, data.faqHeaderData.faqData),
  JSON.stringify(roomAcousticsService).replace(/</g, "\\u003c"),
];
