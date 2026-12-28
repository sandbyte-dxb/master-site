import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, OurSolutionData } from "./data";

// Head tags and JSON-LD for /podcast-room-av-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/podcast-room-av-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Podcast Room AV Solutions Dubai | Studio Setup | GS IT";
const DESCRIPTION =
  "Podcast room AV solutions in Dubai covering audio, video, acoustics, lighting, streaming and control, installed by GS IT. Talk to our AV team today.";
const OG_TITLE = "Podcast Room AV Design & Installation in Dubai | GS IT";
const OG_DESCRIPTION =
  "Integrated microphones, cameras, acoustic treatment, lighting, streaming and control for podcast rooms across Dubai and the UAE. Discuss your room with GS IT.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function podcastRoomMetadata(): Promise<Metadata> {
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
// shared ProfessionalService); serviceType and description from the 2026-12-27 SEO handoff. Offers: the visible "Our Solutions" cards, in page order.
export const podcastRoomService = serviceSchema({
  path: PATH,
  name: "Podcast Room AV Solutions in Dubai",
  alternateName: "Professional Podcast Room Solutions",
  serviceType: [
    "Podcast room AV design",
    "Podcast room AV installation and integration",
    "Podcast studio acoustic treatment",
    "Podcast video and lighting systems",
    "Podcast recording and streaming systems",
    "Podcast room AV control",
  ],
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports podcast room AV in Dubai and across the UAE, covering microphones, mixers, cameras, acoustic treatment, studio lighting, recording and streaming systems and AV control.",
  audience: { audienceType: "Podcast creators, corporate teams, agencies and educators" },
  catalog: {
    name: "Podcast Room AV Solutions",
    offers: offersFrom(OurSolutionData.items, (c) => c.title, (c) => c.description),
  },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const podcastRoomJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqHeaderData.faqData),
      },
      podcastRoomService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
