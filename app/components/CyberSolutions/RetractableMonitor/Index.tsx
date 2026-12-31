import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import ChoicesSection from "../sections/ChoicesSection";
import GridSection from "../sections/GridSection";
import OverviewSection from "../sections/OverviewSection";
import StepTabsSection from "../sections/StepTabsSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import PlanningFactors from "./PlanningFactors";
import { retractableMonitor as page, planningFactors, relatedServicesData } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type.
// Head tags and JSON-LD are in ./seo.ts, printed by the route's page.tsx.
const Index = () => (
  <>
    <Hero page={page} />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <ChoicesSection s={section(page, 0, "choices")} /> {/* #monitor-types */}
    <GridSection s={section(page, 1, "grid")} /> {/* #applications */}
    <OverviewSection s={section(page, 2, "overview")} /> {/* #services */}
    <StepTabsSection s={section(page, 3, "stepTabs")} /> {/* #process */}
    <GridSection s={section(page, 4, "grid")} /> {/* #features */}
    <PlanningFactors data={planningFactors} /> {/* #planning */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #why-gs-it */}
    <Testimonials data={testimonialsAvSolutionData.review} header={testimonialsAvSolutionData.Header} /> {/* the common client reviews, not in data.ts */}
    <RelatedServicesSection data={relatedServicesData} subtitleClass="max-w-[52ch]" />
    <FaqBlock s={section(page, 6, "faq")} /> {/* #faq */}
    <Enquiry page={page} /> {/* #rm-quote */}
  </>
);

export default Index;
