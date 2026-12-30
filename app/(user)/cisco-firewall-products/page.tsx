import Index from "@/app/components/CiscoFirewallProducts/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoFirewallProductsMetadata, ciscoFirewallProductsJsonLd } from "@/app/components/CiscoFirewallProducts/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoFirewallProducts/seo.ts).
export const generateMetadata = ciscoFirewallProductsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoFirewallProductsJsonLd() }} />
        <PageSchema path="/cisco-firewall-products" />
        <Index />
    </>
);

export default page;
