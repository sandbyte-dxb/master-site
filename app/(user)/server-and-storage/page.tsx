import Index from "@/app/components/ServerAndStorage/Index";
import { serverStorageJsonLd, serverStorageMetadata } from "@/app/components/ServerAndStorage/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = serverStorageMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serverStorageJsonLd() }} />
      <Index />
    </>
  );
}
