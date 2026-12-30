import Index from "@/app/components/UbiquitiPartner/Index";
import { ubiquitiPartnerMetadata, ubiquitiPartnerJsonLd } from "@/app/components/UbiquitiPartner/seo";

// Head tags and JSON-LD live in the page's SEO file (UbiquitiPartner/seo.ts).
export const generateMetadata = ubiquitiPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ubiquitiPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
