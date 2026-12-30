import Index from "@/app/components/YealinkPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkPartnerMetadata, yealinkPartnerJsonLd } from "@/app/components/YealinkPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkPartnerDubai/seo.ts).
export const generateMetadata = yealinkPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkPartnerJsonLd() }} />
        <PageSchema path="/yealink-partner-dubai" />
        <Index />
    </>
);

export default page;
