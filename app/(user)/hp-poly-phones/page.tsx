import Index from "@/app/components/HpPolyPhones/Index";
import { hpPolyPhonesMetadata, hpPolyPhonesJsonLd } from "@/app/components/HpPolyPhones/seo";

// Head tags and JSON-LD live in the page's SEO file (HpPolyPhones/seo.ts).
export const generateMetadata = hpPolyPhonesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hpPolyPhonesJsonLd() }} />
        <Index />
    </>
);

export default page;
