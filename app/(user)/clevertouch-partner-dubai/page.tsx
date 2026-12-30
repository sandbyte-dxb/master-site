import Index from "@/app/components/ClevertouchPartnerDubai/Index";
import { clevertouchPartnerMetadata, clevertouchPartnerJsonLd } from "@/app/components/ClevertouchPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (ClevertouchPartnerDubai/seo.ts).
export const generateMetadata = clevertouchPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clevertouchPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
