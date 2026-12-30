import Index from "@/app/components/HuaweiPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiPartnerMetadata, huaweiPartnerJsonLd } from "@/app/components/HuaweiPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiPartnerDubai/seo.ts).
export const generateMetadata = huaweiPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiPartnerJsonLd() }} />
        <PageSchema path="/huawei-partner-dubai" />
        <Index />
    </>
);

export default page;
