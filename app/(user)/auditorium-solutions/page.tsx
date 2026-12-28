import Index from "@/app/components/AuditoriumAvSolutions/Index";
import { auditoriumJsonLd, auditoriumMetadata } from "@/app/components/AuditoriumAvSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = auditoriumMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: auditoriumJsonLd() }} />
      <Index />
    </>
  );
}
