import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import Services from "@/app/components/CablingServicePage/Sections/Services";
import CablingExplainer from "@/app/components/CablingServicePage/Sections/CablingExplainer";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import ExistingSystemIssues from "@/app/components/CablingServicePage/Sections/ExistingSystemIssues";
import CablingProcessTimeline from "@/app/components/CablingServicePage/Sections/CablingProcessTimeline";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import MeetingRoomLayout from "./section/MeetingRoomLayout";
import { TrustedbyData, testimonialsData, cablingPartnersHeader } from "../../common/data";
import { audioVideoCablingData as data } from "./data";

export default function AudioVideoCabling() {
  return (
    <>
      <BannerMain
        bannerData={data.hero}
        contentWidthLg="60"
        contentWidth3xl="55"
        contentClass="md:w-[65%]"
        tabletButtonsNoWrap
        subtitleClassName="!font-medium"
        descriptionClassName="!font-normal !text-[18px] !leading-[1.444]"
        // The photo has its own grey wall on the left, so the white fade only covers the part of the photo under the copy:
        // clear over the wall, light white from where the photo starts (about 900px from the banner's right edge,
        // as the photo is right-aligned at full height) to the end of the copy (about 60% of the banner), then clear again.
        // From 1800px the copy sits on the grey wall, so no fade there. Tablets keep their own fade for the copy.
        // customFade="linear-gradient(90deg, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0) calc(100% - 1000px), rgb(255 255 255 / 0.85) calc(100% - 880px), rgb(255 255 255 / 0.85) 60%, rgb(255 255 255 / 0) calc(60% + 160px))"
        hideOverlayFrom={1520}
        // tabletOneLine
        // tabletOverlay
        sideFadeVariant="medium"
        sideFadeWide // keeps the side fade from 1715px up too, where it is otherwise hidden
        mobileImageHeight={340}
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <CablingExplainer data={data.explainer} />
      <Services data={data.services} />
      <MeetingRoomLayout data={data.meetingRoomLayout} />
      <CablingReferenceTable data={data.cableBySignal} />
      <ExistingSystemIssues data={data.existingIssues} />
      <CablingProcessTimeline data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <RelatedServicesMap data={data.relatedServices} />
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} desktopImageOnly />
    </>
  );
}
