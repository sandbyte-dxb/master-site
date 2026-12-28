import Index from "@/app/components/TownhallSolutions/Index";
import { townhallJsonLd, townhallMetadata } from "@/app/components/TownhallSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = townhallMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: townhallJsonLd() }} />
      <Index />
    </>
  );
}
