import type { Metadata } from "next";
import Index from "../../components/VideoWallSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/VideoWallSolutions/data";
import { videoWallServiceJsonLd } from "@/app/components/VideoWallSolutions/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/video-wall-solutions") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/video-wall-solutions", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: videoWallServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
