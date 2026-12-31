import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the QSC partner page, with photo cards for the spaces we equip
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import FeatureCards from "@/app/components/common/Sections/FeatureCards";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import { bannerData, overviewData, rangeData, servicesData, spacesData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// JBL partner page: JBL Professional range, our services, the spaces we equip, FAQs and a photo closing CTA
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[62ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). From 1280px it ends before the line
      // array, the floor speaker and the large speaker on the right; the left speaker may sit partly under it.
      overlayFade={[
        { solid: 64, end: 92 },
        { from: 1024, solid: 52, end: 70 },
        { from: 1280, solid: 50, end: 66 },
        { from: 1715, solid: 40, end: 56 },
      ]}
      contentWidthLg="50"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureCards data={spacesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    {/* Common photo CTA, as on /extron-partner-dubai; id="start" stays on its wrapper, as on the dark CTA it replaces */}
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
