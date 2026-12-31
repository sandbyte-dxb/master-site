
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import OurSolutions from "../common/ServicesCard";
import FooterCta from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import Benefits from '@/app/components/common/IconCardGrid'; 
import UseCase from "@/app/components/common/ImageCard"; 
import HowWeDeliver from '@/app/components/common/Numbox/NumberBox';
import TechPartners from "@/app/components/common/PartnersSlider";
import WhyChooseUs from "../common/WhyChooseUsSection"; 
import PodcastRoomSolutions from "@/app/components/common/PostDevelopmentSection"; 
import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import { bannerData, recomData, OurSolutionData, partnersHeaderData,partnerslogoData,featuresData, postdevelopmentData, whyChooseUsData, sixFeaturesGridData, 
   faqHeaderData, servicesData, relatedServicesData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} classpointdes="lg:w-[177px]  3xl:w-[195px]" descstyle="max-w-[59ch]" padding={'pt-[332px] pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[115px]  3xl:py-[115px]'} mobileImageRatio="1824/1530" mobileImageMaxHeight={340} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <OurSolutions data={OurSolutionData} variant={'subtitle'} id="solutions" />
      <PodcastRoomSolutions data={sixFeaturesGridData} variant={'defaultBorder'} subtitleClass="lg:max-w-[38ch] xl:max-w-[67ch]"/>
      <HowWeDeliver approachData={postdevelopmentData} variant={'subtitleBorder'} subtitleClass="max-w-[240ch]" gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3   2xl:!gap-x-7.5   " />
      <Benefits data={servicesData} gridcount={3} variant={'subtitleBorder'} />
      <UseCase data={featuresData} variant={'subtitle'} gridclass={4} />  
      <WhyChooseUs data={whyChooseUsData} variant={'subtitle'} subtitleClass="max-w-full" />
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={partnerslogoData} />
      <Testimonials data={testimonialsAvSolutionData.review} header={testimonialsAvSolutionData.Header} />
       <RelatedServicesSection data={relatedServicesData} variant={'defaultBorder'} />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
      <FooterCta data={recomData} mobileImageRatio="1846/1422" descclass="max-w-[68ch]" sectionspace="pt-[calc((100vw-32px)*0.815+16px)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[212.5px]" />
     
    </>
  );
};

export default Index;
