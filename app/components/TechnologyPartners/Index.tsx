import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import PartnerDirectory from "./Directory";
import { technologyPartnersPage as page } from "./data";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Technology partners page: hero, partner directory, choosing-a-brand FAQ, contact banner
export default function TechnologyPartners() {
  const h = page.hero;
  const c = page.contact;
  return (
    <>
      <BannerMain
        bannerData={{
          tag: h.tag,
          heading: h.heading,
          highlightLast: h.highlightLast,
          description: h.description,
          backgroundImage: h.image,
          backgroundImageAlt: h.imageAlt,
          mobbanner: h.mobileImage,
          mobbannerAlt: h.imageAlt,
          buttons: h.buttons.map((b) => ({
            text: b.text,
            href: b.href,
            icon: ARROW,
            bgButton: b.outline ? "bg-white" : "bg-primary",
            dark: !b.outline,
            hideUrl: b.hideUrl,
          })),
        }}
        descstyle="max-w-[44ch]"
        desktopOverlay
        contentWidthLg="57"
        // Phones: all the cubes in view, up to 340px high
        mobileImageRatio="20/19"
        mobileImageMaxHeight={340}
        mobileImagePosition="80% 50%"
      />
      <PartnerDirectory />
      <FaqSection faqHeaderData={page.faq.head} faqData={page.faq.items} variant="subtitle" numberOfListLeft={4} />
      <div id="contact" className="scroll-mt-8">
        <FooterCta
          data={{
            backgroundImage: c.image,
            mobbanner: c.image,
            tag: c.tag,
            heading: c.heading,
            highlightLast: c.highlightLast,
            description: c.description,
            cta: c.button.text,
            ctaHref: c.button.href,
          }}
          descclass="max-w-[48ch]"
          // Phones: the woman and laptop fill the photo, without the empty wall on the left
          mobileImageRatio="5/4"
          mobileImageMaxHeight={440}
          mobileImagePosition="right"
        />
      </div>
    </>
  );
}
