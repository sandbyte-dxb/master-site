import TechnologyPartners from "@/app/components/TechnologyPartners/Index";
import { technologyPartnersJsonLd, technologyPartnersMetadata } from "@/app/components/TechnologyPartners/seo";

export const generateMetadata = technologyPartnersMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: technologyPartnersJsonLd() }} />
    <TechnologyPartners />
  </>
);

export default page;
