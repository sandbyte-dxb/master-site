import Index from "@/app/components/CiscoPartnerDubai/Index";
import { ciscoPartnerMetadata, ciscoPartnerJsonLd } from "@/app/components/CiscoPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoPartnerDubai/seo.ts).
export const generateMetadata = ciscoPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
