import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /server-and-storage, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/server-and-storage";
const URL = canonicalUrl(PATH);
const TITLE = "Server & Storage Solutions Dubai | Installation & AMC | GS IT";
const DESCRIPTION =
  "Server and storage solutions in Dubai: tower, rack and blade installation, NAS, SAN and hybrid storage, migration and AMC support. GS IT sizes it to your workload.";
const OG_TITLE = "Server and Storage Solutions in Dubai, Sized to Your Workload";
const OG_DESCRIPTION =
  "Get the right servers and storage for your applications and data. GS IT assesses your workload, installs on site and supports it across the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function serverStorageMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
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
export const serverStorageJsonLd = () => faqPageJsonLd(PATH, faqHeaderData.faqData);
