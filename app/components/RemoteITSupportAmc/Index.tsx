import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import InfoTileGrid from "@/app/components/common/Sections/InfoTileGrid";
import CanCannotColumns from "@/app/components/common/Sections/CanCannotColumns";
import CtaBand from "@/app/components/common/Sections/CtaBand";
import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import FactorTiles from "@/app/components/common/Sections/FactorTiles";
import IconRoleGrid from "@/app/components/common/Sections/IconRoleGrid";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import AmcScopeSection from "@/app/components/ItAmcDubai/Sections/AmsScopeSection";
import ComparisonTableSection from "@/app/components/ItAmcDubai/Sections/ComparisonTableSection";
import GettingStartedSection from "@/app/components/ItAmcDubai/Sections/GettingStarted";
import SlaEscalationSection from "@/app/components/ItAmcDubai/Sections/SlaEscalationSection";
import TeamAccreditationSection from "@/app/components/ItAmcDubai/Sections/teamAccreditation";
import {
  bannerData,
  trustedByData,
  overviewData,
  scopeData,
  limitsData,
  limitsNote,
  compareData,
  processData,
  slaData,
  teamData,
  costData,
  costNote,
  startData,
  relatedHeader,
  relatedData,
  faqHeaderData,
  ctaData,
  callbackForm,
} from "./data";

// /remote-it-support-dubai: sections in the order of the handoff, built from the IT AMC page's sections and shared ones
const Index = () => (
  <>
    <BannerMain bannerData={bannerData} descstyle="max-w-[56ch] md:max-w-[34ch] lg:max-w-[40ch] xl:max-w-[48ch]" darkMode darkModeDesktopOnly darkTone="#231f1e" desktopOverlay mobileImageHeight={340} mobileImagePosition="center 20%" />
    <TrustedBy TrustedbyData={trustedByData} />
    <InfoTileGrid data={overviewData} id="overview" />

    {/* What's covered */}
    <div className="rounded-2xl bg-white py-82">
      <div className="container">
        <AmcScopeSection amcData={scopeData} id="scope" />
      </div>
    </div>

    <CanCannotColumns data={limitsData} id="limits">
      <CtaBand data={limitsNote} className="mt-6" />
    </CanCannotColumns>
    <ComparisonTableSection data={compareData} footerHeading="h3" highlightFirst />
    <GettingStartedSection data={processData} columns={4} id="process" />
    <SlaEscalationSection data={slaData} id="sla" />
    <TeamAccreditationSection data={teamData} columns={3} fadeOnMobile />
    <div id="reviews" className="scroll-mt-8">
      <Testimonials data={testimonialsData.review} header={testimonialsData.Header} />
    </div>
    <FactorTiles data={costData} id="cost">
      <CtaBand data={costNote} className="mt-6" />
    </FactorTiles>
    <GettingStartedSection data={startData} id="start" />

    {/* Explore more */}
    <section id="related" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={relatedHeader} variant="subtitle" />
        <IconRoleGrid items={relatedData} columns={4} strokeWidth={1.4} />
      </div>
    </section>

    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant="default" />

    <div id="contact" className="scroll-mt-8">
      <FooterCtaWithForm
        data={ctaData}
        form={callbackForm}
        formKey="it_amc_footer_callback"
        descclass="max-w-full"
        sectionspace="pt-[calc((100vw-56px)*1.089)] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[199.5px]"
      />
    </div>
  </>
);

export default Index;
