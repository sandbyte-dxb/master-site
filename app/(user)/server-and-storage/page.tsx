import type { Metadata } from "next";
import Index from "../../components/ServerAndStorage/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/ServerAndStorage/data";
import { serverStorageServiceJsonLd } from "@/app/components/ServerAndStorage/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/server-and-storage") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/server-and-storage", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serverStorageServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
