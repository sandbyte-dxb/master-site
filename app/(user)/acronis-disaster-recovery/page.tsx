import Index from "@/app/components/AcronisDisasterRecovery/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisDisasterRecoveryMetadata, acronisDisasterRecoveryJsonLd } from "@/app/components/AcronisDisasterRecovery/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisDisasterRecovery/seo.ts).
export const generateMetadata = acronisDisasterRecoveryMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisDisasterRecoveryJsonLd() }} />
        <PageSchema path="/acronis-disaster-recovery" />
        <Index />
    </>
);

export default page;
