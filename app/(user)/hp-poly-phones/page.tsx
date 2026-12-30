import Index from "@/app/components/HpPolyPhones/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { hpPolyPhonesMetadata, hpPolyPhonesJsonLd } from "@/app/components/HpPolyPhones/seo";

// Head tags and JSON-LD live in the page's SEO file (HpPolyPhones/seo.ts).
export const generateMetadata = hpPolyPhonesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hpPolyPhonesJsonLd() }} />
        <PageSchema path="/hp-poly-phones" />
        <Index />
    </>
);

export default page;
