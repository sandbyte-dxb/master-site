import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import FooterCta from "../common/Banner/FooterCta";
import SpecificationGuide from '@/app/components/common/ComparisonOne';
import FaqSection from '@/app/components/common/Faq/FaqSection';
import WhatWeFix from '@/app/components/common/IconCardGrid';
import TechPartners from "@/app/components/common/PartnersSlider";
import OurSolutions from "@/app/components/common/TabCard/GridCard";
import Impactwedeliver from "../common/Boxgrid/GridwithImageCard";
import Overview from "../common/Boxgrid/GridwithImageCard";
import IndustriesWeServe from '@/app/components/common/IndustriesWeServe';
import Wherewestart from './section/Wherewestart';
import WhyChooseUs from "../common/WhyChooseUsSection";

import CoreFeatures from '@/app/components/common/Boxgrid/BoxCard';
import HowWeDeploy from '@/app/components/common/Numbox/NumberBox';
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";

import { bannerData, recomData, wstartData,overviewData, postdevelopmentData, BridgingData, longtermValueData, whyChooseUsData, usecaseData, serverChoicesData, faqHeaderData, industriesData, servicesData, partnersHeaderData, partnerslogoData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} imageQuality={90} mobileImageHeight={340} mobileImagePosition="right top" classpointdes="lg:w-[185px] 3xl:w-[214.75px]" descstyle="max-w-[55ch]" padding={'pt-[332px] pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[146.5px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} cardType="two" variant={'defaultBorder'} subtitleClass="lg:max-w-[32ch] xl:max-w-[55ch]" />
      {/* "Explore our solutions" in the banner scrolls here */}
      <div id="our-solutions" className="scroll-mt-8">
        <OurSolutions data={usecaseData} gridcount="4" subtitleClass='lg:max-w-[35ch] xl:max-w-[62ch]' variant={'defaultBorder'} />
      </div>
      <Wherewestart approachData={wstartData} iconbg={'bg-[#ffffff]'} classdesc="max-w-[68ch]" variant={'defaultBorder'} subtitleClass="lg:max-w-[32ch] xl:max-w-[60ch]" gridcount={4} gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-3   2xl:!gap-x-7.5   " />
      
      <WhatWeFix data={servicesData} gridcount={3} variant={'defaultBorder'} subtitleClass="lg:max-w-[32ch] xl:max-w-[62ch]" />
      <CoreFeatures data={longtermValueData} variant={'defaultBorder'} subtitleClass='lg:max-w-[32ch] xl:max-w-[32ch]' />
      <Impactwedeliver data={serverChoicesData} variant={'defaultBorder'} subtitleClass="lg:max-w-[32ch] xl:max-w-[62ch]" />
      <IndustriesWeServe data={industriesData} variant={'subtitle'} subtitleClass="max-w-[134ch]" />
      <HowWeDeploy approachData={postdevelopmentData} variant={'subtitleBorder'} subtitleClass="max-w-[240ch]" gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-3   2xl:!gap-x-7.5   " />
      <SpecificationGuide competitorData={BridgingData} theme="dark" rowTitleAs="h4" gridclass="grid-cols-2 " variant={'subtitle'} subtitleClass="lg:max-w-full" />
      <WhyChooseUs data={whyChooseUsData} variant={'subtitle'} subtitleClass="max-w-full" />
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={partnerslogoData} imgheight="h-[26px] w-[80px] max-w-full md:h-[32px] md:w-[104px] lg:h-[36px] lg:w-[124px] 2xl:h-[42px] 2xl:w-[144px] object-contain mx-auto" />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} showAllOnMobile />
      <FooterCta data={recomData} mobileImageRatio="1000/871" mobileImageMaxHeight={440} mobileImagePosition="center top" descclass="max-w-[74ch]" sectionspace="pt-[calc((100vw-32px)*0.871+16px)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[212.5px]" />
    </>
  );
};
export default Index;
