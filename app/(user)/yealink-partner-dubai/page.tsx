import Index from "@/app/components/YealinkPartnerDubai/Index";
import { yealinkPartnerMetadata, yealinkPartnerJsonLd } from "@/app/components/YealinkPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkPartnerDubai/seo.ts).
export const generateMetadata = yealinkPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
