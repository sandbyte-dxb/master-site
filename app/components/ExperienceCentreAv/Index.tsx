import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Overview, { type ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import SizingGuide, { type SizingGuideData } from "@/app/components/common/AvSections/SizingGuide";
import SystemTabs, { type FeatureItem as SystemTabsData } from "@/app/components/common/TabCard/TabCards";
import AuthorisedPartners, { type CategoryLogos } from "@/app/components/common/AvSections/AuthorisedPartners";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import ChallengesTable, { type ChallengesTableData } from "@/app/components/common/AvSections/ChallengesTable";
import Testimonials from "@/app/components/common/Testimonials";
import WhyChooseUs, { type WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import { type DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";
import RelatedServicesSection, { type RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data";
import { certificationLogos as certs } from "@/app/components/common/logos";

const data = fillPortfolio(rawData);

// Certifications: the same strip as the auditorium page
const certTitle = "Certifications Held by Our Engineers";
const certifications = Object.values(certs); // every certification in common/logos.ts, in its order

// Experience Center AV Solutions page (new design).
// Hero buttons point to #contact (footer CTA) and #center-types (centre types section).
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData as BannerData} sideFadeVariant="light" descstyle="max-w-[62ch]" desktopOverlay mobileImageHeight={340} mobileImagePosition="center 85%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData as ITArchitectureData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="center-types" className="scroll-mt-8">
      <SizingGuide
        data={data.centreTypesData as SizingGuideData}
        variant={"default"}
        subtitleClass="max-w-[62ch] lg:max-w-[44ch] 2xl:max-w-[62ch]"
        ruleTitleClass="text-primary font-normal"
        ruleTextClass="text-paragraph"
      />
    </div>
    <SystemTabs data={data.systemData as SystemTabsData} gridcount="4" variant={"defaultBorder"} subtitleClass="max-w-[76ch] lg:max-w-[45ch] 2xl:max-w-[76ch]" />
    <AuthorisedPartners headerData={data.partnersHeader} category={data.partnersCategories as CategoryLogos[]} certTitle={certTitle} certifications={certifications} variant={"default"} />
    <IconCardGrid data={data.featuresData as IconGridData} gridcount={4} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChallengesTable data={data.challengesData as ChallengesTableData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[45ch] 2xl:max-w-[56ch]" />
    <WhyChooseUs data={data.whyData as WhyDataType} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[45ch] 2xl:max-w-[56ch]" />
    <HowWeWork data={data.deploymentData as DeploymentDataType} variant={"subtitle"} subtitleClass="" listTitleTag="h3" />
    <Testimonials data={testimonialsAvSolutionData.review} header={data.reviewsHeader} />
     <RelatedServicesSection data={data.relatedServicesData as RelatedServicesData} variant={"defaultBorder"} subtitleClass="lg:max-w-[40ch] 3xl:max-w-[53ch]" />
   <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta data={data.ctaData as CtaData} mobileImageHeight={340} mobileImagePosition="center 40%" descclass="max-w-[65ch]" sectionspace="pt-[calc((100vw-32px)*0.764+16px)] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]" />
    </div>
   </>
);

export default Index;
