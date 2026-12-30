import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { hubCoreData } from "@/app/components/BarcoProduct/products/hubCore";
import { clickshareHubCoreMetadata, clickshareHubCoreJsonLd } from "@/app/components/BarcoProduct/seo/clickshare-hub-core.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-hub-core.seo.ts).
export const generateMetadata = clickshareHubCoreMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareHubCoreJsonLd() }} />
    <PageSchema path="/barco/room-systems/clickshare-hub-core" />
    <Index data={hubCoreData} />
  </>
);

export default page;
