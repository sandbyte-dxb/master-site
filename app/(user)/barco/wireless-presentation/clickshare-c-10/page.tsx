import type { Metadata } from "next";
import Index from "../../../../components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { c10Data } from "../../../../components/BarcoProduct/products/c10";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/barco/wireless-presentation/clickshare-c-10"),
  },
  title: "Barco ClickShare C-10 Wireless Presentation System in Dubai - GS IT",
  description:
    "Barco ClickShare C-10: wireless presentation for medium to large rooms with two sources and interactivity. See specs and book a demo with GS IT.",
};

const page = async () => {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: faqPageJsonLd(
            "/barco/wireless-presentation/clickshare-c-10",
            c10Data.faqHeaderData.faqData,
          ),
        }}
      />
      <PageSchema path="/barco/wireless-presentation/clickshare-c-10" />
      <Index data={c10Data} />
    </>
  );
};

export default page;
