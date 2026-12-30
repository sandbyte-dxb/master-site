import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { c10Data } from "@/app/components/BarcoProduct/products/c10";
import { clickshareC10Metadata, clickshareC10JsonLd } from "@/app/components/BarcoProduct/seo/clickshare-c-10.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-c-10.seo.ts).
export const generateMetadata = clickshareC10Metadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareC10JsonLd() }} />
    <PageSchema path="/barco/wireless-presentation/clickshare-c-10" />
    <Index data={c10Data} />
  </>
);

export default page;
