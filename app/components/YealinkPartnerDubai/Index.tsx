import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Barco partner pages
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import ProductFamilies, { type RangeData } from "@/app/components/common/Sections/ProductFamilies";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import FooterCta, { type FeatureItem as FooterCtaData } from "@/app/components/common/Banner/FooterCta";
import WhyPartner, { type WhyPartnerDataType } from "@/app/components/common/Sections/WhyPartner";
import {
  bannerData,
  overviewData,
  rangeData,
  servicesData,
  traitsData,
  procedureData,
  whyData,
  faqHeaderData,
  ctaData,
  footNote,
} from "./data";

const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      // From 1715px (no fade there) the description stops at 43ch (about 675px), so it doesn't run onto the blurred
      // woman on the left
      descstyle="max-w-[60ch] 3xl:max-w-[43ch]"
      // Medium white side fade behind the text, as on /palo-alto-networks-partner-dubai (it ends at 1715px). Text column
      // 43% from 1280 to 1714px, so it stays clear of the screen on the wall; 50% from 1715px. Button labels stay on one
      // line; a button that doesn't fit beside the other moves under it (tabletButtonsNoWrap at 768–1279px, the classes
      // below from 1280px)
      sideFadeVariant="medium"
      contentWidthLg="50"
      contentWidth3xl="50"
      contentClass="xl:max-[1715px]:!w-[43%] xl:[&_.btntext]:whitespace-nowrap xl:[&_:is(a,button):has(.btntext)]:shrink-0 xl:[&_div:has(>:is(a,button)_.btntext)]:flex-wrap"
      tabletButtonsNoWrap
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData as BentoData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductFamilies data={rangeData as RangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData as ServicesDataType} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyPartner data={whyData as WhyPartnerDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /logitech-partner-dubai, text on the photo's empty left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData as FooterCtaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the colleagues at the right stay clear
        lightOverlay
        // Tablets (768–1279px): the wider white fade, so the text stays readable over the photo
        tabletOverlay
        hideMobileFade
        imageQuality={90}
      />
    </div>
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
