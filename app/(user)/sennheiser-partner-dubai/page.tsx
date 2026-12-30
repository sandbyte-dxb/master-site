import Index from "@/app/components/SennheiserPartnerDubai/Index";
import { sennheiserPartnerMetadata, sennheiserPartnerJsonLd } from "@/app/components/SennheiserPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (SennheiserPartnerDubai/seo.ts).
export const generateMetadata = sennheiserPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sennheiserPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
