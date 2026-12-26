import type { Metadata } from "next";
import OfficeCabling from "@/app/components/Cabling/OfficeCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { officeCablingData } from "@/app/components/Cabling/OfficeCabling/data";
import { officeCablingServiceJsonLd } from "@/app/components/Cabling/OfficeCabling/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/office-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/office-cabling",
            officeCablingData.faq.faqData,
          ),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: officeCablingServiceJsonLd() }} />
      <OfficeCabling />
    </>
  );
}
