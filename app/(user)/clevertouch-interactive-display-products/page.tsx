import Index from "@/app/components/ClevertouchCategory/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { clevertouchCategoryMetadata, clevertouchCategoryJsonLd } from "@/app/components/ClevertouchCategory/seo";

// Head tags and JSON-LD live in the page's SEO file (ClevertouchCategory/seo.ts).
export const generateMetadata = clevertouchCategoryMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clevertouchCategoryJsonLd() }} />
        <PageSchema path="/clevertouch-interactive-display-products" />
        <Index />
    </>
);

export default page;
