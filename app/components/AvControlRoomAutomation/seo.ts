import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqData } from "./data";

// Head tags and JSON-LD for /av-control-room-automation (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner image and its alt text and the FAQs, stays in ./data.ts.
// Robots: none here, so the site-wide setting from the layout applies (siteRobots: noindex until go-live).

const PATH = "/av-control-room-automation";
const URL = canonicalUrl(PATH);
const TITLE = "AV Control & Room Automation Solutions in Dubai | GS IT";
const DESCRIPTION =
  "AV control and room automation systems in Dubai that run displays, audio, lighting, blinds and room booking from one panel. Plan your room control with GS IT.";
const OG_TITLE = "Room Automation and AV Control Systems for Dubai Meeting Rooms | GS IT";
const OG_DESCRIPTION =
  "One touch panel starts, runs and shuts down every meeting room, from displays and cameras to lighting, blinds and booking. Talk to a GS IT AV engineer.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function avControlRoomMetadata(): Promise<Metadata> {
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

// Service schema: name, alternateName, serviceType and description from the 2026-12-27 SEO handoff; category and audience
// kept from the "Service and OfferCatalog schema code - 25 Dec" doc (the handoff has none). url on the live domain,
// provider points at the shared ProfessionalService.
export const avControlRoomService = serviceSchema({
  path: PATH,
  name: "AV Control & Room Automation Solutions in Dubai",
  alternateName: [
    "AV Control Systems Dubai",
    "Room Automation Solutions Dubai",
    "Conference Room Automation",
    "Meeting Room Automation",
  ],
  serviceType: [
    "AV control system design",
    "Meeting room automation",
    "Conference room automation",
    "Room control programming and integration",
  ],
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and programs AV control systems and room automation for Dubai and UAE workplaces, linking displays, cameras, audio, lighting, blinds and room booking to one control panel.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const avControlRoomJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqData.faqData),
      },
      avControlRoomService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
