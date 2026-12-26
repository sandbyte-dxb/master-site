import type { Metadata } from "next";
import Index from "../../components/IpPhone/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/IpPhone/data";
import { ipTelephoneServiceJsonLd } from "@/app/components/IpPhone/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/ip-telephone-solutions-dubai") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/ip-telephone-solutions-dubai",
            faqHeaderData.faqData,
          ),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ipTelephoneServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
