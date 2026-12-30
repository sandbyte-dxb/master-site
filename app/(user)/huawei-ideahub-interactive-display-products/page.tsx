import Index from "@/app/components/HuaweiIdeaHub/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiIdeaHubMetadata, huaweiIdeaHubJsonLd } from "@/app/components/HuaweiIdeaHub/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiIdeaHub/seo.ts).
export const generateMetadata = huaweiIdeaHubMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiIdeaHubJsonLd() }} />
        <PageSchema path="/huawei-ideahub-interactive-display-products" />
        <Index />
    </>
);

export default page;
