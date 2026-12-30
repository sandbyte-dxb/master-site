import Index from "@/app/components/OneScreenPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { onescreenPartnerMetadata, onescreenPartnerJsonLd } from "@/app/components/OneScreenPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (OneScreenPartnerDubai/seo.ts).
export const generateMetadata = onescreenPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: onescreenPartnerJsonLd() }} />
        <PageSchema path="/onescreen-partner-dubai" />
        <Index />
    </>
);

export default page;
