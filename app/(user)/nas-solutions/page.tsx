import Index from "@/app/components/NasStorage/Index";
import { nasStorageJsonLd, nasStorageMetadata } from "@/app/components/NasStorage/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = nasStorageMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: nasStorageJsonLd() }} />
      <Index />
    </>
  );
}
