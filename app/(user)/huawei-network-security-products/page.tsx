import Index from "@/app/components/HuaweiSecurity/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { huaweiSecurityMetadata, huaweiSecurityJsonLd } from "@/app/components/HuaweiSecurity/seo";

// Head tags and JSON-LD live in the page's SEO file (HuaweiSecurity/seo.ts).
export const generateMetadata = huaweiSecurityMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: huaweiSecurityJsonLd() }} />
        <PageSchema path="/huawei-network-security-products" />
        <Index />
    </>
);

export default page;
