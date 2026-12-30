import Index from "@/app/components/MaxhubPartnerDubai/Index";
import { maxhubPartnerMetadata, maxhubPartnerJsonLd } from "@/app/components/MaxhubPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (MaxhubPartnerDubai/seo.ts).
export const generateMetadata = maxhubPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: maxhubPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
