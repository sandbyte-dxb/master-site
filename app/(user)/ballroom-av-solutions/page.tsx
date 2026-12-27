import Index from "@/app/components/BallroomAvSolutions/Index";
import { ballroomJsonLd, ballroomMetadata } from "@/app/components/BallroomAvSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = ballroomMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ballroomJsonLd() }} />
      <Index />
    </>
  );
}
