import { section } from "../sections/pick";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import LogosSection from "../sections/LogosSection";
import GridSection from "../sections/GridSection";
import StepTabsSection from "../sections/StepTabsSection";
import OverviewSection from "../sections/OverviewSection";
import BlocksSection from "../sections/BlocksSection";
import ChoicesSection from "../sections/ChoicesSection";
import StepsSection from "../sections/StepsSection";
import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { callCenterBanner, callCenterSolutions as page } from "./data";

// Meta and schema are in ./seo.ts, printed by app/(user)/call-center-solutions/page.tsx.

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <BannerMain bannerData={callCenterBanner} descstyle="max-w-[62ch]" desktopOverlay tabletOverlay contentClass="md:max-lg:w-[65%]" classpointdes="xl:w-min xl:min-w-[7.5rem] xl:[&>p:first-child]:whitespace-nowrap" />
    <LogosSection s={section(page, 0, "logos")} />
    <GridSection s={section(page, 1, "grid")} /> {/* #call-center-services */}
    <StepTabsSection s={section(page, 2, "stepTabs")} /> {/* #how-call-center-works */}
    <GridSection s={section(page, 3, "grid")} /> {/* #call-center-features */}
    <OverviewSection s={section(page, 4, "overview")} /> {/* #call-center-ai-features */}
    <StepsSection s={section(page, 5, "steps")} /> {/* #call-center-rollout */}
    <BlocksSection s={section(page, 6, "blocks")} /> {/* #call-center-benefits */}
    <BlocksSection s={section(page, 7, "blocks")} /> {/* #call-center-vs-pbx */}
    <ChoicesSection s={section(page, 8, "choices")} /> {/* #call-center-brands */}
    <OverviewSection s={section(page, 9, "overview")} /> {/* #call-center-industries */}
    <Testimonials data={testimonialsData.review} header={testimonialsData.Header} /> {/* the common client reviews, not in data.ts */}
    <OverviewSection s={section(page, 10, "overview")} /> {/* #why-gs-it */}
    <LogosSection s={section(page, 11, "logos")} /> {/* Call center partners */}
    <BlocksSection s={section(page, 12, "blocks")} /> {/* #unified-communications-services: related services */}
    <FaqBlock s={section(page, 13, "faq")} /> {/* #call-center-faq */}
    <Enquiry page={page} />
  </>
);

export default Index;
