import Index from "@/app/components/BarcoClickSharePresent/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { barcoClickSharePresentMetadata, barcoClickSharePresentJsonLd } from "@/app/components/BarcoClickSharePresent/seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoClickSharePresent/seo.ts).
export const generateMetadata = barcoClickSharePresentMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: barcoClickSharePresentJsonLd() }} />
        <PageSchema path="/barco-clickshare-wireless-presentation-system" />
        <Index />
    </>
);

export default page;
