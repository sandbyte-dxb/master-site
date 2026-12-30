import Index from "@/app/components/YeastarPartnerDubai/Index";
import { yeastarPartnerMetadata, yeastarPartnerJsonLd } from "@/app/components/YeastarPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (YeastarPartnerDubai/seo.ts).
export const generateMetadata = yeastarPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yeastarPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
