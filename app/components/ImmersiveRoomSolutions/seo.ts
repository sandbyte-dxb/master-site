import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, runOfShowData } from "./data";

// Head tags and JSON-LD for /immersive-room-av-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/immersive-room-av-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Immersive Room Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Immersive room solutions in Dubai with blended projection or LED, touch and motion sensing, spatial sound and one-tablet control. Book a free site survey.";
const OG_TITLE = "Immersive Room Design, Installation & Support in Dubai | GS IT";
const OG_DESCRIPTION =
  "One team for projection or LED, sensing, spatial audio, content and room control, with a site survey before pricing. Plan your immersive room in Dubai.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function immersiveRoomMetadata(): Promise<Metadata> {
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

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc. The OfferCatalog (name from the SEO handoff)
// lists the room layouts read from the visible "Room Types" tabs: each layout's name and its four spec lines.
const immersiveRoomService = serviceSchema({
  path: PATH,
  name: "Immersive Room Solutions in Dubai",
  alternateName: "Immersive Room AV",
  serviceType: "Immersive Room AV Integration",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs immersive room solutions in Dubai that turn walls and floors into one responsive space, integrating displays, audio-visual systems and interactive technologies.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Immersive room layouts",
    offers: offersFrom(
      runOfShowData.segments,
      (s) => s.label,
      (s) => [s.disp, s.proj, s.sens, s.aud].map((line) => `${line}.`).join(" "),
    ),
  },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const immersiveRoomJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(faqHeaderData.faqData),
      },
      immersiveRoomService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
