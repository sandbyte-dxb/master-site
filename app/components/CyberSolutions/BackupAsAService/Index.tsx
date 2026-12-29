import { solutionJsonLd } from "../seo";
import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import RisksSection from "../sections/RisksSection";
import ChoicesSection from "../sections/ChoicesSection";
import CompareSection from "../sections/CompareSection";
import CardsSection from "../sections/CardsSection";
import PlatformSection from "../sections/PlatformSection";
import StepsSection from "../sections/StepsSection";
import PartnersSection from "../sections/PartnersSection";
import RolesSection from "../sections/RolesSection";
import CtaSection from "../sections/CtaSection";
import RelatedSection from "../sections/RelatedSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import type { CyberSolutionPage } from "../types";

// The page joined from ./data.ts (content) and ./seo.ts (meta and schema) by app/(user)/backup-as-a-service/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = ({ page }: { page: CyberSolutionPage }) => {
  // Width of every section description on this page (data.ts subheadClass)
  const W = page.subheadClass;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(page) }} />
      <Hero page={page} mobileImageHeight={340} />
      <DeliverSection s={section(page, 0, "deliver")} w={W} /> {/* #wwd */}
      <RisksSection s={section(page, 1, "risks")} w={W} /> {/* #problem */}
      <ChoicesSection s={section(page, 2, "choices")} w={W} /> {/* #offer */}
      <ChoicesSection s={section(page, 3, "choices")} w={W} /> {/* #types */}
      <CompareSection s={section(page, 4, "compare")} w={W} /> {/* #compare */}
      <CardsSection s={section(page, 5, "cards")} w={W} /> {/* #features */}
      <PlatformSection s={section(page, 6, "platform")} w={W} /> {/* #recovery */}
      <StepsSection s={section(page, 7, "steps")} w={W} /> {/* #onboarding */}
      <PartnersSection s={section(page, 8, "partners")} w={W} /> {/* #partners */}
      <RolesSection s={section(page, 9, "roles")} w={W} /> {/* #why */}
      <CtaSection s={section(page, 10, "cta")} /> {/* #contact */}
      <RelatedSection s={section(page, 11, "related")} w={W} /> {/* #related */}
      <FaqBlock s={section(page, 12, "faq")} w={page.subheadClass} /> {/* #faq */}
      <Enquiry page={page} />
    </>
  );
};

export default Index;
