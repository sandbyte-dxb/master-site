import Index from "@/app/components/HuaweiSwitches/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiSwitchesMetadata, huaweiSwitchesJsonLd } from "@/app/components/HuaweiSwitches/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiSwitches/seo.ts).
export const generateMetadata = huaweiSwitchesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiSwitchesJsonLd() }} />
        <PageSchema path="/huawei-network-switches" />
        <Index />
    </>
);

export default page;
