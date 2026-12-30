import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import StepTabsSection from "../sections/StepTabsSection";
import StepsSection from "../sections/StepsSection";
import OverviewSection from "../sections/OverviewSection";
import BlocksSection from "../sections/BlocksSection";
import ChoicesSection from "../sections/ChoicesSection";
// import StepListSection from "../sections/StepListSection";
// import QuoteSection from "../sections/QuoteSection";
import ProblemsSection from "../sections/ProblemsSection";
import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { cloudPbxDubai as page } from "./data";

// Meta and schema are in ./seo.ts, printed by app/(user)/cloud-pbx-dubai/page.tsx.
// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <Hero page={page} noFade />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #cloud-pbx-services */}
    <StepTabsSection s={section(page, 2, "stepTabs")} /> {/* #how-cloud-pbx-works */}
    <GridSection s={section(page, 3, "grid")} /> {/* #cloud-pbx-features */}
    <StepsSection s={section(page, 4, "steps")} /> {/* #cloud-pbx-process */}
    <OverviewSection s={section(page, 5, "overview")} /> {/* #cloud-pbx-benefits */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #cloud-pbx-vs-traditional-pbx */}
    <ChoicesSection s={section(page, 7, "choices")} /> {/* #cloud-pbx-brands */}
    <ProblemsSection s={section(page, 8, "problems")} /> {/* #cloud-pbx-use-cases */}
    <OverviewSection s={section(page, 9, "overview")} /> {/* #cloud-pbx-industries */}
    <Testimonials data={testimonialsData.review} header={testimonialsData.Header} /> {/* the common client reviews, not in data.ts */}
    <OverviewSection s={section(page, 10, "overview")} /> {/* #why-gs-it */}
    <LogosSection s={section(page, 11, "logos")} /> {/* Cloud PBX partners */}
    <BlocksSection s={section(page, 12, "blocks")} /> {/* #unified-communications-services: related services */}
    <FaqBlock s={section(page, 13, "faq")} /> {/* #cloud-pbx-faq */}
    {/* <StepListSection s={section(page, 14, "stepList")} /> #cloud-pbx-rollout */}
    {/* <QuoteSection s={section(page, 15, "quote")} /> #cloud-pbx-pricing */}
    <Enquiry page={page} />
  </>
);

export default Index;
