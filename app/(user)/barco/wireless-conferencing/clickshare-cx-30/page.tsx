import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { cx30Data } from "@/app/components/BarcoProduct/products/cx30";
import { clickshareCx30Metadata, clickshareCx30JsonLd } from "@/app/components/BarcoProduct/seo/clickshare-cx-30.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-cx-30.seo.ts).
export const generateMetadata = clickshareCx30Metadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareCx30JsonLd() }} />
    <PageSchema path="/barco/wireless-conferencing/clickshare-cx-30" />
    <Index data={cx30Data} />
  </>
);

export default page;
