import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { TrustedbyData, cablingPartnersHeader, cablingTestimonialsData } from "@/app/components/common/data";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";

import Services from "@/app/components/CablingServicePage/Sections/Services";
import Attention from "@/app/components/CablingServicePage/Sections/Attention";
import RackComparison from "@/app/components/CablingServicePage/Sections/RackComparison";
import LiveWork from "@/app/components/CablingServicePage/Sections/LiveWork";
import RepairProcess from "@/app/components/CablingServicePage/Sections/RepairProcess";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import Testimonials from "@/app/components/common/Testimonials";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";

import { cableRearrangementData } from "./data";

export default function CableRearrangement() {
  const data = cableRearrangementData;
  return (
    <>
      <BannerMain
        bannerData={data.hero}
        contentWidthLg="57"
        contentWidth3xl="57"
        descstyle="max-w-[895px]"
        desktopOverlay
        bannerCtaBeforeDescription
        bannerCtaClassName="!text-[24px] !leading-[36px] !tracking-[-0.03em] !py-0"
        keypointsAfterButtons
        keypointsStyle="bullet"
        keypointsColumns={4}
        keypointTextClassName="!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium"
        descriptionClassName="lg:!text-[18px] 3xl:!text-[18px] lg:!leading-[26px] 3xl:!leading-[26px] lg:!tracking-[0] 3xl:!tracking-[0]"
        mobileImageHeight={340}
      />
      <TrustedBy TrustedbyData={TrustedbyData} />

      {/* The hero's "See our services" button lands here, at the section title (the shared section keeps #services on its card grid) */}
      <div id="our-services">
        <Services data={data.services} />
      </div>
      <Attention data={data.attention} />
      <RackComparison data={data.rackComparison} />
      <LiveWork data={data.liveWork} />
      <RepairProcess data={data.repairProcess} />
      {/* Maintenance visits: a short title-and-text block, with the same section and heading styles as the others */}
      <section className="rounded-2xl bg-white py-82">
        <div className="container">
          <SectionHeader data={data.maintenanceVisits.header} variant="subtitle" className="pt-0 xl:pt-0" />
        </div>
      </section>
      <Pricing data={data.pricing} />
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant="subtitle" logo={logoData} />
      <RelatedServices data={data.relatedServices} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} mobileImageHeight={340} />
    </>
  );
}
