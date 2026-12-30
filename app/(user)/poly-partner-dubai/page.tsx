import Index from "@/app/components/PolyPartnerDubai/Index";
import { polyPartnerMetadata, polyPartnerJsonLd } from "@/app/components/PolyPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (PolyPartnerDubai/seo.ts).
export const generateMetadata = polyPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: polyPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
