import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import LogosSection from "../sections/LogosSection";
import WhatSection from "../sections/WhatSection";
import SideCardsSection from "../sections/SideCardsSection";
import StepsSection from "../sections/StepsSection";
import OutcomesSection from "../sections/OutcomesSection";
import TypeTabsSection from "../sections/TypeTabsSection";
import PartnersSection from "../sections/PartnersSection";
import OverviewSection from "../sections/OverviewSection";
import ReviewsSection from "../sections/ReviewsSection";
import FaqBlock from "../sections/FaqBlock";
import { testimonialsAvSolutionData } from "@/app/components/common/data";
import Enquiry from "../sections/Enquiry";
import { interactiveDisplayForEducation as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type.
// The head tags and JSON-LD are in ./seo.ts, printed by the route's page.tsx.
const Index = () => (
  <>
    <Hero page={page}  sideFadeVariant="light" />
    <LogosSection s={section(page, 0, "logos")} />
    <WhatSection s={section(page, 1, "what")} /> {/* #overview */}
    <SideCardsSection s={section(page, 2, "sideCards")} /> {/* #use-cases */}
    <StepsSection s={section(page, 3, "steps")} /> {/* #how-it-works */}
    <OutcomesSection s={section(page, 4, "outcomes")} /> {/* #capabilities */}
    <TypeTabsSection s={section(page, 5, "typeTabs")} /> {/* #sizes */}
    <PartnersSection s={section(page, 6, "partners")} /> {/* #partners */}
    <OverviewSection s={section(page, 7, "overview")} /> {/* #why-gs-it */}
    <ReviewsSection s={section(page, 8, "reviews")} reviews={testimonialsAvSolutionData.review} /> {/* #client-reviews */}
    <FaqBlock s={section(page, 9, "faq")} /> {/* #faqs */}
    <Enquiry page={page} />
  </>
);

export default Index;
