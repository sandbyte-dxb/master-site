import Index from "@/app/components/ExperienceCentreAv/Index";
import { experienceCentreJsonLd, experienceCentreMetadata } from "@/app/components/ExperienceCentreAv/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = experienceCentreMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: experienceCentreJsonLd() }} />
      <Index />
    </>
  );
}
