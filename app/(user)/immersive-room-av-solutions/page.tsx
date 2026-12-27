import Index from "@/app/components/ImmersiveRoomSolutions/Index";
import { immersiveRoomJsonLd, immersiveRoomMetadata } from "@/app/components/ImmersiveRoomSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = immersiveRoomMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: immersiveRoomJsonLd() }} />
      <Index />
    </>
  );
}
