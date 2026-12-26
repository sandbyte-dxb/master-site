import Index from "@/app/components/IpPhone/Index";
import { ipTelephoneJsonLd, ipTelephoneMetadata } from "@/app/components/IpPhone/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = ipTelephoneMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ipTelephoneJsonLd() }} />
      <Index />
    </>
  );
}
