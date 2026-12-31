import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same layout as the Fortinet and Cisco partner pages, plus a "Choosing a range" section
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import WaysCards from "@/app/components/common/Sections/WaysCards";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics, { type WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  whyHuaweiData,
  rangeData,
  rangeChoiceData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  enquiryData,
  footNote,
} from "./data";

// Huawei partner page: links to every Huawei category page (enterprise networking, storage, IdeaHub, eKit)
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // The logo sits on the right of the photo: 768–1279px it is behind the text, so the white fade hides it
      // completely; from 1280px the fade ends before the red symbol and the HUAWEI name (solid/end in % of the banner)
      overlayFade={[
        { solid: 90, end: 100 },
        { from: 1280, solid: 46, end: 57 },
        { from: 1440, solid: 42, end: 57 },
        { from: 1715, solid: 30, end: 55 },
      ]}
      contentWidthLg="50"
      contentWidth3xl="50"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={whyHuaweiData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FamilyGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WaysCards data={rangeChoiceData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData as WhyDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
