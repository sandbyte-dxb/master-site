import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import Overview, { type ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import EquipmentTabs, { type FeatureItem as TabsData } from "@/app/components/common/TabCard/TabCards";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import ChallengesTable, { type ChallengesTableData } from "@/app/components/common/AvSections/ChallengesTable";
import WhyChooseUs, { type WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import SizingGuide, { type SizingGuideData } from "@/app/components/common/AvSections/SizingGuide";
import AuthorisedPartners, { type CategoryLogos } from "@/app/components/common/AvSections/AuthorisedPartners";
import { type DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";

import RelatedServicesSection, { type RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";


import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data";
import {
  logoList,
  videoRoomLogos,
  audioDspLogos,
  displayLogos,
  controlSwitchingLogos,
  certificationLogos as certs,
} from "@/app/components/common/logos";

const data = fillPortfolio(rawData);

// Our Partners: card titles from data.ts, each card's logos a group from common/logos.ts.
// This page only (SEO handoff): Barco moves from Cameras & Streaming to Displays & Projection,
// and Clevertouch and OneScreen are left out. The shared groups in common/logos.ts stay as they are.
const partnerGroups = {
  "audio-dsp": Object.values(audioDspLogos),
  "displays-led": [
    ...Object.values(displayLogos).filter((l) => l !== displayLogos.clevertouch && l !== displayLogos.oneScreen),
    videoRoomLogos.barco,
  ],
  control: Object.values(controlSwitchingLogos),
  "cameras-streaming": Object.values(videoRoomLogos).filter((l) => l !== videoRoomLogos.barco),
};
const partnersCategories: CategoryLogos[] = data.partnersCategories.map((cat) => ({
  ...cat,
  logos: logoList(partnerGroups[cat.id as keyof typeof partnerGroups]),
}));
const certTitle = "Certifications Held by Our Engineers";
const certifications = Object.values(certs); // every certification in common/logos.ts, in its order

const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} sideFadeVariant="medium" mobileImageHeight={340} mobileImagePosition="center 80%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData as ITArchitectureData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="sizing" className="scroll-mt-8">
      <SizingGuide data={data.sizingData as SizingGuideData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[56ch]" />
    </div>
    <EquipmentTabs data={data.equipmentData as TabsData} gridcount="4" variant={"defaultBorder"} subtitleClass=" lg:max-w-[40ch] 2xl:max-w-[49ch]" />
    <AuthorisedPartners headerData={data.partnersHeader} category={partnersCategories} certTitle={certTitle} certifications={certifications} variant={"default"} />

     <IconCardGrid data={data.formatsData as IconGridData} gridcount={4} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChallengesTable data={data.challengesData as ChallengesTableData} variant={"default"} subtitleClass="lg:max-w-[40ch] 2xl:max-w-[52ch]" />
    <WhyChooseUs data={data.whyData as WhyDataType} variant={"default"} subtitleClass=" lg:max-w-[40ch] 2xl:max-w-[55ch]" />

    <HowWeWork data={data.deploymentData as DeploymentDataType} variant={"subtitle"} subtitleClass="" listTitleTag="h3" />
    <Testimonials data={testimonialsAvSolutionData.review} header={data.reviewsHeader} />
    <RelatedServicesSection data={data.relatedServicesData as RelatedServicesData}   variant={'defaultBorder'} subtitleClass=" lg:max-w-[40ch] 3xl:max-w-[53ch]"/>
  <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData as CtaData} mobileImageRatio="2242/1422" descclass="max-w-[65ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>


</>
);

export default Index;
