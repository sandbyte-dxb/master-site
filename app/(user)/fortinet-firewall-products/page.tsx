import Index from "@/app/components/FortinetFirewallProducts/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetFirewallProductsMetadata, fortinetFirewallProductsJsonLd } from "@/app/components/FortinetFirewallProducts/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetFirewallProducts/seo.ts).
export const generateMetadata = fortinetFirewallProductsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetFirewallProductsJsonLd() }} />
        <PageSchema path="/fortinet-firewall-products" />
        <Index />
    </>
);

export default page;
