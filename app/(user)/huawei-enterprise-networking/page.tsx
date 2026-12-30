import Index from "@/app/components/HuaweiEnterpriseNetworking/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiEnterpriseNetworkingMetadata, huaweiEnterpriseNetworkingJsonLd } from "@/app/components/HuaweiEnterpriseNetworking/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiEnterpriseNetworking/seo.ts).
export const generateMetadata = huaweiEnterpriseNetworkingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiEnterpriseNetworkingJsonLd() }} />
        <PageSchema path="/huawei-enterprise-networking" />
        <Index />
    </>
);

export default page;
