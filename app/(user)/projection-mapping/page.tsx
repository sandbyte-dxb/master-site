import type { Metadata } from "next";
import Index from "../../components/ProjectionMapping/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/ProjectionMapping/data";
import { projectionMappingServiceJsonLd } from "@/app/components/ProjectionMapping/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/projection-mapping") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/projection-mapping", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: projectionMappingServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
