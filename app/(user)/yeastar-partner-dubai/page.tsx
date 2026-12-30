import Index from "@/app/components/YeastarPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yeastarPartnerMetadata, yeastarPartnerJsonLd } from "@/app/components/YeastarPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (YeastarPartnerDubai/seo.ts).
export const generateMetadata = yeastarPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yeastarPartnerJsonLd() }} />
        <PageSchema path="/yeastar-partner-dubai" />
        <Index />
    </>
);

export default page;
