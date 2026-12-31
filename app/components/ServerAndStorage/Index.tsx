
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import RelatedServicesSection from "../common/AvSections/RelatedServicesSection";
import FooterCta from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import Overview from "@/app/components/common/BannerDesc";
import WhatWeOffer from '@/app/components/common/IconCardGrid';
import ServervsServerStorage from '@/app/components/common/Comparison';
import DataManagement from "../common/Boxgrid/GridwithImageCard";
import TechPartners from "@/app/components/common/PartnersSlider";
import ServerChoices from "@/app/components/common/TabImageCard";
import BusinessBenefits from '@/app/components/common/Boxgrid/BoxCard';
import WhyChooseUs from '@/app/components/common/Boxgrid/GridGraySection';
import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { bannerData, recomData, relatedServicesData, faqHeaderData, grayboxData, overviewData, serverChoicesData, longtermValueData, servicesData, featuresData, makingswichData, partnersHeaderData, partnerslogoData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} tabletOverlay mobileImageHeight={340} contentClass="md:max-lg:w-[65%]" classpointdes="lg:w-[170px] 2xl:w-[215px] 3xl:w-[213px]"  descstyle="max-w-[59ch]" padding={'pt-[332px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[146px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <Overview data={overviewData} headingAs="h2" hideImageBelowLg spacey="py-82 2xl:py-[152px] 3xl:py-[165px]" maxw="lg:max-w-[64.3ch] lg:max-xl:max-w-[60%]" />
      <ServervsServerStorage competitorData={makingswichData} variant={'default'} subtitleClass="lg:max-w-[38ch] xl:max-w-[53ch]" />
      <WhatWeOffer data={servicesData} gridcount={3} variant={'defaultBorder'} subtitleClass="lg:max-w-[38ch] xl:max-w-[50ch]" />
      {/* The banner button "Explore server options" jumps here */}
      <div id="server-options" className="scroll-mt-8">
        <ServerChoices data={featuresData} variant={'defaultBorder'} subtitleClass="lg:max-w-[38ch] xl:max-w-[47ch]"/>
      </div>
      <DataManagement data={serverChoicesData} cardType="two" linkCards compactImages variant={'defaultBorder'} subtitleClass="lg:max-w-[32ch]" />
      <BusinessBenefits data={longtermValueData} variant={'defaultBorder'} subtitleClass='lg:max-w-[38ch] xl:max-w-[54ch]' />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <WhyChooseUs data={grayboxData} variant={'subtitle'} subtitleClass='max-w-[140ch]' />
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={partnerslogoData} />
      <RelatedServicesSection data={relatedServicesData} columns={3} variant={'defaultBorder'} subtitleClass="lg:max-w-[38ch] xl:max-w-[54ch]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
      <FooterCta data={recomData} descclass="max-w-[74ch]" mobileImageHeight={340} mobileImagePosition="center min(0px, calc((358px - 100vw) * 0.2))" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[212.5px]" />
    </>
  );
};

export default Index;
