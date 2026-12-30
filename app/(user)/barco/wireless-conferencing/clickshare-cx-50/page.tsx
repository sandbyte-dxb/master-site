import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { cx50Data } from "@/app/components/BarcoProduct/products/cx50";
import { clickshareCx50Metadata, clickshareCx50JsonLd } from "@/app/components/BarcoProduct/seo/clickshare-cx-50.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-cx-50.seo.ts).
export const generateMetadata = clickshareCx50Metadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareCx50JsonLd() }} />
    <PageSchema path="/barco/wireless-conferencing/clickshare-cx-50" />
    <Index data={cx50Data} />
  </>
);

export default page;
