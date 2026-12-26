import type { Metadata } from "next";
import Index from "../../components/NasStorage/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/NasStorage/data";
import { nasServiceJsonLd } from "@/app/components/NasStorage/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/nas-solutions") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/nas-solutions", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: nasServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
