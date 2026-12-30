import Index from "@/app/components/CrestronPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { crestronPartnerMetadata, crestronPartnerJsonLd } from "@/app/components/CrestronPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (CrestronPartnerDubai/seo.ts).
export const generateMetadata = crestronPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crestronPartnerJsonLd() }} />
        <PageSchema path="/crestron-partner-dubai" />
        <Index />
    </>
);

export default page;
