import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Barco and Cisco partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics, { type WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
// Shared with the Fortinet category pages
import BundleCards from "@/app/components/common/Sections/BundleCards";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import {
  bannerData,
  whyFortinetData,
  rangeData,
  licensingData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  enquiryData,
  footNote,
} from "./data";

// Fortinet partner page: links to every Fortinet category page (firewalls, VM, FortiSwitch, FortiAP, zero trust, endpoint and SASE, management)
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // The logo sits on the right of the photo: 768–1279px it is behind the text, so the white fade hides it
      // completely; from 1280px the fade ends before the red symbol and the FORTINET name (solid/end in % of the banner)
      overlayFade={[
        { solid: 90, end: 100 },
        { from: 1280, solid: 30, end: 46 },
        { from: 1440, solid: 30, end: 52 },
        { from: 1715, solid: 25, end: 50 },
      ]}
      contentWidthLg="50"
      contentWidth3xl="50"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={whyFortinetData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FamilyGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <BundleCards data={licensingData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData as WhyDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    <EnquiryTabs data={enquiryData} />
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
