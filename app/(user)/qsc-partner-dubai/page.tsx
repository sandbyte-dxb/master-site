import Index from "@/app/components/QscPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { qscPartnerMetadata, qscPartnerJsonLd } from "@/app/components/QscPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (QscPartnerDubai/seo.ts).
export const generateMetadata = qscPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: qscPartnerJsonLd() }} />
        <PageSchema path="/qsc-partner-dubai" />
        <Index />
    </>
);

export default page;
