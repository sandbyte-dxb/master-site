import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import type { MicrosoftPageData } from "@/app/components/MicrosoftPage/types";
import { page as content } from "@/app/components/MicrosoftPage/data/cloud-migration";
import { pageSeo } from "@/app/components/MicrosoftPage/seo/seo-cloud-migration";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { cloudMigrationService } from "@/app/components/MicrosoftPage/seo/cloud-migration";

// Content from ../data, SEO (meta, OG/Twitter, schema) from ../seo
const data: MicrosoftPageData = { ...content, ...pageSeo };

// og:url on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function generateMetadata(): Promise<Metadata> {
  const base = microsoftMetadata(data);
  const shareImage = await bannerShareImage(data.hero);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      locale: "en_AE",
      url: URL,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      ...base.twitter,
      site: "@gsituae",
      images: shareImage
        ? [{ url: shareImage.url, alt: shareImage.alt }]
        : undefined,
    },
  };
}

// Schema: the FAQPage, with its questions from the visible FAQ; schemaFilter leaves out the hidden BreadcrumbList
export default function Page() {
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards
  const jsonLd = [...withVisibleFaq(data.jsonLd, data.faq.faqData), cloudMigrationService];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c"),
        }}
      />
      <MicrosoftPage data={data} />
    </>
  );
}
