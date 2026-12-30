import Index from "@/app/components/SynologyPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { synologyPartnerMetadata, synologyPartnerJsonLd } from "@/app/components/SynologyPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (SynologyPartnerDubai/seo.ts).
export const generateMetadata = synologyPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: synologyPartnerJsonLd() }} />
        <PageSchema path="/synology-partner-dubai" />
        <Index />
    </>
);

export default page;
