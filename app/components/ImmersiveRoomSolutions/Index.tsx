import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import EquipmentTabs from "@/app/components/common/TabCard/TabCards";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import ChallengesTable from "@/app/components/common/AvSections/ChallengesTable";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import RunOfShow from "./Sections/RunOfShow";
import AuthorisedPartners from "@/app/components/common/AvSections/AuthorisedPartners";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
 
import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";
import JourneyTabs from "./Sections/JourneyTabs";
import SupportPlanSection from "@/app/components/common/AvSections/SupportPlanSection";

import {
  bannerData,
  overviewData,
  runOfShowData,
  equipmentData,
  formatsData,
  challengesData,
  supportData,
  reviewsHeader,
  whyData,
  partnersHeader,
  partnersCategories,
  certificateData,
  deploymentData,
  faqHeaderData,
  ctaData,
  relatedServicesData,
  journeyData,
} from "./data";
import { certificationLogos as certs } from "@/app/components/common/logos";

// Certified engineers: the title and description from data.ts, the badges from common/logos.ts
const certifications = Object.values(certs); // every certification in common/logos.ts, in its order

const Index = () => (
  <>
    <BannerMain bannerData={bannerData} desktopOverlay tabletOverlay mobileImageHeight={340} mobileImagePosition="center 95%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="walkthrough" className="scroll-mt-8">
      <RunOfShow data={runOfShowData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[56ch]" />
    </div>
    <EquipmentTabs data={equipmentData} gridcount="4" variant={"defaultBorder"} subtitleClass="max-w-[42ch] lg:max-w-[40ch] 2xl:max-w-[49ch]" />
    <AuthorisedPartners headerData={partnersHeader} certificate={{ ...certificateData, data: certifications.map((c) => ({ id: c.alt, src: c.logo, alt: c.alt })) }} category={partnersCategories} variant={"default"} />
    <JourneyTabs data={journeyData} variant="default" subtitleClass=" lg:max-w-[40ch] 3xl:max-w-[53ch]"/>
     <IconCardGrid data={formatsData} gridcount={4} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChallengesTable data={challengesData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[67ch] max-w-[67ch]" />
    {/* compactMobile: on phones the Why GS IT cards fit their text (no tall empty gap between title and description) */}
    <WhyChooseUs data={whyData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[55ch]" compactMobile />
    {/* listTitleTag h3: the "What happens" label in each stage panel is an <h3> (same look) */}
    <HowWeWork data={deploymentData} variant={"subtitle"} subtitleClass="" listTitleTag="h3" />
    <SupportPlanSection data={supportData} variant="default" subtitleClass="max-w-[53ch] lg:max-w-[53ch]" />
    <Testimonials data={testimonialsAvSolutionData.review} header={reviewsHeader} />
    <RelatedServicesSection data={relatedServicesData}   variant={'defaultBorder'} subtitleClass=" lg:max-w-[40ch] 3xl:max-w-[53ch]"/>
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <FooterCtaWithForm data={ctaData} form={ctaData.form} desktopOverlay descclass="md:max-w-[52ch] 2xl:max-w-[65ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>
  </>
);

export default Index;
