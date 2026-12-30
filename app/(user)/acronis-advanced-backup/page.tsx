import type { Metadata } from "next";
import Index from "@/app/components/AcronisAdvancedBackup/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { bannerData, faqHeaderData } from "@/app/components/AcronisAdvancedBackup/data";
import { acronisJsonLd } from "@/app/components/common/acronics/shared";
import { canonicalUrl } from "@/app/components/common/site";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/acronis-advanced-backup") },
};

// Breadcrumb (Technology Partners › Acronis › product) and FAQ structured data
const jsonLd = acronisJsonLd(faqHeaderData.faqData, { name: bannerData.crumbs!.at(-1)!.label, slug: "acronis-advanced-backup" });

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <PageSchema path="/acronis-advanced-backup" />
        <Index />
    </>
);

export default page;
