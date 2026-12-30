import Index from "@/app/components/SennheiserPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { sennheiserPartnerMetadata, sennheiserPartnerJsonLd } from "@/app/components/SennheiserPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (SennheiserPartnerDubai/seo.ts).
export const generateMetadata = sennheiserPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sennheiserPartnerJsonLd() }} />
        <PageSchema path="/sennheiser-partner-dubai" />
        <Index />
    </>
);

export default page;
