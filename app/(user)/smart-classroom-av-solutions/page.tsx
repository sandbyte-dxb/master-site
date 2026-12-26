import type { Metadata } from "next";
import Index from "../../components/SmartClassroomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { data } from "@/app/components/SmartClassroomSolutions/data";
import { smartClassroomServiceJsonLd } from "@/app/components/SmartClassroomSolutions/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/smart-classroom-av-solutions") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/smart-classroom-av-solutions",
            data.faqHeaderData.faqData,
          ),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: smartClassroomServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
