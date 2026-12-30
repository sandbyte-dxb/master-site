import Index from "@/app/components/QnapPartnerDubai/Index";
import { qnapPartnerMetadata, qnapPartnerJsonLd } from "@/app/components/QnapPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (QnapPartnerDubai/seo.ts).
export const generateMetadata = qnapPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: qnapPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
