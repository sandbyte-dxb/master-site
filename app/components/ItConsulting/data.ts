// Generated word for word from the design handoff (ai-46 ganesh gsit-managed-it-handoff/pages/it-consulting.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";

const IMG = "/assets/images/it-consulting";
const PATH = "/it-consulting";
const PAGE = `${CANONICAL_SITE}${PATH}`; // page IDs and URLs on the live domain; images stay on SITE
const TITLE = "IT Consulting Services in Dubai | IT Consulting Company | GS IT";
const DESCRIPTION =
  "IT consulting company in Dubai for IT strategy, infrastructure audits, cybersecurity and compliance reviews, cloud planning and virtual CIO advice.";
// Share title and description from the SEO handoff (og: and twitter:)
const SHARE_TITLE = "Plan Your Next IT Decision with GS IT Consulting in Dubai";
const SHARE_DESCRIPTION =
  "Book a free 30-minute call with a senior consultant. GS IT reviews your systems, security and spend, then delivers a prioritized, costed IT roadmap.";
const HERO_ALT = "IT consultant presenting a cloud architecture diagram to a client on a meeting room display"; // share image (og / twitter) and schema caption
const BANNER_ALT = "IT consultant pointing at a computer screen while reviewing plans with two colleagues in a bright office";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GRADIENTS = [
  "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
];

const FAQS = [
  {
    question: "What does an IT consultant do?",
    answer:
      "An IT consultant reviews how your technology supports the business and recommends what to change. With GS IT, that covers IT strategy and roadmaps, infrastructure audits, cybersecurity risk reviews, compliance readiness, cloud and Microsoft 365 planning, disaster recovery planning, business software advice and procurement reviews.",
  },
  {
    question: "What is the difference between IT consulting and IT support?",
    answer:
      "IT support keeps your current systems running and fixes issues as they happen. IT consulting looks ahead: it assesses where your IT stands, identifies risks and opportunities, and plans what to change. Many GS IT clients use both, with consulting setting the direction and support maintaining daily operations.",
  },
  {
    question: "Do you work with SMEs or only large companies?",
    answer:
      "Both, but our engagements are designed for small and mid-sized businesses. A focused assessment typically takes 1 to 3 days, and the recommendations are sized to your budget and team.",
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. The first step is a free discovery call with a senior consultant. We discuss your goals and the decision you are facing, and recommend the right engagement, if you need one at all. There is no obligation.",
  },
  {
    question: "How long does an IT assessment take?",
    answer:
      "A focused assessment typically takes 1 to 3 days of review, depending on the number of users, sites and systems. A full strategy and roadmap engagement usually runs over a few weeks. The timeline is agreed in your proposal before work starts.",
  },
  {
    question: "What does an IT assessment usually find?",
    answer:
      "Common findings include servers and devices missing security updates, backups that have never been tested with a restore, unused or duplicate licenses, accounts without multi-factor authentication, single points of failure in the network or internet connection, and aging hardware with no replacement plan. Each finding is ranked by risk, with the cost and effort to fix it.",
  },
  {
    question: "What do we receive at the end of an engagement?",
    answer:
      "Depending on scope, you receive an IT assessment report with risk-scored findings, a cybersecurity risk register, a quick-win list, a three-year IT roadmap, a budget plan and a review of your providers and contracts. We present the findings to your team and agree the next steps.",
  },
  {
    question: "Are your recommendations independent?",
    answer:
      "Our recommendations are based on your business needs, not on what we sell. Where GS IT holds a partner status with a technology brand we recommend, we tell you upfront, and you are free to buy and implement through any provider.",
  },
  {
    question: "Can GS IT implement the recommendations?",
    answer:
      "Yes. GS IT can deliver the recommended projects and provide ongoing support through its managed IT services. You have one point of contact, backed by specialist teams for IT, AV, ELV and security, with remote support available up to 24/7 depending on your plan. Because the assessment is already complete, support begins with a clear understanding of your systems and priorities.",
  },
  {
    question: "Can you help us comply with UAE PDPL and other regulations?",
    answer:
      "Yes. We carry out gap assessments and readiness reviews against UAE PDPL, the UAE Information Assurance Standard (often referred to as NESA), the DIFC and ADGM data protection rules and ISO 27001, then plan the technical controls needed. We work alongside your legal advisers and auditors, and do not provide legal advice or certification.",
  },
  {
    question: "Do you offer ongoing advisory or virtual CIO services?",
    answer:
      "Yes. In an ongoing advisory engagement, a senior GS IT consultant acts as your virtual CIO, guiding IT priorities, budgets and supplier decisions through regular strategic reviews. You gain senior direction without the cost of a full-time hire.",
  },
  {
    question: "Can you review a proposal from another IT provider?",
    answer:
      "Yes. We review IT proposals, quotes and project plans and tell you what to question, what is missing and where there are better options. There is no obligation to use GS IT for delivery.",
  },
  {
    question: "Do you help with cloud and Microsoft 365 decisions?",
    answer:
      "Yes. We assess which workloads suit Microsoft 365 and Azure, which are better kept on premises, and how to migrate with minimal disruption, including licensing, security and backup.",
    links: [
      { text: "Microsoft 365", href: "/microsoft-365" },
      { text: "Azure", href: "/azure-cloud-solutions" },
    ],
  },
  {
    question: "Which industries do you work with?",
    answer:
      "GS IT advises businesses in real estate, retail, education, government and other sectors across Dubai and the wider UAE. Each engagement takes account of the rules that apply to your sector and location, such as free zone data protection laws or healthcare data requirements.",
  },
  {
    question: "How much does IT consulting cost in Dubai?",
    answer:
      "Cost depends on the scope, the size of your IT environment and the depth of engagement, from a focused assessment to a full roadmap or ongoing advisory. After a free discovery call, you receive a written proposal with a fixed scope and fee.",
  },
];

