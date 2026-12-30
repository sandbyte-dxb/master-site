import type { Metadata } from "next";
import Index from "@/app/components/ShurePartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { seo, pageData } from "@/app/components/ShurePartnerDubai/data";
import { brandPartnerMetadata, brandPartnerJsonLd } from "@/app/components/common/BrandPartner/seo";

export const metadata: Metadata = brandPartnerMetadata(seo);

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: brandPartnerJsonLd(seo, pageData.faqHeaderData.faqData) }} />
    <PageSchema path="/shure-partner-dubai" />
    <Index />
  </>
);

export default page;
