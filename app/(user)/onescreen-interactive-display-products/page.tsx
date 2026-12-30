import Index from "@/app/components/OneScreenCategory/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { oneScreenCategoryMetadata, oneScreenCategoryJsonLd } from "@/app/components/OneScreenCategory/seo";

// Head tags and JSON-LD live in the page's SEO file (OneScreenCategory/seo.ts).
export const generateMetadata = oneScreenCategoryMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: oneScreenCategoryJsonLd() }} />
        <PageSchema path="/onescreen-interactive-display-products" />
        <Index />
    </>
);

export default page;
