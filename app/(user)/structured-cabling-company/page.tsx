import Index from "../../components/StructuredCabling/Index";
import { structuredCablingJsonLd, structuredCablingMetadata } from "@/app/components/StructuredCabling/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = structuredCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredCablingJsonLd() }} />
      <Index />
    </>
  );
}
