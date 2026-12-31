import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { c5Data } from "@/app/components/BarcoProduct/products/c5";
import { clickshareC5Metadata, clickshareC5JsonLd } from "@/app/components/BarcoProduct/seo/clickshare-c-5.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-c-5.seo.ts).
export const generateMetadata = clickshareC5Metadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareC5JsonLd() }} />
    <PageSchema path="/barco/wireless-presentation/clickshare-c-5" />
    <Index data={c5Data} />
  </>
);

export default page;
