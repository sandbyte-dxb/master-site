import Index from "@/app/components/BarcoProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { hubProData } from "@/app/components/BarcoProduct/products/hubPro";
import { clickshareHubProMetadata, clickshareHubProJsonLd } from "@/app/components/BarcoProduct/seo/clickshare-hub-pro.seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoProduct/seo/clickshare-hub-pro.seo.ts).
export const generateMetadata = clickshareHubProMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: clickshareHubProJsonLd() }} />
    <PageSchema path="/barco/room-systems/clickshare-hub-pro" />
    <Index data={hubProData} />
  </>
);

export default page;
