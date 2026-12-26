import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { audioVideoCablingData } from "./data";

// Head tags and JSON-LD for /audio-video-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/audio-video-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Audio Video Cabling in Dubai | AV Wiring Company | GS IT";
const DESCRIPTION =
  "GS IT installs audio video cabling in Dubai: Cat6A, HDBaseT and AV-over-IP runs, table and floor boxes, speaker lines and AV racks, labeled and tested.";
const OG_TITLE = "Audio Video Cabling in Dubai | Every AV Run Planned and Tested";
const OG_DESCRIPTION =
  "Great AV rooms look wireless; the cabling is just hidden well. GS IT cables meeting rooms, boardrooms, video walls and audio systems across Dubai.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function audioVideoCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(audioVideoCablingData.hero);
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

// FAQPage built from the visible FAQ. The ProfessionalService block is printed by the shared layout.
export const audioVideoCablingFaqJsonLd = () => faqPageJsonLd(PATH, audioVideoCablingData.faq.faqData);

// Service text from the "Service and OfferCatalog schema code - 25 Dec" doc; the offers follow the "What we provide" cards.
const service = serviceSchema({
  path: PATH,
  name: "Audio Video Cabling in Dubai",
  alternateName: "AV Cabling Services",
  serviceType: "Audio Video Cabling",
  category: "Structured Cabling Services",
  description:
    "GS IT installs the cabling behind meeting rooms, boardrooms, video walls and audio systems in Dubai, covering Cat6A, HDBaseT and AV-over-IP runs, floor boxes, speaker lines and the AV rack.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Audio Video Cabling Services",
    offers: offersFrom(
      audioVideoCablingData.services.services,
      (c) => c.title,
      (c) => c.description,
    ),
  },
});

export const audioVideoCablingServiceJsonLd = () => JSON.stringify(service).replace(/</g, "\\u003c");
