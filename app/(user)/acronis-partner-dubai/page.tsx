import Index from "@/app/components/AcronisPartnerDubai/Index";
import { acronisPartnerMetadata, acronisPartnerJsonLd } from "@/app/components/AcronisPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisPartnerDubai/seo.ts).
export const generateMetadata = acronisPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
