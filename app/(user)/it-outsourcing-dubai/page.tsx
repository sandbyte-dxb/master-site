import Index from "@/app/components/ItOutsourcingDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { itOutsourcingDubai as page } from "@/app/components/ItOutsourcingDubai/data";
import { itOutsourcingServiceJsonLd } from "@/app/components/ItOutsourcingDubai/service";

export const metadata = managedItMetadata(page);

const page_ = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itOutsourcingServiceJsonLd() }} />
    <Index />
  </>
);

export default page_;
