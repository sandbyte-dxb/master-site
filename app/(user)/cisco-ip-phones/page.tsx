import Index from "@/app/components/CiscoIpPhones/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoIpPhonesMetadata, ciscoIpPhonesJsonLd } from "@/app/components/CiscoIpPhones/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoIpPhones/seo.ts).
export const generateMetadata = ciscoIpPhonesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoIpPhonesJsonLd() }} />
        <PageSchema path="/cisco-ip-phones" />
        <Index />
    </>
);

export default page;
