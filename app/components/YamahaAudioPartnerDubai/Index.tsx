import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the QSC partner page
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import DarkCta from "@/app/components/common/Sections/DarkCta";
import { bannerData, overviewData, rangeData, servicesData, traitsData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// Yamaha audio partner page: the Yamaha pro audio range, our services, FAQs and a dark closing CTA
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[62ch]"
      // Dark photo: white text on a dark fade from 768px; phones keep the light layout, with no white fade under the photo.
      // The fade starts solid, so it also covers the lighter strip at the photo's far left. Text column 43% from 1280 to
      // 1714px, so the fade can end before the speakers, and 50% from 1715px, so the text stays clear of the column
      // speaker. Button labels stay on one line; a button that doesn't fit beside the other moves under it
      // (tabletButtonsNoWrap at 768–1279px, the classes below from 1280px)
      darkMode
      darkModeDesktopOnly
      hideMobileFade
      customFade="linear-gradient(90deg, #070b0a 0%, #070b0a max(40%, 480px), rgb(7 11 10 / 0) max(52%, 600px))"
      contentWidthLg="50"
      contentWidth3xl="50"
      contentClass="xl:max-[1715px]:!w-[43%] xl:[&_.btntext]:whitespace-nowrap xl:[&_:is(a,button):has(.btntext)]:shrink-0 xl:[&_div:has(>:is(a,button)_.btntext)]:flex-wrap"
      tabletButtonsNoWrap
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={4} />
    <DarkCta id="start" data={ctaData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
