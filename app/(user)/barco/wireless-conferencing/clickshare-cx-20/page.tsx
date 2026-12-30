import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { cx20Data } from "@/app/components/BarcoProduct/products/cx20";
import { clickshareCx20Metadata, clickshareCx20JsonLd } from "@/app/components/BarcoProduct/seo/clickshare-cx-20.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-cx-20.seo.ts).
export const generateMetadata = clickshareCx20Metadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareCx20JsonLd() }} />
    <PageSchema path="/barco/wireless-conferencing/clickshare-cx-20" />
    <Index data={cx20Data} />
  </>
);

export default page;
