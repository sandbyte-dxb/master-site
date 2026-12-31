import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { Maintenance, Inclusions, Plans, SiraTable, Visits, Problems, Why, Partners, RelatedBox } from "./Sections/AmcSections";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import {
  bannerData,
  clientLogos,
  maintenanceData,
  inclusionsData,
  plansData,
  siraData,
  visitsData,
  problemsData,
  whyData,
  partnersData,
  faqHeaderData,
  relatedLinks,
  quoteData,
} from "./data";

// CCTV AMC and maintenance page, laid out as in the "GS IT Service Pages" handoff
const Index = () => (
  <>
    <BannerMain bannerData={fillPortfolio(bannerData)} descstyle="max-w-[62ch]" desktopOverlay mobileImageHeight={340} mobileImagePosition="60% 0%" />
    <TrustedBy TrustedbyData={clientLogos} label="Our clients" logoClass="h-[30px] w-[100px] lg:h-[38px] lg:w-[125px] object-contain mx-auto" />
    <Maintenance data={maintenanceData} />
    <Inclusions data={inclusionsData} />
    <Plans data={plansData} />
    <SiraTable data={siraData} />
    <Visits data={visitsData} />
    <Problems data={problemsData} />
    <Why data={whyData} />
    <Partners data={partnersData} />
    <div className="rounded-2xl bg-white">
      <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
      <div className="container -mt-6 pb-82 lg:-mt-10">
        <RelatedBox title={relatedLinks.title} links={relatedLinks.links} />
      </div>
    </div>
    {/* The page's quote buttons jump here */}
    <div id="amc-quote" className="scroll-mt-4">
      <FooterCtaWithForm data={quoteData} form={quoteData.form} mobileImageHeight={340} mobileImageEdge mobileImagePosition="60% 0%" formKey="cctv_amc_enquiry" floatingErrors tabletOverlay descclass="max-w-[63ch]" sectionspace="pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]" />
    </div>
  </>
);

export default Index;
