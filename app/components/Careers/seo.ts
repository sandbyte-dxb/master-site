import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { canonicalUrl } from "@/app/components/common/site";
import { heroData } from "./data";

// SEO for /careers: head tags. app/(user)/careers/page.tsx only imports it. The job pages (/careers/<slug>) take the
// careers address and the fallback share image from here; their own SEO comes from the admin.

export const careersUrl = canonicalUrl("/careers");
// The hero photo as a clean JPEG: banner.webp, shown in the hero, has a stray word on its left edge
export const careersShareImage = "/assets/images/careers/banner.jpeg";

const TITLE = "Careers at GS IT | IT & AV Jobs in Dubai";
const DESCRIPTION =
  "Join GS IT in Dubai. See current IT and AV sales jobs, learn what it is like to work across IT, AV, cloud and security, and send us your CV.";
const OG_TITLE = "Careers at GS IT: Join Our Team in Dubai";
const OG_DESCRIPTION = "See open IT and AV sales roles at GS IT in Dubai, or send us your CV for future openings.";

export async function careersMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ backgroundImage: careersShareImage, backgroundImageAlt: heroData.imageAlt });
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
