import Index from "@/app/components/FortinetFortiAPProducts/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetFortiApMetadata, fortinetFortiApJsonLd } from "@/app/components/FortinetFortiAPProducts/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetFortiAPProducts/seo.ts).
export const generateMetadata = fortinetFortiApMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetFortiApJsonLd() }} />
        <PageSchema path="/fortinet-fortiap-products" />
        <Index />
    </>
);

export default page;
