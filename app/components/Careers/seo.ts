import type { Metadata } from "next";
import shareImageFile from "@/public/assets/images/careers/mob-careers-banner.jpg";
import { canonicalUrl, SITE } from "@/app/components/common/site";
import { heroData } from "./data";

// SEO for /careers: head tags. app/(user)/careers/page.tsx only imports it. The job pages (/careers/<slug>) take the
// careers address and the fallback share image from here; their own SEO comes from the admin.

export const careersUrl = canonicalUrl("/careers");
// Fallback share image of the job pages. The hero photo as a clean JPEG: banner.webp, shown in the hero, has a stray word on its left edge
export const careersShareImage = "/assets/images/careers/banner.jpeg";

// Share image of /careers: the mobile banner.
// Not bannerShareImage: it opens the file in public/ with sharp, and this page is rendered on every request. On Vercel
// the page's server function has no public/ folder, so that failed and the page didn't load. The import above reads the
// real width and height at build time instead. Keep it on the same file as heroData.mobileImage.
const shareImage = {
  url: `${SITE}${heroData.mobileImage}`,
  type: "image/jpeg",
  width: shareImageFile.width,
  height: shareImageFile.height,
  alt: heroData.imageAlt,
};

const TITLE = "Careers at GS IT | IT & AV Jobs in Dubai";
const DESCRIPTION =
  "Join GS IT in Dubai. See current IT and AV sales jobs, learn what it is like to work across IT, AV, cloud and security, and send us your CV.";
const OG_TITLE = "Careers at GS IT: Join Our Team in Dubai";
const OG_DESCRIPTION = "See open IT and AV sales roles at GS IT in Dubai, or send us your CV for future openings.";

export function careersMetadata(): Metadata {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: careersUrl },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: careersUrl,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}
