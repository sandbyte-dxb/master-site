import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// SEO for the home page (/): head tags and JSON-LD. app/(user)/page.tsx only imports it.
// The shared layout prints the GS IT ProfessionalService block.

const TITLE = "IT Solutions Company in Dubai | Complete IT Services | GS IT";
const DESCRIPTION =
  "GS IT - Dubai’s trusted IT solutions partner since 2013. Infrastructure, IT Support, Cloud, Cybersecurity, AV & ELV solutions for UAE businesses. Get a consultation!";
const OG_TITLE = "Your Trusted Technology Partner for Business in Dubai | GS IT";
const OG_DESCRIPTION =
  "Partner with GS IT for reliable IT solutions in Dubai, helping businesses simplify technology, improve productivity and keep their operations running smoothly.";

// Share image: the desktop banner, as in the SEO sheet (the phone photo is only 358px wide). It follows the banner by
// itself: real size and type, and the banner alt
export async function homeMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({
    backgroundImage: bannerData.backgroundImage,
    backgroundImageAlt: bannerData.backgroundImageAlt,
  });
  return {
    metadataBase: new URL(SITE),
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl("/") },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: canonicalUrl("/"),
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image && [image],
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image && [{ url: image.url, alt: image.alt }],
    },
  };
}

// WebSite schema from the SEO sheet. The publisher's @id says it is the same company as the ProfessionalService block
const webSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GS IT",
  alternateName: "Global Surf IT Infrastructure",
  url: canonicalUrl("/"),
  inLanguage: "en-US",
  publisher: { "@type": "Organization", ...businessRef, name: "GS IT", url: canonicalUrl("/") },
};

// One JSON-LD script per block: WebSite, and the FAQPage from the FAQ shown on the page
export const homeJsonLd = () => [JSON.stringify(webSite).replace(/</g, "\\u003c"), faqPageJsonLd("/", faqHeaderData.faqData)];
