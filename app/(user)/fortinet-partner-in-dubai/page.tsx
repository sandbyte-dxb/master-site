import Index from "@/app/components/FortinetPartnerDubai/Index";
import { fortinetPartnerMetadata, fortinetPartnerJsonLd } from "@/app/components/FortinetPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetPartnerDubai/seo.ts).
export const generateMetadata = fortinetPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
