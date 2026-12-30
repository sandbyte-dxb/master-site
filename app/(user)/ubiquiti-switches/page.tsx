import Index from "@/app/components/UbiquitiCategory/Switches";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ubiquitiSwitchesMetadata, ubiquitiSwitchesJsonLd } from "@/app/components/UbiquitiCategory/seo/ubiquiti-switches.seo";

// Head tags and JSON-LD live in the page's SEO file (UbiquitiCategory/seo/ubiquiti-switches.seo.ts).
export const generateMetadata = ubiquitiSwitchesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ubiquitiSwitchesJsonLd() }} />
        <PageSchema path="/ubiquiti-switches" />
        <Index />
    </>
);

export default page;
