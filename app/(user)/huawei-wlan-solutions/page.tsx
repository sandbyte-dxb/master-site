import Index from "@/app/components/HuaweiWlan/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiWlanMetadata, huaweiWlanJsonLd } from "@/app/components/HuaweiWlan/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiWlan/seo.ts).
export const generateMetadata = huaweiWlanMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiWlanJsonLd() }} />
        <PageSchema path="/huawei-wlan-solutions" />
        <Index />
    </>
);

export default page;
