import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// SEO for /about-us: head tags and JSON-LD. app/(user)/about-us/page.tsx only imports it.
// The shared layout prints the GS IT ProfessionalService block. The page has no FAQ.

const TITLE = "About GS IT | Trusted IT Company in Dubai Since 2013";
const DESCRIPTION =
  "GS IT is a Dubai IT company established in 2013. We bring 14+ years of IT, cybersecurity, cloud, AV and CCTV solutions to 1,500+ UAE organizations.";
const OG_TITLE = "Meet GS IT: One Accountable Technology Team in Dubai";
const OG_DESCRIPTION =
  "Our story, values and people: 150+ specialists across IT, security, cloud and AV supporting UAE businesses with one accountable team.";

// Share image: the page has no banner photo, so it uses this team photo (no longer in the team slider)
const SHARE_PHOTO = "/assets/images/about/team-4.jpeg";
const SHARE_PHOTO_ALT = "GS IT team group photo outside an office building";

export async function aboutUsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({
    backgroundImage: SHARE_PHOTO,
    backgroundImageAlt: SHARE_PHOTO_ALT,
  });
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl("/about-us") },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: canonicalUrl("/about-us"),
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

// AboutPage schema from the SEO sheet. The company's @id says it is the same one as the ProfessionalService block
export const aboutUsJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About GS IT",
    url: canonicalUrl("/about-us"),
    description:
      "About GS IT, a Dubai IT company established in 2013, providing IT, cybersecurity, cloud, AV and CCTV solutions to organizations across the UAE.",
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Organization",
      ...businessRef,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: canonicalUrl("/"),
      foundingDate: "2013",
    },
  }).replace(/</g, "\\u003c");
