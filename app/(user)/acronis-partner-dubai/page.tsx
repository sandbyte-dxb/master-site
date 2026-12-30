import Index from "@/app/components/AcronisPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisPartnerMetadata, acronisPartnerJsonLd } from "@/app/components/AcronisPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisPartnerDubai/seo.ts).
export const generateMetadata = acronisPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisPartnerJsonLd() }} />
        <PageSchema path="/acronis-partner-dubai" />
        <Index />
    </>
);

export default page;
