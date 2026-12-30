import Index from "@/app/components/YealinkWirelessPresentation/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkWirelessPresentationMetadata, yealinkWirelessPresentationJsonLd } from "@/app/components/YealinkWirelessPresentation/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkWirelessPresentation/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkWirelessPresentationMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkWirelessPresentationJsonLd() }} />
    <PageSchema path="/yealink-wireless-presentation-system" />
    <Index />
  </>
=======
export const metadata = yealinkWirelessPresentationMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkWirelessPresentationJsonLd() }} />
        <PageSchema path="/yealink-wireless-presentation-system" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
