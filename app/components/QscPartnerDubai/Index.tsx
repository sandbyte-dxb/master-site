import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the Biamp partner page, without the deployment section
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import { bannerData, overviewData, rangeData, servicesData, traitsData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// QSC partner page: Q-SYS and QSC Audio ranges, our services, FAQs and a photo closing CTA
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[62ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). From 1280px it ends before both speakers;
      // on tablets only the right speaker shows. Text column 44% at 1280–1439px, and 50% from 1715px (the default 57%
      // ran onto the rear speaker at 1715px)
      overlayFade={[
        { solid: 62, end: 74 },
        { from: 1024, solid: 61, end: 70 },
        { from: 1280, solid: 42, end: 52 },
        { from: 1440, solid: 46, end: 56 },
        { from: 1715, solid: 42, end: 56 },
      ]}
      contentWidthLg="50"
      contentWidth3xl="50"
      contentClass="xl:max-[1440px]:!w-[44%]"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    {/* Common photo CTA, as on /jbl-partner-dubai; id="start" stays on its wrapper, as on the dark CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the speakers stay clear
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
