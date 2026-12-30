import Index from "@/app/components/AcronisAdvancedEmailSecurity/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisAdvancedEmailSecurityMetadata, acronisAdvancedEmailSecurityJsonLd } from "@/app/components/AcronisAdvancedEmailSecurity/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisAdvancedEmailSecurity/seo.ts).
export const generateMetadata = acronisAdvancedEmailSecurityMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisAdvancedEmailSecurityJsonLd() }} />
        <PageSchema path="/acronis-advanced-email-security" />
        <Index />
    </>
);

export default page;
