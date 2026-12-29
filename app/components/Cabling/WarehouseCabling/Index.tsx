import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingOverview from "@/app/components/CablingServicePage/Sections/CablingOverview";
import CablingStandards from "@/app/components/CablingServicePage/Sections/CablingStandards";
import CablingDelivery from "@/app/components/CablingServicePage/Sections/CablingDelivery";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import { warehouseCablingData } from "./data";
import { WarehousePlanning } from "./Sections/WarehousePlanning";
import { TrustedbyData, cablingTestimonialsData, cablingPartnersHeader } from "../../common/data";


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
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} mobileImageHeight={340} />
    </>
  );
}
