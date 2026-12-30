import type { Metadata } from "next";
import Index from "@/app/components/AcronisPartnerEdr/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { bannerData, faqHeaderData } from "@/app/components/AcronisPartnerEdr/data";
import { acronisJsonLd } from "@/app/components/common/acronics/shared";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/acronis-security-edr") },
};

// Breadcrumb (Technology Partners › Acronis › product) and FAQ structured data
const jsonLd = acronisJsonLd(faqHeaderData.faqData, { name: bannerData.crumbs!.at(-1)!.label, slug: "acronis-security-edr" });

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <PageSchema path="/acronis-security-edr" />
        <Index />
    </>
);

export default page;
