import type { Metadata } from "next";
import Index from "../../components/IptvHospitality/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/IptvHospitality/data";
import { hospitalityIptvServiceJsonLd } from "@/app/components/IptvHospitality/service";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/hospitality-iptv") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/hospitality-iptv", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hospitalityIptvServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
