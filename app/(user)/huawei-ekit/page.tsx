import Index from "@/app/components/HuaweiEkit/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiEkitMetadata, huaweiEkitJsonLd } from "@/app/components/HuaweiEkit/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiEkit/seo.ts).
export const generateMetadata = huaweiEkitMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiEkitJsonLd() }} />
        <PageSchema path="/huawei-ekit" />
        <Index />
    </>
);

export default page;
