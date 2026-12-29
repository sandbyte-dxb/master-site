import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageContent } from "../types";

// Content for /azure-cloud-solutions. Its SEO (meta, OG/Twitter, schema) is in ../seo/azure-cloud-solutions.ts.

export const page: MicrosoftPageContent = {
  slug: "azure-cloud-solutions",
  heroOverlay: true, // white fade on the left, behind the copy
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  heroMobileImageHeight: 340, // phones: banner photo 340px tall
  hero: {
    tag: "Microsoft Partner · Dubai & UAE",
    heading: "Azure Cloud Solutions in Dubai\nHosted in the UAE",
    highlightLast: 4,
    description:
      "GS IT designs, migrates and manages Microsoft Azure environments for businesses across the UAE, including cloud servers, virtual desktops, backup and disaster recovery through data center regions in Dubai and Abu Dhabi.",
    // Previous hero: framed illustration /assets/images/microsoft/azure-cloud-solutions-hero.svg
    backgroundImage:
      "/assets/images/microsoft/azure-cloud-solutions-banner.jpg",
    backgroundImageAlt:
      "Glass desktop monitor showing the Microsoft Azure logo on a clean white desk",
    // JPEG (not WebP): it is also the share image, and some platforms don't show WebP previews
    mobbanner:
      "/assets/images/microsoft/azure-cloud-solutions-banner-mobile.jpeg",
    buttons: [
      {
        text: "Explore Azure services",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#services",
        hideUrl: true,
      },
      {
        text: "Get an Azure quote",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=quote&src=Hero%3A+Get+an+Azure+quote",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "Delivering IT for businesses",
      },
      {
        value: "2",
        desc: "Azure regions in the UAE",
      },
      {
        value: "3",
        desc: "Availability zones in UAE North",
      },
      {
        value: "Monthly",
        desc: "Cost reviews by GS IT under an AMC or managed IT plan",
      },
    ],
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Azure",
        heading:
          "Cloud Servers in the UAE\nwith Familiar Microsoft Tools",
        highlightLast: 4,
        subhead:
          "Azure works with the same accounts and security tools as Microsoft 365, which makes cloud servers easier for your IT team to manage.",
        data: [
          {
            variant: "light",
            big: "In-country",
            title: "Hosted in Dubai & Abu Dhabi",
            dim: "through UAE North & UAE Central",
            text: [
              "Supported workloads can stay in the UAE, with recovery options in UAE Central where access is approved.",
            ],
          },
          {
            variant: "light",
            title: "Usage-Based Pricing",
            dim: "with Savings for Steady Workloads",
            text: [
              "Reservations and Azure savings plans can lower the cost of always-on servers, while autoscaling adjusts capacity.",
            ],
          },
          {
            variant: "dark",
            title: "One Microsoft Identity",
            dim: "for Access & Security",
            text: [
              "Admins use the same Entra ID accounts and MFA as Microsoft 365, with Conditional Access on eligible Microsoft plans.",
              "Defender for Cloud monitors Azure and connected on-premises servers in one console.",
            ],
          },
        ],
      },
    },
    {
      type: "products",
      id: "services",
      data: {
        tag: "Azure services",
        heading: "Cloud Infrastructure\nManaged for Your Business",
        highlightLast: 4,
        subhead:
          "GS IT designs, deploys and manages Azure services that support daily operations, protect business data and connect your existing systems to the cloud.",
        data: [
          {
            id: "virtual-machines",
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            kicker: "Compute",
            title: "Azure Virtual Machines",
            lead: "Run Windows Server and Linux workloads in UAE North, with server sizes you can change as your needs grow.",
            points: [
              "Hosting for line-of-business apps, file and database servers",
              "Availability zones for high availability within Dubai",
              "Reserved instances and Azure savings plans for always-on servers",
              "Azure Hybrid Benefit to reuse eligible Windows Server and SQL Server licenses",
              "Scale sets that add capacity automatically",
            ],
            licence: {
              label: "Pricing",
              text: "Pay as you go, or reserved for 1 or 3 years.",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+Virtual+Machines&src=Product%3A+Azure+Virtual+Machines",
              hideUrl: true,
            },
          },
          {
            id: "virtual-desktops",
            icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"></rect><path d="M8 20h8M12 16v4"></path>',
            kicker: "Desktop as a service",
            title: "Azure Virtual Desktop & Windows 365",
            lead: "Give staff secure Windows desktops on supported devices, with policies that help limit local storage of company data.",
            points: [
              "Azure Virtual Desktop with multi-session Windows 11",
              "Windows 365 Cloud PCs at a fixed price per user",
              "Access from Windows, Mac, iOS, Android and the browser",
              "Managed with Intune, protected by Entra Conditional Access",
              "Suitable for contractors, call centers and remote teams",
            ],
            licence: {
              label: "Pricing",
              text: "Azure Virtual Desktop: eligible user licenses plus Azure resource usage. Windows 365: monthly price per user, plus any required licenses.",
            },
            link: {
              text: "Explore DaaS",
              href: "/desktop-as-a-service",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+Virtual+Desktop+or+Windows+365&src=Product%3A+Azure+Virtual+Desktop+and+Windows+365",
              hideUrl: true,
            },
          },
          {
            id: "backup-dr",
            icon: '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"></path><path d="M4 4v4.7h4.7"></path><path d="M12 8v4l3 2"></path>',
            kicker: "Business continuity",
            title: "Azure Backup & Site Recovery",
            lead: "Protect servers in Azure and on your own premises with reliable backups and a tested recovery plan.",
            points: [
              "Backup for Azure VMs, on-premises servers, SQL and files",
              "Immutable vaults and soft delete against ransomware",
              "Site Recovery replication with tested failover",
              "In-country failover between UAE North and UAE Central, subject to service availability and regional access",
              "Recovery drills documented for your auditors",
            ],
            licence: {
              label: "Pricing",
              text: "Billed by protected instances and storage, with compute charges during recovery drills or failover.",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+Backup+and+Site+Recovery&src=Product%3A+Azure+Backup+and+Site+Recovery",
              hideUrl: true,
            },
          },
          {
            id: "storage",
            icon: '<ellipse cx="12" cy="6" rx="8" ry="3"></ellipse><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path>',
            kicker: "Storage",
            title: "Azure Files & Storage",
            lead: "Replace aging file servers with cloud storage and shared folders controlled through Microsoft accounts.",
            points: [
              "Azure Files shares mapped as network drives",
              "Azure File Sync to keep a fast local cache in the office",
              "Blob storage with hot, cool and archive tiers",
              "Identity-based access with Entra ID",
              "Geo-redundant options within the UAE regions",
            ],
            licence: {
              label: "Pricing",
              text: "Billed by capacity, tier and transactions.",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+Files+and+Storage&src=Product%3A+Azure+Files+and+Storage",
              hideUrl: true,
            },
          },
          {
            id: "networking",
            icon: '<circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="19" r="2.5"></circle><circle cx="19" cy="19" r="2.5"></circle><path d="M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5"></path>',
            kicker: "Connectivity",
            title: "Azure Networking & Security",
            lead: "Connect your offices to Azure through encrypted or dedicated links, with security policies applied across the environment.",
            points: [
              "Site-to-site VPN and ExpressRoute private connections",
              "Azure Firewall and network security groups",
              "Microsoft Defender for Cloud posture and threat protection",
              "Private endpoints for databases and storage",
              "Azure Monitor alerts and log collection",
            ],
            licence: {
              label: "Pricing",
              text: "Billed per gateway, firewall and protected resource, plus data usage.",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+networking+and+security&src=Product%3A+Azure+networking+and+security",
              hideUrl: true,
            },
          },
          {
            id: "hybrid",
            icon: '<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.5 3.8 3.8 0 0 1 17.5 16"></path><rect x="9" y="14" width="8" height="6" rx="1"></rect>',
            kicker: "Hybrid Cloud",
            title: "Azure Arc & Azure Local",
            lead: "Manage servers in Azure, your data center and other clouds with one consistent set of tools.",
            points: [
              "Azure Arc brings on-premises servers into Azure management",
              "Optional update, policy and Defender for Cloud services",
              "Azure Local runs selected Azure services on supported on-site hardware",
              "Option to move workloads to Azure gradually",
            ],
            licence: {
              label: "Pricing",
              text: "Azure Arc: no additional charge for core management, with paid add-on services. Azure Local: priced per physical core.",
            },
            enquire: {
              text: "Ask about this service",
              href: "#enq=quote&model=Azure+Arc+and+Azure+Local&src=Product%3A+Azure+Arc+and+Azure+Local",
              hideUrl: true,
            },
          },
        ],
      },
    },
    {
      type: "steps",
      buttons: [
        {
          text: "Cloud migration service",
          icon: "ArrowRight",
          bgButton: "bg-primary",
          dark: true,
          href: "/cloud-migration",
        },
        {
          text: "Plan an Azure migration",
          icon: "",
          bgButton: "bg-white",
          dark: false,
          href: "#enq=migrate&src=Migration%3A+Plan+an+Azure+migration",
          hideUrl: true,
        },
      ],
      data: {
        tag: "Moving to Azure",
        heading: "A Planned Migration\nwith Less Disruption",
        highlightLast: 3,
        subhead:
          "Migration begins with lower-risk workloads, and testing at each stage helps limit disruption to daily operations.",
        data: [
          {
            title: "Assess",
            text: "Azure Migrate maps your servers, dependencies and sizing needs.",
          },
          {
            title: "Design",
            text: "Our architects plan the network, identity, backup and cost model.",
          },
          {
            title: "Pilot",
            text: "A low-risk workload moves first to confirm the design.",
          },
          {
            title: "Migrate",
            text: "Remaining workloads move in groups outside working hours.",
          },
          {
            title: "Optimize",
            text: "Usage data guides server sizing, reservations and savings.",
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Cost control",
        heading: "Azure Spending\nMatched to Actual Usage",
        highlightLast: 4,
        subhead:
          "Oversized or idle servers raise Azure costs, which is why we plan spending during design and review it with you every month.",
        data: [
          {
            kicker: "Reservations",
            title: "1 or 3-Year Terms",
            text: "Committed terms lower the rate for servers in constant use.",
          },
          {
            kicker: "Azure savings plans",
            title: "Flexible Commitment",
            text: "One hourly commitment covers eligible compute across regions.",
          },
          {
            kicker: "Hybrid Benefit",
            title: "Reuse Your Licenses",
            text: "Eligible Windows Server and SQL Server licenses lower Azure costs.",
          },
          {
            kicker: "Reviews",
            title: "Monthly Cost Check",
            text: "Regular checks identify idle resources and oversized servers.",
          },
        ],
        columns: 4,
        buttons: [
          {
            text: "Review my Azure costs",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Cost%3A+Review+my+Azure+costs",
            hideUrl: true,
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Phased Rollout\nToward a Managed Cloud",
        highlightLast: 3,
        subhead:
          "A consistent approach keeps your team informed and helps decision-makers approve the project with confidence.",
        data: [
          {
            title: "Requirements Review",
            text: "We record performance, licensing and data residency needs.",
          },
          {
            title: "Proposal & Estimate",
            text: "One proposal covers architecture, security and monthly cost.",
          },
          {
            title: "Environment Setup",
            text: "Engineers configure subscriptions, networking and monitoring.",
          },
          {
            title: "Handover",
            text: "Your team receives the runbook for the new environment.",
          },
          {
            title: "Ongoing Management",
            text: "Under an AMC or managed IT plan, monitoring, updates and backup checks continue after launch.",
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Azure\nQuestions Answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Does Microsoft Azure have data centers in the UAE?",
        answer:
          "Yes. Azure has two regions in the UAE: UAE North in Dubai, with three availability zones, and its paired region, UAE Central in Abu Dhabi. Access to UAE Central is restricted and mainly supports in-country disaster recovery, which is why production systems normally run in UAE North.",
      },
      {
        question: "Can our data stay in the UAE on Azure?",
        answer:
          "Yes, data in supported Azure services can stay in the UAE when the environment is configured for it. Some global services, such as user sign-in, may store limited data outside the country. During design, we check service locations, replication and backup settings against your data residency requirements and confirm UAE Central access before deployment.",
      },
      {
        question: "How is Azure billed?",
        answer:
          "Azure is billed by usage: compute hours, storage, data transfer and the services you run. Reserved instances and Azure savings plans lower the cost of servers that run all the time, and Azure Hybrid Benefit lets you reuse eligible Windows Server and SQL Server licenses.",
      },
      {
        question: "Should we choose Azure Virtual Desktop or Windows 365?",
        answer:
          "Windows 365 gives each user a dedicated Cloud PC at a fixed monthly price. Azure Virtual Desktop supports pooled or personal desktops, with costs based on eligible user licenses and Azure resource usage. We compare both options against your users' needs before you decide.",
        links: [
          { text: "Windows 365", href: "/microsoft-windows-365-cloud-pc" },
          { text: "Azure Virtual Desktop", href: "/desktop-as-a-service" },
        ],
      },
      {
        question: "Can we keep some servers on-premises?",
        answer:
          "Yes. Azure Arc lets you manage on-premises servers with the same policies and security tools as your cloud servers. If workloads must stay on-site, Azure Local can run selected Azure services on supported hardware in your data center.",
      },
      {
        question: "Do you manage Azure after migration?",
        answer:
          "Yes, under an AMC or managed IT plan. We monitor performance, apply updates, manage backups, make agreed changes and review costs every month. Clients on a GS IT AMC contract receive a 0–10 minute remote response on all priorities.",
        links: [
          { text: "monitor performance", href: "/24-7-it-monitoring-noc-dubai" },
          { text: "GS IT AMC contract", href: "/it-amc-dubai" },
        ],
      },
    ],
    showAllOnMobile: true, // all 6 questions on phones, no "See All" button
  },
  enquiry: {
    // Photo layout: the laptop photo behind the section from 1024px up, the form on a frosted card
    image: "/assets/images/microsoft/azure-cloud-solutions-cta.webp",
    imagePosition: "right center", // the section is taller than the photo: keep the person on the right in view
    tag: "Get started",
    heading: "Plan Your Azure Environment\nwith a Cloud Specialist",
    highlightLast: 4,
    steps: [
      "Tell us about your servers, users and current hosting.",
      "We design the environment and estimate the monthly cost.",
      "You receive a proposal with the architecture, migration plan and quote.",
    ],
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. Explore the Microsoft products we deliver on our Microsoft partner page.`,
      links: [
        {
          text: "Microsoft partner page",
          href: "/microsoft-partner-dubai",
        },
      ],
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "quote",
        label: "New Azure setup",
        title: "Request an Azure quote",
        pickName: "New Azure setup",
        doneName: "new azure setup",
        modelField: "service",
      },
      {
        value: "migrate",
        label: "Migration",
        title: "Plan an Azure migration",
        pickName: "Migration",
        doneName: "migration",
        modelField: "service",
      },
      {
        value: "review",
        label: "Cost review",
        title: "Review your Azure environment",
        pickName: "Cost review",
        doneName: "cost review",
        modelField: "service",
      },
    ],
    fields: [
      {
        name: "service",
        label: "Azure service",
        type: "select",
        show: ["quote", "migrate", "review"],
        full: true,
        empty: "Not sure, help me choose",
        options: [
          "Azure Virtual Machines",
          "Azure Virtual Desktop or Windows 365",
          "Azure Backup and Site Recovery",
          "Azure Files and Storage",
          "Azure networking and security",
          "Azure Arc and Azure Local",
          "Several of these",
        ],
      },
      {
        name: "servers",
        label: "Number of servers",
        type: "select",
        show: ["quote", "migrate", "review"],
        empty: "Select",
        options: ["1 to 5", "6 to 20", "21 to 50", "Over 50", "None yet"],
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: ["quote", "migrate"],
        empty: "Select",
        options: ["Up to 25", "26 to 100", "101 to 300", "Over 300"],
      },
      {
        name: "current_hosting",
        label: "Where workloads run today",
        type: "select",
        show: ["migrate", "review"],
        empty: "Select",
        options: [
          "Own server room",
          "Data center or colocation",
          "Another cloud provider",
          "Already on Azure",
        ],
      },
      {
        name: "data_residency",
        label: "Data must stay in the UAE?",
        type: "select",
        show: ["quote", "migrate"],
        empty: "Select",
        options: ["Yes", "No", "Not sure"],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Applications, data volumes, deadlines, compliance needs",
    page: "azure-cloud-solutions",
    formKey: "service_tabbed_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Submit request",
    sendingText: "Sending…",
    smallText:
      "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText:
      "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request",
  },
  footNote:
    "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies.",
};
