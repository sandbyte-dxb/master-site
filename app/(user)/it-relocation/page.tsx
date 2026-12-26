import type { Metadata } from "next";
import Index from "@/app/components/ItRelocation/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { canonicalUrl } from "@/app/components/common/site";
import { itRelocation as page } from "@/app/components/ItRelocation/data";
import { itRelocationServiceJsonLd } from "@/app/components/ItRelocation/service";

const base = managedItMetadata(page);

// og:url on the live domain, same as the canonical (the shared helper uses the site address)
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${page.slug}`) },
};

const page_ = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itRelocationServiceJsonLd() }} />
    <Index />
  </>
);

export default page_;
