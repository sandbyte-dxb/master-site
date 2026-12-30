import Index from "@/app/components/YealinkAccessories/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkAccessoriesMetadata, yealinkAccessoriesJsonLd } from "@/app/components/YealinkAccessories/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkAccessories/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkAccessoriesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkAccessoriesJsonLd() }} />
    <PageSchema path="/yealink-accessories" />
    <Index />
  </>
=======
export const metadata = yealinkAccessoriesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkAccessoriesJsonLd() }} />
        <PageSchema path="/yealink-accessories" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
