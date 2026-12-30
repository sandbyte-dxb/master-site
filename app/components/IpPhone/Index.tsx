
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "../common/Testimonials";
import RelatedServicesSection from "../common/AvSections/RelatedServicesSection";
import FooterCta from "../common/Banner/FooterCta";
import FaqSection from '@/app/components/common/Faq/FaqSection';
import Deplyentprocedure from '@/app/components/common/Numbox/NumberBox';
import AboutService from '@/app/components/common/ComparisonOne';
import TechPartners from "@/app/components/common/PartnersSlider";
import WhyGsit from '@/app/components/common/GridThree/gridspace';
import Overview from './Sections/IPTelephoneSystem';
import Corebenefits, { type ChecklistData } from "@/app/components/common/Grid/GridcornerImage";



import { TrustedbyData, testimonialsData } from "@/app/components/common/data";
import { bannerData, recomData, faqHeaderData, installationData, makingswichData, partnersHeaderData, logoData, whygsData, checklistData, ipTelephoneData, relatedServicesData } from "./data";
const Index = () => {
  return (
    <>
      <BannerMain bannerData={bannerData} mobileImageRatio="1542/1430" mobileImageMaxHeight={490} mobileImagePosition="center 60%" classpointdes="xl:shrink-0"  descstyle="max-w-[59ch]" padding={'pt-[339px]   pb-4 md:py-[82px]  lg:py-[80px] 2xl:py-[128px]  3xl:py-[136.5px]'} />
      <TrustedBy TrustedbyData={TrustedbyData} label="Our Clients" />
      <Overview id="ip-phone-systems" hideLabels mobileImageClass="h-[200px] min-[586px]:max-md:h-[300px] md:h-[300px]" data={ipTelephoneData} variant={'subtitleBorder'} subtitleClass="max-w-[140ch] " />
      <AboutService competitorData={makingswichData} variant={'subtitleBorder'} subtitleClass="" />
      <Corebenefits data={checklistData as ChecklistData} variant={'defaultBorder'} subtitleClass="max-w-[30ch]" />
      <Deplyentprocedure approachData={installationData} variant={'subtitleBorder'} />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <WhyGsit data={whygsData} variant={'subtitleBorder'} subtitleClass="max-w[200ch]" /> 
      <TechPartners headerData={partnersHeaderData} variant={'subtitle'} logo={logoData} /> 
      <RelatedServicesSection data={relatedServicesData} subtitleClass="max-w-[100ch]" />
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={'default'} />
      <FooterCta data={recomData} descclass="md:max-w-[43ch] lg:max-w-[52ch] 3xl:max-w-[74ch]" mobileImageHeight={340} mobileImagePosition="right top" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[199.5px]" />

    </>
  );
};

export default Index;
