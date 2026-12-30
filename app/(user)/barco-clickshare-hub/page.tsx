import Index from "@/app/components/BarcoClickShareHub/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { barcoClickShareHubMetadata, barcoClickShareHubJsonLd } from "@/app/components/BarcoClickShareHub/seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoClickShareHub/seo.ts).
export const generateMetadata = barcoClickShareHubMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: barcoClickShareHubJsonLd() }} />
        <PageSchema path="/barco-clickshare-hub" />
        <Index />
    </>
);

export default page;
