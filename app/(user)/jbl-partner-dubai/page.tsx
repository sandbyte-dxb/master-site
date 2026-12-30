import Index from "@/app/components/JblPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { jblPartnerMetadata, jblPartnerJsonLd } from "@/app/components/JblPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (JblPartnerDubai/seo.ts).
export const generateMetadata = jblPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jblPartnerJsonLd() }} />
        <PageSchema path="/jbl-partner-dubai" />
        <Index />
    </>
);

export default page;
