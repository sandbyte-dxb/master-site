import Index from "@/app/components/AcronisPartnerEdr/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisSecurityEdrMetadata, acronisSecurityEdrJsonLd } from "@/app/components/AcronisPartnerEdr/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisPartnerEdr/seo.ts).
export const generateMetadata = acronisSecurityEdrMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisSecurityEdrJsonLd() }} />
        <PageSchema path="/acronis-security-edr" />
        <Index />
    </>
);

export default page;
