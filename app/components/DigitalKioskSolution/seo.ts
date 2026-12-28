import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /digital-kiosks, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/digital-kiosks";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Digital Kiosk Solutions in Dubai | Touch Screen Kiosks | GS IT";
const DESCRIPTION =
  "Digital kiosk solutions in Dubai: wayfinding, check-in, queue, payment and outdoor kiosks, installed and supported by GS IT. Book a consultation.";
const OG_TITLE = "Touch Screen Kiosk Solutions for Dubai Businesses | GS IT";
const OG_DESCRIPTION =
  "Wayfinding, check-in, queue and payment kiosks for indoor and outdoor sites. GS IT handles the site survey, installation and ongoing support across the UAE.";
// Share image alt: the banner's alt (backgroundImageAlt), one alt for every screen size
const SHARE_ALT = bannerData.backgroundImageAlt;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots is not set here: the handoff has no robots tag, so the page keeps the layout's value.
export async function digitalKiosksMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(bannerData);
  const shareImage = banner && { ...banner, alt: SHARE_ALT };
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
      images: shareImage
        ? [{ url: shareImage.url, alt: shareImage.alt }]
        : undefined,
    },
  };
}

// Page schema: FAQPage only (the handoff has no other schema for this page), its questions follow the visible FAQ.
// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx).
// One block, printed as a single object (not an array), as before the move.
const [faqPage] = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
  ],
  faqHeaderData.faqData,
);

export const digitalKiosksJsonLd = () =>
  JSON.stringify(faqPage, schemaFilter).replace(/</g, "\\u003c");
