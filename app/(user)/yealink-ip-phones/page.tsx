import Index from "@/app/components/YealinkIpPhones/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkIpPhonesMetadata, yealinkIpPhonesJsonLd } from "@/app/components/YealinkIpPhones/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkIpPhones/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkIpPhonesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkIpPhonesJsonLd() }} />
    <PageSchema path="/yealink-ip-phones" />
    <Index />
  </>
=======
export const metadata = yealinkIpPhonesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkIpPhonesJsonLd() }} />
        <PageSchema path="/yealink-ip-phones" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
