import Index from "../../components/BiampPartnerDubai/Index";
import { biampPartnerMetadata, biampPartnerJsonLd } from "@/app/components/BiampPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (BiampPartnerDubai/seo.ts).
export const generateMetadata = biampPartnerMetadata;

const page = async () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: biampPartnerJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
