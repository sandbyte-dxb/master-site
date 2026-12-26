import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqs, heroData } from "./data";

// Head tags and JSON-LD for /optic-fiber-splicing, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/optic-fiber-splicing";
const URL = canonicalUrl(PATH);
const TITLE = "Fiber Optic Splicing Dubai | Optical Fiber Cable Splicing | GS IT";
const DESCRIPTION =
  "GS IT fusion splices, terminates and tests optical fiber in Dubai. Low-loss joints in patch panels and enclosures, with loss and OTDR results for every fiber.";
const OG_TITLE = "Fiber Optic Splicing in Dubai | Low-Loss Joints, Tested and Recorded";
const OG_DESCRIPTION =
  "GS IT fusion splices, terminates and tests the fiber that links your floors, buildings and data rooms, so every link is proven before it goes live.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function fiberSplicingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(heroData);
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
export const fiberSplicingJsonLd = () => faqPageJsonLd(PATH, faqs);
