// Text follows the edited handoff business-continuity-disaster-recovery-edited.html.
// Head tags and JSON-LD: this page's own SEO file, ./seo.ts
// Images: public/assets/images/business-continuity-disaster-recovery-dubai. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
const SLUG = "business-continuity-disaster-recovery-dubai";
const IMG = `/assets/images/${SLUG}`;
const NAME = "Business Continuity & Disaster Recovery";
const HERO_ALT =
  "IT team reviewing recovery dashboards in a modern office meeting room";
const FORM = "#get-in-touch";
// Form tabs: each service CTA opens the form on its own tab
const TABS = [
  {
    value: "bcp",
    label: "Business Continuity Planning (BCP)",
    title: "Get a Business Continuity & Disaster Recovery Assessment",
  },
  {
    value: "disaster-recovery",
    label: "Disaster Recovery",
    title: "Get a Business Continuity & Disaster Recovery Assessment",
  },
  {
    value: "draas",
    label: "Disaster Recovery as a Service (DRaaS)",
    title: "Get a Business Continuity & Disaster Recovery Assessment",
  },
];

// No matching lucide icon: shield with two lines, and three linked nodes
const POLICY_ICON =
  '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';
const NETWORK_ICON =
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5"/>';

// "How BCDR helps:" line with its bold phrase
const plan = (bold: string, rest: string) => ({
  label: "How BCDR helps:",
  text: { text: `${bold}${rest}`, links: [{ text: bold }] },
});

