import Index from "@/app/components/AvControlRoomAutomation/Index";
import { avControlRoomJsonLd, avControlRoomMetadata } from "@/app/components/AvControlRoomAutomation/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/AvControlRoomAutomation/seo.ts).
export const generateMetadata = avControlRoomMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: avControlRoomJsonLd() }} />
      <Index />
    </>
  );
}
