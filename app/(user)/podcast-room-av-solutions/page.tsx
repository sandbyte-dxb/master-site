import type { Metadata } from "next";
import Index from "../../components/PodcastRoomSolutions/Index";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { faqHeaderData } from "@/app/components/PodcastRoomSolutions/data";
import { podcastRoomServiceJsonLd } from "@/app/components/PodcastRoomSolutions/seo";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/podcast-room-av-solutions") },
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/podcast-room-av-solutions",
            faqHeaderData.faqData,
          ),
        }}
      />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: podcastRoomServiceJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
