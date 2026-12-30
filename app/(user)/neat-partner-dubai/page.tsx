import Index from "@/app/components/NeatPartnerDubai/Index";
import { neatPartnerMetadata, neatPartnerJsonLd } from "@/app/components/NeatPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (NeatPartnerDubai/seo.ts).
export const generateMetadata = neatPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: neatPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
