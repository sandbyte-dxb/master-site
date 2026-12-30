import Index from "@/app/components/HuaweiRouters/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiRoutersMetadata, huaweiRoutersJsonLd } from "@/app/components/HuaweiRouters/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiRouters/seo.ts).
export const generateMetadata = huaweiRoutersMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiRoutersJsonLd() }} />
        <PageSchema path="/huawei-network-routers" />
        <Index />
    </>
);

export default page;
