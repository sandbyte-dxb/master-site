import BannerMain, { type FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import SixFeaturesGrid, { type dataitem as SixFeaturesData } from "@/app/components/common/PostDevelopmentSection";
import IconCardGrid, { type FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import WhyChooseUsSection, { type dataitem as WhyData } from "@/app/components/common/WhyChooseUsSection";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import ContactCta, { type FeatureItem as CtaData } from "@/app/components/common/Banner/FooterCta";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

const data = fillPortfolio(rawData);

// Home Cinema Solutions page.
// Hero buttons point to #solutions (what we install) and #contact (CTA banner).
const Index = () => (
  <>
    <BannerMain darkMode darkModeDesktopOnly bannerData={data.bannerData as BannerData} descstyle="max-w-[62ch] xl:max-w-[44ch] 3xl:max-w-[62ch]" desktopOverlay hideOverlayFrom={1280} mobileImageHeight={340} mobileImagePosition="center 45%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <div id="solutions" className="scroll-mt-8">
      <SixFeaturesGrid data={data.solutionsData as SixFeaturesData} variant={"defaultBorder"} imagePosition="left" subtitleClass="lg:max-w-[38ch] xl:max-w-[54ch]" />
    </div>
    <IconCardGrid data={data.featuresData as IconGridData} gridcount={3} variant={"defaultBorder"} subtitleClass="max-w-[56ch]" />
    <SixFeaturesGrid data={data.benefitsData as SixFeaturesData} variant={"defaultBorder"} subtitleClass="lg:max-w-[38ch] xl:max-w-[54ch]" />
    <WhyChooseUsSection data={data.whyData as WhyData} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <TechPartners headerData={data.partnersHeader} variant={"subtitle"} logo={data.partnersLogos} />
    <Testimonials data={testimonialsAvSolutionData.review} header={data.reviewsHeader} />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <ContactCta darkModeDesktopOnly data={data.ctaData as CtaData} descclass="max-w-[65ch]" sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]" />
    </div>
  </>
);

export default Index;
