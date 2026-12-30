import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";

// og: and twitter: tags built from a page's own title, description and photo, so they follow the page by themselves.

type SharePhoto = { src: string; alt: string };

/** openGraph and twitter tags for a page. The photo's real size and type are read from the file at build time.
 *  og:url uses SITE (staging until go-live), like the share image, so previews can be checked before launch. */
export async function shareTags(path: string, title: string, description: string, photo: SharePhoto): Promise<Pick<Metadata, "openGraph" | "twitter">> {
  const image = await bannerShareImage({ mobbanner: photo.src, backgroundImageAlt: photo.alt });
  const images = image ? [image] : undefined;
  return {
    openGraph: { type: "website", siteName: "GS IT", locale: "en_AE", url: `${SITE}${path}`, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

type ProductSeoData = {
  seo: { title: string; description: string };
  heroData: { gallery: SharePhoto[] };
};

/** All head tags of a product page from its product data. The share image is the first photo in the product's gallery. */
export async function productMetadata(path: string, data: ProductSeoData): Promise<Metadata> {
  const { title, description } = data.seo;
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(path) },
    ...(await shareTags(path, title, description, data.heroData.gallery[0])),
  };
}
