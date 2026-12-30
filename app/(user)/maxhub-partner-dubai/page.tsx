import Index from "@/app/components/MaxhubPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { maxhubPartnerMetadata, maxhubPartnerJsonLd } from "@/app/components/MaxhubPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (MaxhubPartnerDubai/seo.ts).
export const generateMetadata = maxhubPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: maxhubPartnerJsonLd() }} />
        <PageSchema path="/maxhub-partner-dubai" />
        <Index />
    </>
);

export default page;
