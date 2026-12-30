import Index from "@/app/components/SophosPartnerDubai/Index";
import { sophosPartnerMetadata, sophosPartnerJsonLd } from "@/app/components/SophosPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (SophosPartnerDubai/seo.ts).
export const generateMetadata = sophosPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sophosPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
