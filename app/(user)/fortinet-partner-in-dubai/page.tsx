import Index from "@/app/components/FortinetPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetPartnerMetadata, fortinetPartnerJsonLd } from "@/app/components/FortinetPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetPartnerDubai/seo.ts).
export const generateMetadata = fortinetPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetPartnerJsonLd() }} />
        <PageSchema path="/fortinet-partner-in-dubai" />
        <Index />
    </>
);

export default page;
