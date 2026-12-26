import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// SEO for /azure-cloud-solutions: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/azure-cloud-solutions.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/azure-cloud-solutions`;
const TITLE = "Azure Cloud Solutions in Dubai | Hosted in the UAE | GS IT";
const DESCRIPTION =
  "Azure cloud solutions in Dubai: servers, virtual desktops, backup and disaster recovery in Azure UAE regions, migrated and managed by GS IT.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Microsoft Azure Cloud Solutions and Services | GS IT",
    ogDescription:
      "Build, migrate and manage your Microsoft Azure environment with GS IT. Explore cloud servers, virtual desktops, hybrid cloud and disaster recovery solutions in Dubai.",
    // Share image: app/(user)/azure-cloud-solutions/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/azure-cloud-solutions-banner-mobile.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/azure-cloud-solutions/page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Microsoft",
          item: `${CANONICAL_SITE}/microsoft-partner-dubai`,
        },
        { "@type": "ListItem", position: 2, name: "Azure", item: URL },
      ],
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Azure Cloud Solutions in Dubai",
      alternateName: "Microsoft Azure Cloud Services",
      serviceType: "Microsoft Azure Cloud Services",
      category: "Cloud Services",
      url: canonicalUrl("/azure-cloud-solutions"),
      description:
        "GS IT designs, migrates and manages Microsoft Azure environments in Dubai, covering servers, virtual desktops, backup and disaster recovery hosted in Azure UAE regions.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses in Dubai and the UAE",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Azure Cloud Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure Virtual Machines",
              description:
                "Windows Server and Linux servers in UAE North, sized to the workload and scaled up or down as demand changes.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure Virtual Desktop and Windows 365",
              description:
                "Secure Windows desktops delivered from the cloud, with access from supported devices and policies that help prevent local storage of company data.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure Backup and Site Recovery",
              description:
                "Backups and disaster recovery for servers, whether they run in Azure or in your own server room.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure Files and Storage",
              description:
                "Cloud file shares and storage that replace aging file servers, with access controlled by your Microsoft accounts.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure networking and security",
              description:
                "Private, secure connections between your offices and Azure, with the same security standards as your on-site network.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Azure Arc and Azure Local",
              description:
                "One set of tools for servers in Azure, in your data center and in other clouds.",
            },
          },
        ],
      },
    },
  ],
};
