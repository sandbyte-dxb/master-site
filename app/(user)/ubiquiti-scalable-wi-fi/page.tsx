import Index from "@/app/components/UbiquitiCategory/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ubiquitiWifiMetadata, ubiquitiWifiJsonLd } from "@/app/components/UbiquitiCategory/seo/ubiquiti-scalable-wi-fi.seo";

// Head tags and JSON-LD live in the page's SEO file (UbiquitiCategory/seo/ubiquiti-scalable-wi-fi.seo.ts).
export const generateMetadata = ubiquitiWifiMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ubiquitiWifiJsonLd() }} />
        <PageSchema path="/ubiquiti-scalable-wi-fi" />
        <Index />
    </>
);

export default page;
