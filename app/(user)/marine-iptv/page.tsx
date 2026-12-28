import type { Metadata } from "next";
import Index from "../../components/IptvForCruiseship/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/IptvForCruiseship/data";
import { marineIptvServiceJsonLd } from "@/app/components/IptvForCruiseship/service";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/marine-iptv") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd("/marine-iptv", faqHeaderData.faqData),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: marineIptvServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
