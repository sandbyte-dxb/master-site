import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { data } from "./data";

// Head tags and JSON-LD for /smart-classroom-av-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/smart-classroom-av-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Smart Classroom AV Solutions in Dubai for Schools | GS IT";
const DESCRIPTION =
  "Smart classroom AV solutions in Dubai for schools and universities, covering displays, audio, room control and lecture capture. Book a free consultation.";
const OG_TITLE = "Smart Classroom AV for Dubai Schools & Universities | GS IT";
const OG_DESCRIPTION =
  "One team for classroom displays, audio, room control, lecture capture and the network behind them. Share your floor plans and request a callback.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function smartClassroomMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(data.bannerData);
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
// shared ProfessionalService); serviceType and description from the 2026-12-27 SEO handoff. Service-only page: no OfferCatalog.
export const smartClassroomService = serviceSchema({
  path: PATH,
  name: "Smart Classroom AV Solutions in Dubai",
  alternateName: "Smart Classroom Systems",
  serviceType: [
    "Smart classroom AV design and installation",
    "Classroom display and projection systems",
    "Classroom audio and microphone systems",
    "Lecture capture and hybrid classroom systems",
    "Classroom room control and AV programming",
  ],
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports smart classroom AV for schools and universities across Dubai and the UAE, covering displays, audio, cameras, room control and the network behind them.",
  audience: { audienceType: "Schools and universities" },
});

// The ProfessionalService block is printed by the shared layout; the Service provider points at it (businessRef).
export const smartClassroomJsonLd = () =>
  JSON.stringify(
    [
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(data.faqHeaderData.faqData),
      },
      smartClassroomService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
