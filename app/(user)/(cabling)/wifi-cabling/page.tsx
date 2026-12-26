import type { Metadata } from "next";
import WifiCabling from "@/app/components/Cabling/WifiCabling";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { wifiCablingData } from "@/app/components/Cabling/WifiCabling/data";
import { wifiCablingServiceJsonLd } from "@/app/components/Cabling/WifiCabling/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/wifi-cabling") },
};

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/wifi-cabling", wifiCablingData.faq.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: wifiCablingServiceJsonLd() }} />
      <WifiCabling />
    </>
  );
}
