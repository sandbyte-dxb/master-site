import Index from "@/app/components/FortinetManagementAnalytics/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetManagementAnalyticsMetadata, fortinetManagementAnalyticsJsonLd } from "@/app/components/FortinetManagementAnalytics/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetManagementAnalytics/seo.ts).
export const generateMetadata = fortinetManagementAnalyticsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetManagementAnalyticsJsonLd() }} />
        <PageSchema path="/fortinet-management-analytics" />
        <Index />
    </>
);

export default page;
