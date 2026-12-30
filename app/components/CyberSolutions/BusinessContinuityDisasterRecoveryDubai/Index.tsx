import { section } from "../sections/pick";
import Hero from "../sections/Hero";
import DeliverSection from "../sections/DeliverSection";
import PartnersSection from "../sections/PartnersSection";
import CompareSection from "../sections/CompareSection";
import RisksSection from "../sections/RisksSection";
import ServicesSection from "../sections/ServicesSection";
import AudienceSection from "../sections/AudienceSection";
import CardsSection from "../sections/CardsSection";
import RolesSection from "../sections/RolesSection";
import CtaSection from "../sections/CtaSection";
import RelatedSection from "../sections/RelatedSection";
import FaqBlock from "../sections/FaqBlock";
import Enquiry from "../sections/Enquiry";
import { businessContinuityDisasterRecovery as page } from "./data";

// Sections in the order of data.ts: section(page, i, type) reads entry i and checks its type
const Index = () => (
  <>
    <Hero page={page} mobileImageHeight={340} tabletFade buttonsOneLine pointsClass="xl:w-max xl:shrink-0 xl:not-last:mr-2 2xl:not-last:mr-7 3xl:not-last:mr-8" />
    <DeliverSection s={section(page, 0, "deliver")} /> {/* #wwd */}
    <CompareSection s={section(page, 1, "compare")} /> {/* #compare */}
    <RisksSection s={section(page, 2, "risks")} /> {/* #problem */}
    <ServicesSection s={section(page, 3, "services")} /> {/* #offer */}
    <PartnersSection s={section(page, 4, "partners")} /> {/* #technology */}
    <CompareSection s={section(page, 5, "compare")} /> {/* #options */}
    <AudienceSection s={section(page, 6, "audience")} /> {/* #who */}
    <CardsSection s={section(page, 7, "cards")} /> {/* #features */}
    <RolesSection s={section(page, 8, "roles")} /> {/* #why */}
    <CtaSection s={section(page, 9, "cta")} /> {/* #contact */}
    <RelatedSection s={section(page, 10, "related")} /> {/* #related */}
    <FaqBlock s={section(page, 11, "faq")} /> {/* #faq */}
    <Enquiry page={page} />
  </>
);

export default Index;
