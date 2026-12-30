import Index from "@/app/components/ShurePartnerDubai/Index";
import { shurePartnerMetadata, shurePartnerJsonLd } from "@/app/components/ShurePartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (ShurePartnerDubai/seo.ts).
export const generateMetadata = shurePartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: shurePartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
