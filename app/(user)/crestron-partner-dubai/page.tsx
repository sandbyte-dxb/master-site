import Index from "@/app/components/CrestronPartnerDubai/Index";
import { crestronPartnerMetadata, crestronPartnerJsonLd } from "@/app/components/CrestronPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (CrestronPartnerDubai/seo.ts).
export const generateMetadata = crestronPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crestronPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
