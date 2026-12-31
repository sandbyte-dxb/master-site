import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { webApplicationFirewall as content } from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/data";
import { pageSeo } from "@/app/components/CyberSolutions/WebApplicationFirewallDubai/seo";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema.
const page: CyberSolutionPage = { ...content, ...pageSeo };

// Share image: follows the banner by itself (the mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = solutionMetadata(page);
  const { image, mobileImage } = page.hero;
  const shareImage = await bannerShareImage({ mobbanner: mobileImage, backgroundImage: image.src, backgroundImageAlt: image.alt });
  return {
    ...base,
    openGraph: { ...base.openGraph, images: shareImage ? [shareImage] : base.openGraph?.images },
    twitter: { ...base.twitter, images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : base.twitter?.images },
  };
}

export default function Page() {
  // Banner options: see BannerOptions in Index.tsx
  return <Index page={page} darkMode darkTone="#1b2338" hideOverlayFrom={1715} mobileImageHeight={340} mobileImagePosition="80% center" />;
}
