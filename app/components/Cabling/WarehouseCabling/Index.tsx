import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingOverview from "@/app/components/CablingServicePage/Sections/CablingOverview";
import CablingStandards from "@/app/components/CablingServicePage/Sections/CablingStandards";
import CablingDelivery from "@/app/components/CablingServicePage/Sections/CablingDelivery";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import { warehouseCablingData } from "./data";
import { WarehousePlanning } from "./Sections/WarehousePlanning";
import SurveySteps from "./Sections/SurveySteps";
import { TrustedbyData, testimonialsData, cablingPartnersHeader } from "../../common/data";


export default function WarehouseCabling() {
  const data = warehouseCablingData;

  return (
    <>
      <BannerMain {...data.hero} />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <CablingOverview data={data.overview} />
      <WarehousePlanning data={data.planning} />
      <CablingStandards data={data.protection} />
      <CablingDelivery data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      {/* The "Book a site survey" and "Request a quote" buttons scroll here (#request) */}
      <div id="request" className="scroll-mt-4">
        <FooterCtaWithForm
          data={data.contact}
          form={data.contact.form}
          formKey="cabling_enquiry"
          extra={
            <div className="grid gap-6">
              <SurveySteps steps={data.contact.steps} />
              <TalkFirstLine />
            </div>
          }
          extraAfterPoints
          floatingErrors
          tabletOverlay
          whiterForm
          mobileImageHeight={340}
          descclass="max-w-[52ch]"
        />
      </div>
    </>
  );
}
