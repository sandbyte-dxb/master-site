import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { officeCablingData } from "./data";

// Head tags and JSON-LD for /office-cabling, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/office-cabling";
const URL = canonicalUrl(PATH);
const TITLE = "Office Cabling in Dubai | Cat6A Network Points | GS IT";
const DESCRIPTION =
  "Office cabling in Dubai for fit-outs, upgrades and moves. Cat6A points at every desk, comms room racks, and cabling tested, labeled and recorded at handover.";
const OG_TITLE = "Office Cabling in Dubai: Every Desk Ready on Move-In Day | GS IT";
const OG_DESCRIPTION =
  "Cat6A points at every desk, meeting room and ceiling, a comms room that is labeled and tested, and an outlet schedule you can hand to your IT team.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function officeCablingMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(officeCablingData.hero);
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
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// FAQPage built from the visible FAQ. The ProfessionalService block is printed by the shared layout.
export const officeCablingJsonLd = () => faqPageJsonLd(PATH, officeCablingData.faq.faqData);
