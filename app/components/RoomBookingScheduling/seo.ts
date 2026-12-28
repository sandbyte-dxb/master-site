import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, solutionsData } from "./data";

// Head tags and JSON-LD for /room-booking-scheduling-solutions-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.
// Robots: none here, so the site-wide setting from the layout applies (siteRobots: noindex until go-live).

const PATH = "/room-booking-scheduling-solutions-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "Meeting Room Booking System Dubai | Room Scheduler | GS IT";
const DESCRIPTION =
  "Meeting room booking system in Dubai from GS IT: door-side scheduling panels synced with Microsoft 365, Google Workspace or Zoom. Book a consultation.";
const OG_TITLE = "Meeting Room Booking Panels & Calendar Integration | GS IT";
const OG_DESCRIPTION =
  "Door-side room panels, desk booking and no-show release for UAE offices, connected to the calendar your team already uses. Book a consultation.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function roomBookingMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(bannerData);
  const shareImage = banner && { ...banner, secureUrl: banner.url };
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the
// shared ProfessionalService); name, serviceType and description from the 2026-12-27 SEO handoff. Offers: the visible "Our Solutions" cards, the left column then the right.
export const roomBookingService = serviceSchema({
  path: PATH,
  name: "Meeting Room Booking & Scheduling Solutions in Dubai",
  alternateName: "Meeting Room Booking System",
  serviceType: [
    "Meeting room booking system",
    "Room scheduling panel installation",
    "Calendar platform integration",
    "Desk and hot desk booking",
    "Room occupancy sensing and utilization reporting",
  ],
  category: "Audio Visual Services",
  description:
    "GS IT supplies and installs meeting room booking systems in Dubai and across the UAE: door-side scheduling panels, calendar integration with Microsoft 365, Exchange, Google Workspace and Zoom Rooms, desk booking, no-show release, utilization reporting and in-house PoE cabling.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Room Booking and Scheduling Services",
    offers: offersFrom([...solutionsData.leftItems, ...solutionsData.rightItems], (c) => c.title, (c) => c.description),
  },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const roomBookingJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqHeaderData.faqData),
      },
      roomBookingService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
