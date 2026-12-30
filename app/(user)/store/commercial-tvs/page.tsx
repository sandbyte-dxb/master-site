import Index from "@/app/components/CommercialTvs/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { commercialTvsMetadata, commercialTvsJsonLd } from "@/app/components/CommercialTvs/seo";

// Head tags and JSON-LD live in the page's SEO file (CommercialTvs/seo.ts).
export const generateMetadata = commercialTvsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: commercialTvsJsonLd() }} />
        <PageSchema path="/store/commercial-tvs" />
        <Index />
    </>
);

export default page;
