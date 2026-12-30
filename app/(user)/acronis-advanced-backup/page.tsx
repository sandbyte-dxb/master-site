import Index from "@/app/components/AcronisAdvancedBackup/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisAdvancedBackupMetadata, acronisAdvancedBackupJsonLd } from "@/app/components/AcronisAdvancedBackup/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisAdvancedBackup/seo.ts).
export const generateMetadata = acronisAdvancedBackupMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisAdvancedBackupJsonLd() }} />
        <PageSchema path="/acronis-advanced-backup" />
        <Index />
    </>
);

export default page;
