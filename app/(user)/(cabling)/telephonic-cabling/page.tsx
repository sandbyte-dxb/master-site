import type { Metadata } from "next";
import TelephoneCabling from "@/app/components/Cabling/TelephoneCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { telephoneCablingData } from "@/app/components/Cabling/TelephoneCabling/data";
import { telephoneCablingServiceJsonLd } from "@/app/components/Cabling/TelephoneCabling/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/telephonic-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/telephonic-cabling",
            telephoneCablingData.faq.faqData,
          ),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: telephoneCablingServiceJsonLd() }} />
      <TelephoneCabling />
    </>
  );
}
