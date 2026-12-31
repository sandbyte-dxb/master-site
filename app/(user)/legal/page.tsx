import LegalHub from "@/app/components/Legal/LegalHub";
import { legalHubJsonLd, legalHubMetadata } from "@/app/components/Legal/seo/legal.seo";

export const generateMetadata = legalHubMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: legalHubJsonLd() }} />
    <LegalHub />
  </>
);

export default page;
