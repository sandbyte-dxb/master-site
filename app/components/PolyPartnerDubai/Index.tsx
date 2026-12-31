import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Yealink and Cisco partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProductFamilies from "@/app/components/common/Sections/ProductFamilies";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import { bannerData, overviewData, rangeData, servicesData, traitsData, whyData, faqHeaderData, ctaData, footNote } from "./data";

// HP Poly partner page (/poly-partner-dubai): links to the HP Poly video conferencing and phones category pages
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). From 1280px it ends before the two
      // wall displays and the Poly video bar; the soft blur on the photo's left is part of the design. From 1715px
      // the description runs wider, so the solid part reaches past its last word, clear of the people behind it.
      overlayFade={[
        { solid: 62, end: 88 },
        { from: 1024, solid: 52, end: 70 },
        { from: 1280, solid: 50, end: 62 },
        { from: 1440, solid: 48, end: 62 },
        { from: 1715, solid: 57, end: 66 },
      ]}
      contentWidthLg="50"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductFamilies data={rangeData} columns={2} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData} columns={4} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /logitech-partner-dubai, text on the photo's blurred left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the wall display, the video bar and the table stay clear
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
