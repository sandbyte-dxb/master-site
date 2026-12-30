import Index from "@/app/components/FortinetFortiSwitchProducts/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetFortiSwitchMetadata, fortinetFortiSwitchJsonLd } from "@/app/components/FortinetFortiSwitchProducts/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetFortiSwitchProducts/seo.ts).
export const generateMetadata = fortinetFortiSwitchMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetFortiSwitchJsonLd() }} />
        <PageSchema path="/fortinet-fortiswitch-products" />
        <Index />
    </>
);

export default page;