export const businessContinuityDisasterRecovery: CyberSolutionContent = {
  slug: SLUG,
  pageName: NAME, // page name sent with the enquiry form
  hero: {
    tag: "BCP & DRaaS Services · Dubai & UAE",
    heading:
      "Business Continuity & Disaster Recovery\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Server failures, cyberattacks and outages can interrupt any business. GS IT provides business continuity and disaster recovery solutions across the UAE that prepare your teams to respond and set clear recovery targets for your critical systems.",
    buttons: [
      { text: "Explore our services", href: "#offer", hideUrl: true, outline: false },
      { text: "Get a BCDR assessment", href: FORM, hideUrl: true, outline: true },
    ],
    // "\n" in desc: line break from 1280px up; smaller screens show it as a space
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "IT & security services\nacross the UAE",
      },
      {
        value: "BCP + DR",
        desc: "Continuity planning &\nIT recovery",
      },
      { value: "RTO & RPO", desc: "Agreed for every\ncritical function" },
      { value: "Tested", desc: "Recovery tests &\ncontinuity exercises" },
    ],
    image: {
      src: `${IMG}/bcdr-hero.webp`,
      alt: HERO_ALT,
      width: 1672,
      height: 941,
    },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/business-continuity-disaster-recovery-dubai/
    mobbanner: `/assets/images/business-continuity-disaster-recovery-dubai/mobile-bnr.webp`,
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "Overview",
        heading: "Plan Ahead, Recover Faster",
        highlightLast: 2,
        subhead:
          "GS IT’s business continuity and disaster recovery (BCDR) solutions help keep your critical operations running during a disruption while your IT systems, applications and data are restored.",
      },
      card: {
        icon: "ShieldCheck",
        title: "One Plan for People,",
        muted: "Processes & IT Systems",
        text: "Business continuity covers people, processes and essential business functions, while disaster recovery covers technology and IT infrastructure. GS IT brings both together through assessment, planning, implementation and ongoing recovery support.",
        link: { text: "Get a BCDR assessment", href: FORM, hideUrl: true },
      },
      caption: "How we deliver",
      steps: [
        {
          icon: "Search",
          meta: "Step 1",
          title: "Assess & Analyze Business Impact",
          text: "We review your operations, IT infrastructure and risks, then identify critical functions, their dependencies and the likely cost of downtime.",
        },
        {
          icon: "Target",
          meta: "Step 2",
          title: "Define Recovery Objectives",
          text: "GS IT works with your team to set RTO and RPO targets for each critical business function and IT workload.",
        },
        {
          icon: "UserCheck",
          meta: "Step 3",
          title: "Design, Implement & Document",
          text: "We build continuity procedures and the disaster recovery setup, document every step and assign responsibilities.",
        },
        {
          icon: "RefreshCw",
          meta: "Step 4",
          title: "Test & Review",
          text: "Continuity exercises and recovery tests show how well the plan performs, and our team closes any gaps they reveal.",
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      highlight: -1,
      head: {
        tag: "Understanding your recovery needs",
        heading: "Business Continuity vs. Disaster\nRecovery vs. Backup",
        highlightLast: 3,
        subhead:
          "Backup, disaster recovery and business continuity are often confused, although each has a separate purpose. Backup keeps copies of your data, disaster recovery restores your IT systems, and business continuity keeps essential operations running during the recovery.",
      },
      caption: "Aspect",
      label: "Business continuity, disaster recovery and backup compared",
      columns: [
        { label: "Backup" },
        { label: "Disaster Recovery" },
        { label: "Business Continuity" },
      ],
      rows: [
        {
          label: "Main Purpose",
          values: [
            { text: "Keep recoverable copies of data" },
            { text: "Restore IT systems and services" },
            { text: "Keep essential business operations running" },
          ],
        },
        {
          label: "Scope",
          values: [
            { text: "Files, databases and workloads" },
            { text: "Servers, applications and infrastructure" },
            { text: "People, processes, suppliers and communication" },
          ],
        },
        {
          label: "Focus",
          values: [
            { text: "Data protection and restore" },
            { text: "Technology recovery" },
            { text: "Operational continuity" },
          ],
        },
        {
          label: "Recovery Targets",
          values: [
            { text: "RPO and RTO for data restores" },
            { text: "Agreed RTO and RPO" },
            { text: "Recovery time targets for critical functions" },
          ],
        },
        {
          label: "Typical Activities",
          values: [
            { text: "Scheduled backups and restore tests" },
            { text: "Replication, recovery and failover testing" },
            {
              text: "Business impact analysis, continuity planning and exercises",
            },
          ],
        },
      ],
      overlap: {
        title: "A Complete Resilience Strategy Usually Needs All Three",
        items: [
          {
            text: "Backup provides recoverable copies of your data through our managed backup services",
            links: [
              { text: "managed backup services", href: "/backup-as-a-service" },
            ],
          },
          "Disaster recovery gives you a tested way to restore IT services",
          "Business continuity sets out how essential work continues during recovery",
          "Regular testing and review keep all three aligned as your systems change",
        ],
      },
    },
    {
      id: "problem",
      type: "risks",
      head: {
        tag: "Why business continuity matters",
        heading: "Is Your Business Ready for\nan Unexpected Disruption?",
        highlightLast: 3,
        subhead:
          "Most disruptions happen without warning. A clear continuity and recovery plan helps your business limit downtime, protect its data and respond in an organized way.",
      },
      items: [
        {
          icon: "Server",
          title: "Unexpected IT Downtime",
          text: "A server, application or network failure can cut off access to the systems your team relies on every day.",
          fix: plan(
            "less downtime",
            ", because recovery priorities and procedures are set before you need them.",
          ),
        },
        {
          icon: "FileText",
          title: "No Recovery Plan",
          text: "Without written recovery steps, valuable time is lost deciding which systems to restore and in what order.",
          fix: plan(
            "a faster, more organized response",
            ", with responsibilities and recovery steps agreed in advance.",
          ),
        },
        {
          icon: "Database",
          title: "Data Loss",
          text: "Accidental deletion, corrupted systems or a cyberattack can leave important business data lost or inaccessible.",
          fix: plan(
            "better data recovery",
            ", with critical business information backed up and recoverable.",
          ),
        },
        {
          icon: "Users",
          title: "Unclear Responsibilities",
          text: "When recovery roles are not clearly defined, the response slows down and mistakes become more likely.",
          fix: plan(
            "clear roles",
            ", so employees and response teams know what they are responsible for.",
          ),
        },
        {
          icon: "TriangleAlert",
          title: "Operational Disruption",
          text: "Staff, customers, suppliers and day-to-day processes all feel the impact when critical services go down.",
          fix: plan(
            "stronger resilience",
            " against infrastructure failures, cyber incidents and other unexpected events.",
          ),
        },
        {
          icon: "Clock",
          title: "Recovery Uncertainty",
          text: "Without agreed recovery targets and testing, you can’t say how long recovery will take or how much data could be lost.",
          fix: plan(
            "clear evidence of readiness",
            ", with documented RTO and RPO targets and recovery test records.",
          ),
        },
      ],
    },
    {
      id: "offer",
      type: "services",
      head: {
        tag: "Our services",
        heading: "Business Continuity & Disaster\nRecovery Services We Provide",
        highlightLast: 4,
        subhead:
          "Our services help your business maintain essential operations during a disruption and restore IT systems in the right order, with managed recovery available through DRaaS.",
      },
      items: [
        {
          image: {
            src: `${IMG}/bcdr-bcp.webp`,
            alt: "Business team reviewing a continuity plan in a meeting",
            width: 682,
            height: 439,
          },
          title: "Business Continuity Planning (BCP) Services",
          paragraphs: [
            "A business continuity plan gives your team clear steps for maintaining essential operations during a disruption. We identify your critical business functions, assess operational risks and document the procedures to follow.",
          ],
          button: {
            text: "Discuss your business continuity requirements",
            shortText: "Get a consultation",
            href: enquiryHref("bcp"),
            hideUrl: true,
          },
          list: [
            {
              title: "Business Impact Analysis (BIA)",
              text: "Find out which business functions matter most, what they depend on and what an interruption would cost. This sets your recovery priorities.",
            },
            {
              title: "Risk Assessment & Gap Analysis",
              text: "Review likely disruption scenarios and your current safeguards, and pinpoint where extra continuity measures are needed.",
            },
            {
              title: "Business Continuity Strategy & Policy",
              text: "Document your continuity strategy, policy, roles and escalation steps, shaped around how your business operates.",
            },
            {
              title: "Crisis Communication Planning",
              text: "Define who communicates with employees, stakeholders and partners during a disruption, what they share and when.",
            },
            {
              title: "Business Continuity Management & Review",
              text: "Keep the plan current with regular reviews, governance and continuity exercises as your business changes.",
            },
          ],
        },
        {
          image: {
            // src: `${IMG}/bcdr-dr-cloud.webp`,
            src: `${IMG}/bcdr-cloud-backup.webp`,
            alt: "Laptop showing a cloud backup in progress beside a server with a security shield",
            width: 1448,
            height: 1086,
          },
          title: "Disaster Recovery Solutions",
          paragraphs: [
            "Disaster recovery restores your critical IT systems, applications and data after an infrastructure failure, cyber incident or other disruption. GS IT designs and implements recovery across on-premises, cloud and hybrid environments.",
          ],
          button: {
            text: "Plan your disaster recovery",
            shortText: "Get a consultation",
            href: enquiryHref("disaster-recovery"),
            hideUrl: true,
          },
          list: [
            {
              title: "Cloud & Hybrid Disaster Recovery",
              text: "Plan recovery for critical workloads across on-premises and cloud environments, with the right secondary infrastructure in place.",
            },
            {
              title: "System & Application Recovery",
              text: "Set recovery priorities and procedures for business-critical servers, applications, databases and workloads.",
            },
            {
              title: "Network & Identity Recovery",
              text: "Plan how connectivity, directory and sign-in services are restored first, so staff can reach recovered systems.",
            },
            {
              title: "Ransomware Recovery Planning",
              text: "Prepare recovery steps that use protected backup copies and, where the chosen solution supports it, isolated environments to restore systems safely.",
            },
            {
              title: "Failover & Failback Planning",
              text: "Define how critical workloads move to a recovery environment and how they return to the primary environment once it is stable.",
            },
          ],
        },
        {
          image: {
            src: `${IMG}/bcdr-draas.webp`,
            alt: "Managed cloud service connecting business devices and applications",
            width: 1000,
            height: 737,
          },
          title: "Disaster Recovery as a Service (DRaaS)",
          paragraphs: [
            "DRaaS provides disaster recovery as a managed service, covering replication, monitoring, testing and failback support without the need to run your own secondary site.",
          ],
          note: {
            label: "Best for:",
            text: "Businesses that want a managed approach to IT disaster recovery, especially those with limited in-house recovery infrastructure or staff.",
          },
          button: {
            text: "Get a DRaaS consultation",
            shortText: "Get a consultation",
            href: enquiryHref("draas"),
            hideUrl: true,
          },
          checks: [
            "Recovery environment planning & setup",
            "Workload replication",
            "Recovery runbooks",
            "Replication monitoring & alerts",
            "Scheduled recovery & failover testing",
            "Failback planning & support",
          ],
        },
      ],
    },
    {
      id: "technology",
      type: "partners",
      columns: 2,
      head: {
        tag: "Technology partners",
        heading: "Recovery Technology\nWe Work With",
        highlightLast: 3,
        subhead: "",
      },
      logos: [
        {
          src: "/assets/images/technology-partners/logos/acronis.webp",
          alt: "Acronis logo",
          width: 350,
          height: 72,
          href: "/acronis-advanced-backup",
        },
        {
          src: "/assets/images/technology-partners/logos/veeam.webp",
          alt: "Veeam logo",
          width: 350,
          height: 106,
          href: "/veeam-partner-dubai",
        },
      ],
    },
    {
      id: "options",
      type: "compare",
      head: {
        tag: "Service options",
        heading:
          "Choose the Right Business Continuity\n& Disaster Recovery Service",
        highlightLast: 5,
        subhead:
          "We scope each engagement around your current IT environment, operational priorities and recovery goals.",
      },
      caption: "Comparison",
      label:
        "Business continuity and disaster recovery service options compared",
      columns: [
        { label: "Complete BCDR Program", badge: "Widest scope" },
        { label: "BCP Consulting" },
        { label: "Managed Disaster Recovery (DRaaS)" },
      ],
      rows: [
        {
          label: "Best For",
          values: [
            {
              text: "Businesses that want continuity and IT recovery managed as one program",
            },
            {
              text: "Businesses that need a structured business continuity plan",
            },
            {
              text: "Businesses that want IT recovery planned, tested and managed for them",
            },
          ],
        },
        {
          label: "Scope Can Include",
          values: [
            {
              text: "Everything in BCP Consulting and Managed Disaster Recovery, delivered as one program with ongoing review",
            },
            {
              text: "Business impact analysis, risk assessment, continuity strategy and policy, roles and communication, continuity exercises",
            },
            {
              text: "DR architecture, recovery environment setup, replication, recovery runbooks, RTO and RPO definition, recovery testing, monitoring and failback support",
            },
          ],
        },
        {
          label: "Key Deliverables",
          values: [
            {
              text: "Integrated BCDR plan, BIA report, recovery procedures, agreed test records",
            },
            {
              text: "Business continuity plan, BIA report, agreed test records",
            },
            {
              text: "Disaster recovery plan, recovery procedures, agreed test records",
            },
          ],
        },
      ],
      overlap: {
        title: "What Drives the Cost of a BCDR Engagement",
        items: [
          "Number of business functions & IT workloads in scope",
          "Your RTO & RPO targets",
          "Recovery infrastructure: on-premises, cloud or hybrid",
          "How much ongoing management you need",
        ],
      },
    },
    {
      id: "who",
      type: "audience",
      head: {
        tag: "Who it’s for",
        heading: "Business Continuity Services\nfor Businesses of Every Size",
        highlightLast: 5,
        subhead:
          "The right BCDR scope depends on the size of your business, the way its sites and systems are connected and any regulations it must meet.",
      },
      items: [
        {
          dark: true,
          icon: "Users",
          title: "SMEs",
          text: "Start with the functions and systems you rely on most.",
        },
        {
          icon: NETWORK_ICON,
          title: "Multi-Site Businesses",
          text: "Coordinate recovery across branches and the systems they share.",
        },
        {
          icon: "Cloud",
          title: "Cloud & Hybrid IT",
          text: "Protect workloads that run on your own servers and in the cloud.",
        },
        {
          icon: POLICY_ICON,
          title: "Regulated Organizations",
          text: "Prepare for the continuity obligations that apply to your sector.",
        },
        {
          icon: "UserCheck",
          title: "Lean IT Teams",
          text: "Hand over day-to-day recovery management through DRaaS.",
        },
      ],
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Recovery capabilities",
        heading: "Key Capabilities of Our\nBCDR Solutions",
        highlightLast: 2,
        subhead:
          "Planning, recovery technology and clear documentation work together to prepare your team for a disruption and support a controlled recovery.",
      },
      items: [
        {
          icon: "Clock",
          title: "Recovery Time Objective (RTO)",
          text: "The target time to restore a system or business function after an interruption.",
        },
        {
          icon: "Database",
          title: "Recovery Point Objective (RPO)",
          text: "The maximum acceptable data loss, measured in time, for each workload or business function.",
        },
        {
          icon: "Cloud",
          title: "Cloud & Hybrid Recovery",
          text: "Recovery environments planned for on-premises, cloud and hybrid workloads.",
        },
        {
          icon: "Copy",
          title: "Workload Replication",
          text: "Recovery copies of selected systems and workloads, refreshed to match your agreed RPO.",
        },
        {
          icon: "RefreshCw",
          title: "Failover & Failback Procedures",
          text: "Written steps for switching to the recovery environment and returning to normal operations.",
        },
        {
          icon: "Database",
          title: "Protected Backup Integration",
          text: "Protected backup copies connected to your wider disaster recovery strategy.",
        },
        {
          icon: "CircleCheck",
          title: "Recovery Testing & Validation",
          text: "Tests that find gaps and check your agreed recovery targets can be met.",
        },
        {
          icon: "Phone",
          title: "Crisis Communication & Escalation",
          text: "Clear responsibilities and communication steps for handling a disruption.",
        },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Your IT recovery partner",
        heading:
          "Why Choose GS IT for Business\nContinuity & Disaster Recovery in Dubai?",
        highlightLast: 5,
        subhead:
          "Effective BCDR involves more than backup software, which is why GS IT brings operational planning and technical recovery together.",
      },
      items: [
        {
          dark: true,
          icon: "Target",
          title: "Business-Focused Planning",
          text: "We identify critical functions and dependencies before recommending technology.",
        },
        {
          icon: "Search",
          title: "Assessment-Based Approach",
          text: "Recommendations based on your existing IT environment, risks and recovery needs.",
        },
        {
          icon: "Clock",
          title: "Defined Recovery Objectives",
          text: "RTO and RPO targets that match the priority of each function and workload.",
        },
        {
          icon: "Cloud",
          title: "On-Premises, Cloud & Hybrid",
          text: "Recovery planned around the infrastructure and technologies you already use.",
        },
        {
          icon: "RefreshCw",
          title: "Testing & Review",
          text: "Documented procedures and agreed testing uncover gaps before a real incident does.",
        },
        {
          icon: "Link",
          title: "One IT Partner",
          text: "Continuity and recovery connected with managed IT, cloud, cybersecurity and Backup as a Service.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Not Sure Which Service\nYou Need?",
      highlightLast: 2,
      text: "Describe your operations and current IT setup, and GS IT will recommend the services that fit your priorities.",
      button: { text: "Talk to GS IT", href: FORM, hideUrl: true },
      image: `${IMG}/bcdr-office-discussion.webp`,
      imageAlt: "Colleagues discussing work together at office computers",
      checks: [
        "Business impact & risk review",
        "Realistic RTO & RPO targets",
        "Recovery strategy for your environment",
        "Clear scope & quotation",
      ],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead:
          "Backup, data loss prevention and encryption strengthen your recovery plan by protecting the information your business depends on.",
      },
      items: [
        {
          href: "/backup-as-a-service",
          image: `${IMG}/baas-related.webp`,
          title: "Backup as a Service",
          text: "Managed, monitored backups with tested restores.",
        },
        {
          href: "/dlp-solutions",
          image: `${IMG}/dlp-related.webp`,
          title: "Data Loss Prevention (DLP)",
          text: "Stop sensitive data from leaving the business.",
        },
        {
          href: "/device-encryption",
          image: `${IMG}/encryption-related.webp`,
          title: "Device & Data Encryption",
          text: "Keep data on lost or stolen devices unreadable.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 6,
      head: {
        tag: "FAQs",
        heading: "Business Continuity & Disaster\nRecovery FAQs",
        highlightLast: 2,
        subhead: "",
        contact: true,
      },
      items: [
        {
          question:
            "What is the difference between a business continuity plan and a disaster recovery plan?",
          answer:
            "A business continuity plan keeps essential business operations running during a disruption. A disaster recovery plan restores IT systems, applications and data. Together, they help a business prepare for and recover from unexpected incidents.",
        },
        {
          question:
            "What do business continuity and disaster recovery services include?",
          answer:
            "They typically include business impact analysis, risk assessment, continuity planning, disaster recovery architecture, RTO and RPO definition, recovery procedures and testing. The exact scope depends on your business and IT requirements.",
        },
        {
          question: "What is Disaster Recovery as a Service (DRaaS)?",
          answer:
            "DRaaS is a managed form of IT disaster recovery. Selected workloads are replicated to a recovery environment run by a service provider, so you don’t need to operate your own secondary recovery infrastructure.",
        },
        {
          question:
            "What is the difference between backup and disaster recovery?",
          answer:
            "Backup makes copies of your data so it can be restored. Disaster recovery uses planned procedures and recovery infrastructure to bring IT systems and services back after an incident. Backup is an important part of most disaster recovery strategies, but on its own it is not a recovery plan.",
          links: [{ text: "copies of your data", href: "/backup-as-a-service" }],
        },
        {
          question: "What are RTO and RPO in disaster recovery?",
          answer:
            "RTO (Recovery Time Objective) is the target time to restore a system or business function. RPO (Recovery Point Objective) is the maximum acceptable data loss, measured in time. Both are set according to your business priorities and technical requirements.",
        },
        {
          question:
            "Can disaster recovery help a business recover from ransomware?",
          answer:
            "Yes. A disaster recovery strategy supports ransomware recovery through protected backups, tested recovery procedures and, where the chosen solution supports them, isolated restore environments. It does not prevent an attack, and it cannot guarantee that every affected system will be restored.",
        },
        {
          question:
            "How much do business continuity and disaster recovery services cost in Dubai?",
          answer:
            "There is no fixed price, because each project differs in the functions and workloads included, the recovery targets, the type of recovery infrastructure and the level of ongoing management. GS IT assesses your requirements and then prepares a clear scope and quotation.",
        },
        {
          question:
            "How long does it take to implement a disaster recovery solution?",
          answer:
            "It depends on your IT environment, the number of workloads, the recovery architecture and testing needs. We confirm a timeline once we have assessed the systems and services that need protection.",
        },
        {
          question: "How often should a BCDR plan be tested?",
          answer:
            "A BCDR plan should be tested at least once a year and again after any significant change. Critical systems, regulatory requirements or frequent IT changes may call for more regular recovery tests.",
        },
        {
          question:
            "Does GS IT provide business continuity and disaster recovery for SMEs?",
          answer:
            "Yes. GS IT provides business continuity and disaster recovery for small and medium-sized businesses as well as larger organizations. An SME can begin with a smaller scope, such as a business impact analysis or recovery planning for a few key systems, and extend it over time.",
        },
        {
          question:
            "Can GS IT create a disaster recovery plan for our existing IT infrastructure?",
          answer:
            "Yes. We build disaster recovery plans around existing on-premises, cloud and hybrid environments. The scope depends on your current infrastructure, critical workloads, backup setup and recovery objectives.",
          links: [{ text: "cloud and hybrid environments", href: "/cloud-and-ai-solutions" }],
        },
        {
          question:
            "Is business continuity planning mandatory for businesses in the UAE?",
          answer:
            "It depends on your sector, the regulations that apply to you and the authorities you report to. Some regulated organizations have specific continuity and recovery obligations. Check which requirements apply to your business and get appropriate compliance advice.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "BCDR assessment",
    heading: "Prepare Your Business\nfor the Unexpected",
    highlightLast: 3,
    text: "A disruption affects more than your IT systems. It can stop operations, delay services and weaken customer confidence. Work with GS IT to assess your continuity and recovery needs and build a practical plan for your business.",
    contacts: [
      {
        label: "Call us",
        text: contactData.phone,
        href: contactData.phoneHref,
      },
      {
        label: "Email us",
        text: contactData.email,
        href: contactData.emailHref,
      },
    ],
    formId: "get-in-touch",
    formTitle: "Get a Business Continuity & Disaster Recovery Assessment",
    formSub:
      "Tell us about your business and IT environment, and we’ll scope the right plan.",
    tabs: TABS,
    noDefaultTab: true,
    submit: "Submit request",
    engineer: "specialist", // "A GS IT specialist will review your request…" under the form
    image: `${IMG}/bcdr-hero.webp`,
    narrowForm: true,
    steps: [
      {
        title: "Understand your recovery requirements",
        text: "Identify critical systems and dependencies.",
      },
      {
        title: "Set realistic RTO & RPO targets",
        text: "Matched to each critical function and workload.",
      },
      {
        title: "Discuss the right recovery strategy",
        text: "Compare options that suit your IT environment.",
      },
    ],
  },
};
