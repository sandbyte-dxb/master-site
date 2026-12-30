import Index from "@/app/components/GamingZoneSolutions/Index";
import { gamingZoneMetadata, gamingZoneJsonLd } from "@/app/components/GamingZoneSolutions/seo";

// Head tags and JSON-LD live in the page's SEO file (GamingZoneSolutions/seo.ts).
export const generateMetadata = gamingZoneMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: gamingZoneJsonLd() }} />
    <Index />
  </>
);

export default page;
