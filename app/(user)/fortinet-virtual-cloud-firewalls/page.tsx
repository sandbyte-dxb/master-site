import Index from "@/app/components/FortinetVirtualCloudFirewalls/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetVirtualCloudFirewallsMetadata, fortinetVirtualCloudFirewallsJsonLd } from "@/app/components/FortinetVirtualCloudFirewalls/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetVirtualCloudFirewalls/seo.ts).
export const generateMetadata = fortinetVirtualCloudFirewallsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetVirtualCloudFirewallsJsonLd() }} />
        <PageSchema path="/fortinet-virtual-cloud-firewalls" />
        <Index />
    </>
);

export default page;
