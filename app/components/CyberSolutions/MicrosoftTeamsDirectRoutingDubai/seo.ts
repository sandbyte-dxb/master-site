import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, sectionOfType, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";
import { microsoftTeamsDirectRouting as page } from "./data";

// Head tags and JSON-LD for /microsoft-teams-direct-routing-dubai (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/microsoft-teams-direct-routing-dubai";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Microsoft Teams Direct Routing & SBC in Dubai | GS IT";
const DESCRIPTION =
  "Turn Microsoft Teams into your business phone system with Direct Routing over e& and du. Certified SBC deployment by GS IT in Dubai. Talk to our team.";
// OG and Twitter have their own title and description (SEO sheet, Updates row 4911)
const OG_TITLE = "Teams Direct Routing in Dubai: Call on e& and du from Teams";
const OG_DESCRIPTION =
  "Make and take business calls in Microsoft Teams over e& or du lines. See how GS IT deploys certified SBCs and supports Direct Routing in Dubai.";
// The page keeps its own share image (same photo as the banner, cut to 1200 x 630); its size and type are read from the file
const OG_IMAGE = "/assets/images/teams-direct-routing/teams-direct-routing-og.jpg";

// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function teamsDirectRoutingMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ backgroundImage: OG_IMAGE, backgroundImageAlt: page.hero.image?.alt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 83);
// category is the same as on /cloud-pbx-dubai. The offers are read from the six visible cards in the "services"
// section ("Our Microsoft Teams Direct Routing Services"), so the schema follows the cards.
// provider, url and areaServed come from the helper.
export const teamsDirectRoutingService = serviceSchema({
  path: PATH,
  name: "Microsoft Teams Direct Routing in Dubai",
  serviceType: "Microsoft Teams Direct Routing and SBC integration",
  category: "Business Communication Services",
  description: DESCRIPTION,
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Microsoft Teams Direct Routing in Dubai",
    offers: offersFrom(sectionOfType(page.sections, "services", "grid", PATH).items, (c) => c.title, (c) => c.description),
  },
});

// Breadcrumb (hidden site-wide by schemaFilter), the FAQPage from the visible FAQ, and the Service.
// The ProfessionalService block is printed on every page by the shared layout; the Service provider points at it.
export function teamsDirectRoutingJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: canonicalUrl(ROUTES.networkSolutions) },
        { "@type": "ListItem", position: 3, name: "Microsoft Teams Direct Routing", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqQuestions(sectionOfType(page.sections, "faqs", "faq", PATH).items),
    },
    teamsDirectRoutingService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
