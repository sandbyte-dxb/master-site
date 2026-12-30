import Index from "@/app/components/HuaweiStorageSolutions/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiStorageMetadata, huaweiStorageJsonLd } from "@/app/components/HuaweiStorageSolutions/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiStorageSolutions/seo.ts).
export const generateMetadata = huaweiStorageMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiStorageJsonLd() }} />
        <PageSchema path="/huawei-data-storage-solutions" />
        <Index />
    </>
);

export default page;
