import Index from "@/app/components/JblPartnerDubai/Index";
import { jblPartnerMetadata, jblPartnerJsonLd } from "@/app/components/JblPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (JblPartnerDubai/seo.ts).
export const generateMetadata = jblPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jblPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
