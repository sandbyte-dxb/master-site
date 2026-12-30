import Index from "@/app/components/SwichingHandover/Index";
import { switchingAmcJsonLd, switchingAmcMetadata } from "@/app/components/SwichingHandover/seo";

// Head tags and JSON-LD live in the page's SEO file (SwichingHandover/seo.ts).
export const generateMetadata = switchingAmcMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: switchingAmcJsonLd() }} />
    <Index />
  </>
);

export default page;