export const itConsulting: ManagedItPage = {
  slug: "it-consulting",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    ogUrl: PAGE,
    image: `${IMG}/it-consulting-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    imageType: "image/jpeg",
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "IT Consulting · Dubai & UAE",
    heading: "IT Consulting\nServices in Dubai",
    highlightLast: 3,
    description:
      "Plan your technology investments with expert advice from GS IT. Our IT consulting services identify risks, help control costs and give your UAE business a practical roadmap for growth.",
    buttons: [
      { text: "Compare consulting options", href: "#models", outline: false, hideUrl: true },
      { text: "Book a consultation", href: "#get-a-quote", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Guiding technology decisions in the UAE" },
      { value: "Free call", desc: "Speak with a senior consultant" },
      { value: "1 to 3 days", desc: "Typical assessment, sized to your setup" },
      { value: "No lock-in", desc: "Implement with us or any provider you choose" },
    ],
    image: { src: `${IMG}/it-consulting-banner.webp`, alt: BANNER_ALT, width: 3712, height: 1530 },
    mobileImage: { src: `${IMG}/it-consulting-banner-mobile.webp`, alt: BANNER_ALT, width: 900, height: 795 },
    tabletOverlay: true, // tablets keep the desktop photo, as on IT infrastructure
  },
  trustedBy: [
    { src: "/assets/images/clients/tiger-group-logo.svg", alt: "Tiger Group logo" },
    { src: "/assets/images/clients/noon-minutes-logo.svg", alt: "noon Minutes logo" },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    { src: "/assets/images/clients/al-futtaim-logo.svg", alt: "Al-Futtaim logo" },
  ],
  sections: [
    {
      type: "intro",
      id: "overview",
      overview: {
        tag: "Overview",
        heading: "Plan First,\nThen Invest in IT",
        highlightLast: 4,
        paragraphs: [
          {
            text: "As a business grows, its technology often develops through separate decisions made at different times. Servers are purchased for a single project, licenses renew without review, and security improvements or cloud migrations remain incomplete. Over time, this raises costs, increases risk and makes it harder to decide where to invest next.",
          },
          {
            text: "IT consulting brings those decisions into a single strategy. As an IT consultancy in Dubai, GS IT reviews your infrastructure, security, cloud and IT spend against your business goals, and sets out which systems to improve, replace or retain in order of priority. The service supports growing companies without a senior IT leader, as well as IT managers who need an independent assessment to present to their board.",
          },
        ],
        images: [
          { src: `${IMG}/it-roadmap-consultation-dubai-office.webp`, alt: "IT consultant discussing an IT roadmap with a client in an office overlooking the Dubai skyline", width: 1400, height: 903 },
          { src: `${IMG}/consultant-advising-client-it-planning.webp`, alt: "IT consultant advising a business client on IT planning at a meeting table", width: 900, height: 506 },
        ],
      },
      benefits: {
        cardHeading: "h3",
        head: {
          tag: "",
          heading: "What a Clear IT Plan Changes for You",
          highlightLast: 3,
          subhead:
            "Professional guidance helps you avoid unsuitable purchases and preventable outages, and gives your board a reliable basis for IT decisions.",
        },
        cards: [
          {
            icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>",
            title: "Clear Priorities",
            description: "Know which IT projects matter most, and which can wait.",
            gradient: GRADIENTS[0],
          },
          {
            icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>",
            title: "Lower Risk",
            description: "Security, backup and compliance gaps found before they cost you.",
            gradient: GRADIENTS[1],
          },
          {
            icon: "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"></path> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\"></path> <path d=\"M16 11h.01\"></path>",
            title: "Controlled IT Spend",
            description: "Budget directed to the systems and projects that support growth.",
            gradient: GRADIENTS[2],
          },
          {
            icon: "<path d=\"M12 13v8\"></path> <path d=\"M12 3v3\"></path> <path d=\"M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z\"></path>",
            title: "Plans You Can Deliver",
            description: "Costed, scheduled steps with clear priorities and owners.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome",
          title: "Advice from People Who Also Run IT",
          description:
            "GS IT engineers support, monitor and maintain client systems every day, so our recommendations reflect how technology actually performs in UAE offices.",
          badges: ["Senior-led", "Practical", "Execution-ready"],
        },
      },
    },
    {
      type: "iconGrid",
      id: "when-it-helps",
      head: {
        tag: "Common Signs",
        heading: "When to Bring In\nan IT Consultant",
        highlightLast: 3,
        subhead: "Businesses usually call us at one of these moments, when the cost of a wrong decision is highest.",
        variant: "stack",
      },
      items: [
        { icon: "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"></path> <path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></path> <path d=\"M12 17.5v-11\"></path>", title: "IT Costs Keep Rising", text: "Spend increases each year, yet the return is difficult to demonstrate." },
        { icon: "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"></path> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"></path> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"></path> <path d=\"M10 6h4\"></path> <path d=\"M10 10h4\"></path> <path d=\"M10 14h4\"></path> <path d=\"M10 18h4\"></path>", title: "You Are Growing or Expanding", text: "IT must support new offices, larger teams or a merger." },
        { icon: "<rect height=\"4\" rx=\"1\" ry=\"1\" width=\"8\" x=\"8\" y=\"2\"></rect> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path> <path d=\"m9 14 2 2 4-4\"></path>", title: "An Audit Is Coming", text: "Clients, regulators or insurers want evidence of security and data protection." },
        { icon: "<path d=\"M5 22h14\"></path> <path d=\"M5 2h14\"></path> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"></path> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"></path>", title: "Your Setup Is Aging", text: "Servers, networks and devices near end of life need a replacement plan." },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "You Are Weighing the Cloud", text: "Microsoft 365 or Azure needs a clear business case." },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"M12 8v4\"></path> <path d=\"M12 16h.01\"></path>", title: "Following a Security Incident", text: "A phishing attack or breach revealed gaps in security." },
        { icon: "<path d=\"M12 17v4\"></path> <path d=\"m15.2 4.9-.9-.4\"></path> <path d=\"m15.2 7.1-.9.4\"></path> <path d=\"m16.9 3.2-.4-.9\"></path> <path d=\"m16.9 8.8-.4.9\"></path> <path d=\"m19.5 2.3-.4.9\"></path> <path d=\"m19.5 9.7-.4-.9\"></path> <path d=\"m21.7 4.5-.9.4\"></path> <path d=\"m21.7 7.5-.9-.4\"></path> <path d=\"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7\"></path> <path d=\"M8 21h8\"></path> <circle cx=\"18\" cy=\"6\" r=\"3\"></circle>", title: "Choosing a New System", text: "An ERP, CRM or business application affects daily work." },
      ],
      last: { title: "Not sure where to start?", text: "Identify your next steps in a free discovery call.", href: "#get-a-quote" },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "Consulting Services",
        heading: "IT Consulting Services\nfor Every Major Decision",
        highlightLast: 4,
        subhead: "GS IT advises on a single technology decision or a complete review of your IT environment, with clear recommendations to support planning and investment.",
      },
      items: [
        { tag: "Strategy", title: "IT Strategy & Roadmap", description: "Connect IT projects and budgets to your business goals with a three-year plan." },
        { tag: "Assessment", title: "IT Audit & Infrastructure Review", description: "A risk-scored view of your network, servers, devices, backups and licenses." },
        { tag: "Security", title: "Cybersecurity Risk Review", description: "Understand which gaps in protection, access and backups need attention first." },
        { tag: "Compliance", title: "Compliance Readiness", description: "Gap assessments show where you stand against UAE PDPL, the UAE IA Standard and ISO 27001." },
        { tag: "Cloud", title: "Cloud & Microsoft 365 Strategy", description: "Safe migration planning for cloud and on-premises systems." },
        { tag: "Continuity", title: "Backup & Disaster Recovery Planning", description: "Recovery targets and testable continuity plans help limit downtime." },
        { tag: "Software", title: "Business Software Advisory", description: "Compare ERP, CRM and line-of-business systems against clearly defined requirements." },
        { tag: "Procurement", title: "IT Procurement & Contract Review", description: "Sign with confidence after a review of quotes, licenses and provider contracts." },
        {
          tag: "Explore",
          title: "Need day-to-day IT management?",
          description: "Our IT outsourcing services cover ongoing support and administration. Learn more",
          isDarkTag: true,
          href: "/it-outsourcing-dubai",
        },
      ],
      box: {
        title: "How Your Engagement Is Scoped",
        text: "Before any work starts, we agree in writing:",
        checks: [
          "The business questions to answer",
          "Systems, sites and users in scope",
          "Who we interview, from leadership to users",
          "Security and compliance requirements",
          "Deliverables and presentation format",
          "Timeline and key dates",
          "Fixed fee for the agreed scope",
        ],
      },
      cta: {
        title: "Advice Only, or Advice & Delivery",
        text: "Take the report to your own team or another provider, or ask GS IT to implement it. The choice stays yours.",
        button: { text: "Book a discovery call", href: "#get-a-quote" },
      },
    },
    {
      type: "tiers",
      id: "models",
      data: {
        header: {
          tag: "Engagement Options",
          heading: "Expert IT Guidance\nScoped to Your Needs",
          highlightLast: 4,
          subhead:
            "Choose the depth of engagement that fits the decision in front of you. A senior consultant leads each option and puts the recommendations in writing.",
        },
        topBanner: {
          icon: "<circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
          time: "3 options",
          description: "Focused assessment · Full strategy and roadmap · Ongoing advisory",
        },
        labels: { metric: "Typical length", approach: "What's included" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Immediate Priorities",
            title: "Focused IT Assessment",
            description: "Best when you need a clear picture fast, before a budget, audit or renewal.",
            onsiteSupportTime: "1 to 3 days",
            resolutionApproachTitle: "Health Check & Risk Report",
            resolutionApproachDesc: "Infrastructure, security and licenses reviewed, with findings ranked by risk and quick wins listed.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Long-Term Planning",
            title: "Full IT Strategy",
            description: "Best for planning the next three years of IT spend and projects.",
            onsiteSupportTime: "Weeks",
            resolutionApproachTitle: "Costed, Prioritized Roadmap",
            resolutionApproachDesc: "Assessment, leadership interviews and a roadmap with budget, timeline and options, presented to your team.",
          },
          {
            id: "low-priority",
            priorityLabel: "Ongoing Guidance",
            title: "Advisory & Virtual CIO",
            description: "Best for growing firms that need senior IT guidance without a full-time hire.",
            onsiteSupportTime: "Monthly",
            metricLabel: "Engagement type",
            resolutionApproachTitle: "Regular Strategic Reviews",
            resolutionApproachDesc: "Planning sessions, budget input, project oversight and a second opinion on proposals as decisions come up.",
          },
        ],
        disclaimer: "Scope, timeline and fee are agreed in writing before work starts. Want GS IT to deliver the plan as well? See",
        disclaimerLinks: [
          { text: "IT Outsourcing", href: "/it-outsourcing-dubai", after: " and" },
          { text: "IT AMC", href: "/it-amc-dubai", after: "." },
        ],
      },
      cta: {
        title: "Not sure which option fits?",
        text: "Tell us the decision you are facing. On a free discovery call we will recommend the smallest engagement that answers it.",
        button: { text: "Book a discovery call", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-it-works",
      head: {
        tag: "How It Works",
        heading: "From First Call\nto Final Roadmap",
        highlightLast: 3,
        subhead: "A clear process keeps your team informed about what comes next and what you will receive at each stage.",
        variant: "stackRule",
      },
      items: [
        { title: "Discovery Call", text: "A free call with a senior consultant to understand your goals and the decision ahead." },
        { title: "Scope & Proposal", text: "A short written proposal with questions to answer, deliverables, timeline and fee." },
        { title: "Assessment", text: "On-site and remote review of systems, security and costs, in 1 to 3 days for a focused assessment." },
        { title: "Interviews", text: "Conversations with leadership and key users to understand how your business works." },
        { title: "Findings & Roadmap", text: "Risks ranked and options compared, with a costed roadmap where your scope includes one." },
        { title: "Presentation & Next Steps", text: "We walk your team through the findings and agree what happens first." },
      ],
      box: {
        title: "Already have a proposal?",
        text: "Ask for a second opinion. Our consultants check another provider's proposal for scope, pricing and risk before you commit.",
        button: { text: "Request a review", href: "#get-a-quote" },
        checks: [
          "Scope and pricing checked against your needs.",
          "Risks and missing items flagged.",
          "Alternatives suggested where they make sense.",
          "Free to proceed with any provider.",
        ],
      },
    },
    {
      type: "checklists",
      id: "deliverables",
      head: {
        tag: "What We Deliver",
        heading: "What You Receive",
        highlightLast: 1,
        subhead: "Clear reports and plans give business owners and IT teams the information they need to approve budgets and act on priorities.",
      },
      fit: {
        listHeading: "h3",
        business: {
          title: "From an Assessment",
          items: [
            { title: "IT Assessment Report", description: "Findings across infrastructure, security and licenses, with risk level, cost and effort." },
            { title: "Cybersecurity Risk Register", description: "Each risk with its likelihood, impact and recommended fix." },
            { title: "Quick-Win List", description: "Low-cost changes you can make straight away." },
          ],
        },
        challenges: {
          title: "From a Strategy Engagement",
          type: "check",
          items: [
            { title: "IT Roadmap", description: "Projects sequenced over three years, with dependencies and options." },
            { title: "Budget Plan", description: "Capital and running costs by year, so finance can plan ahead." },
            { title: "Provider & Contract Review", description: "Licenses, support contracts and renewals checked for value." },
          ],
        },
        note: {
          title: "Your Report Is Yours to Use",
          description:
            "The report gives your in-house team or chosen provider clear guidance to carry out the recommendations.",
        },
      },
    },
    {
      type: "comparison",
      id: "comparison",
      footerHeading: "h3",
      data: {
        header: {
          tag: "The Difference",
          heading: "Large Consultancy\nor GS IT Consulting?",
          highlightLast: 4,
          subhead:
            "Large advisory firms are built for enterprise-wide programs. Most growing businesses need practical answers from people who know how the technology runs.",
        },
        columns: ["ASPECT", "LARGE CONSULTANCY", "GS IT Consulting"],
        badge: "Practical",
        highlight: { title: "GS IT Consulting", sub: "Senior advice, ready to execute" },
        ariaLabel: "Large consultancy and GS IT consulting comparison",
        rows: [
          { id: "built-for", coverageArea: "Built for", typicalITAMC: { status: "count", text: "Enterprise-wide transformation programs" }, gsIt360: { status: "covered", text: "SME and mid-market IT decisions" } },
          { id: "who", coverageArea: "Who you work with", typicalITAMC: { status: "count", text: "Large project teams" }, gsIt360: { status: "covered", text: "A small senior team you speak to directly" } },
          { id: "output", coverageArea: "Output", typicalITAMC: { status: "count", text: "Strategy and governance reports" }, gsIt360: { status: "covered", text: "Costed, prioritized roadmap in plain language" } },
          { id: "depth", coverageArea: "Hands-on depth", typicalITAMC: { status: "count", text: "Varies by engagement" }, gsIt360: { status: "covered", text: "Backed by certified specialist engineers" } },
          { id: "implementation", coverageArea: "Implementation", typicalITAMC: { status: "not-covered", text: "Often handed to another provider" }, gsIt360: { status: "covered", text: "Optional delivery by GS IT" } },
          { id: "size", coverageArea: "Engagement size", typicalITAMC: { status: "count", text: "Sized for large budgets and timelines" }, gsIt360: { status: "covered", text: "From a focused assessment of 1 to 3 days" } },
          { id: "local", coverageArea: "Local context", typicalITAMC: { status: "count", text: "Global frameworks applied locally" }, gsIt360: { status: "covered", text: "UAE regulations and Dubai office setups" } },
          { id: "after", coverageArea: "After the report", typicalITAMC: { status: "count", text: "New engagement for follow-up" }, gsIt360: { status: "covered", text: "Optional ongoing advisory and reviews" } },
        ],
        footers: {
          left: {
            title: "Large Consultancy: Enterprise Scale",
            description: "The right choice for organization-wide transformation, group-level regulatory audits and board-level programs.",
          },
          right: {
            title: "GS IT: Practical & Execution-Ready",
            description: "Suited to growing businesses that want direct answers from senior consultants and a plan their team can deliver.",
          },
        },
      },
    },
    {
      type: "team",
      id: "why-gs-it",
      head: {
        tag: "Why Choose GS IT",
        heading: "Advice Grounded in\nDay-to-Day IT Operations",
        highlightLast: 3,
        subhead: `GS IT has supported UAE businesses for ${portfolioData.years}+ years. Our consultants draw on 100+ certified engineers across specialist IT, AV, ELV and security teams, which keeps recommendations practical to deliver.`,
      },
      // Icons are Lucide names matching the handoff's inline SVGs
      teams: [
        { id: "senior-led", title: "Senior-Led Engagements", description: "Experienced consultants stay involved from discovery to presentation.", icon: "UserCheck" },
        { id: "needs-first", title: "Needs Before Products", description: "Recommendations based on your goals, with any partner status disclosed upfront.", icon: "Scale" },
        { id: "every-layer", title: "IT, AV, ELV & Security", description: "AV, ELV and physical security specialists join the review when your scope requires them.", icon: "Layers" },
        { id: "uae-context", title: "UAE Regulatory Context", description: "Familiar with UAE PDPL, the UAE IA Standard and free zone data rules.", icon: "Landmark" },
        { id: "costed", title: "Costed, Sequenced Advice", description: "Every recommendation comes with cost, effort and order, not generic best practice.", icon: "ListChecks" },
        { id: "delivery", title: "Delivery When You Need It", description: "GS IT can implement, support and monitor what we recommend.", icon: "Handshake" },
      ],
      accreditation: {
        title: "Key Accreditations",
        subtitle: "GS IT partner accreditations and engineer certifications across cloud, security and networking platforms.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: { tag: "Client Reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Put Your Plan\nInto Action",
        highlightLast: 2,
        subhead: "GS IT can take your roadmap forward through project delivery, ongoing support and specialist services.",
      },
      items: [
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>", title: "24/7 IT Monitoring (NOC)", href: "/24-7-it-monitoring-noc-dubai" },
        { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "On-Call & 24/7 IT Support", href: "/oncall-it-support-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <polyline points=\"16 11 18 13 22 9\"></polyline>", title: "Resident & On-Site Engineers", href: "/resident-it-engineer-amc" },
        { icon: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"></path> <path d=\"M15 18H9\"></path> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"></path> <circle cx=\"17\" cy=\"18\" r=\"2\"></circle> <circle cx=\"7\" cy=\"18\" r=\"2\"></circle>", title: "IT Relocation", href: "/it-relocation" },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>", title: "Cybersecurity Solutions", href: "/cyber-security-solutions-dubai" },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "Cloud Solutions", href: "/cloud-and-ai-solutions" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: { tag: "FAQs", heading: "Questions About IT Consulting", highlightLast: 0, subhead: "" },
      items: FAQS,
    },
    {
      type: "callback",
      id: "get-a-quote",
      image: `${IMG}/it-consulting-cta.jpg`, // 3712×1530
      imageRatio: 0.41,
      mobileImage: `${IMG}/it-consulting-cta-mobile.jpg`, // 900×752, cropped to the two people
      mobileImageRatio: 0.84,
      imageAlt: "IT consultant reviewing a plan on a tablet with a colleague in an office with code on the monitors",
      tag: "Get Started",
      heading: "Discuss Your Next IT Decision\nwith a GS IT Consultant",
      highlightLast: 5,
      text: "Free discovery call · Senior consultant · No obligation",
      // button: { text: "Book a free strategy session", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us about your business and the IT decision you are facing.",
        submitText: "Submit request",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
          { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
          { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
          { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
          {
            name: "requirement",
            label: "Requirement details",
            type: "textarea",
            rows: 4,
            placeholder: "Number of users and sites, your current IT setup, and the decision or problem you want advice on",
          },
        ],
      },
    },
  ],
  // The ProfessionalService block is printed site-wide by the shared layout (BusinessJsonLd)
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "IT Consulting", item: PAGE },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      url: PAGE,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
