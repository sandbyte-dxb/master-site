// Text follows the edited handoff backup-as-a-service-edited.html.
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/backup-as-a-service/page.tsx.
// Images: public/assets/images/backup-as-a-service. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
const IMG = "/assets/images/backup-as-a-service";
const HERO_ALT = "IT professional checking backup systems on a laptop in a server room";
const FORM = "#get-in-touch";

// Shield with two lines (no matching lucide icon)
const POLICY_ICON = '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';

export const backupAsAService: CyberSolutionContent = {
  slug: "backup-as-a-service",
  pageName: "Backup as a Service", // the enquiry form's product_page (was the breadcrumb name, now in ./seo.ts)
  hero: {
    tag: "Managed Backup as a Service · Dubai & UAE",
    heading: "Recover Data with Confidence:\nBackup as a Service in Dubai",
    highlightLast: 6,
    description:
      "GS IT delivers fully managed Backup as a Service across the UAE, covering scheduled protection, verified restores and ongoing support, without adding IT overhead to your team.",
    buttons: [
      { text: "Explore what we manage", href: "#offer", outline: false, hideUrl: true },
      { text: "Book a backup assessment", href: FORM, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "As a technology service provider in the UAE" },
      { value: "Immutable", desc: "Ransomware-resistant storage options" },
      { value: "SLA-backed", desc: "Agreed recovery timelines" },
      { value: "Monitored", desc: "Backup health monitoring & reporting" },
    ],
    image: { src: `${IMG}/baas-hero.webp`, alt: HERO_ALT, width: 1672, height: 941 },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/backup-as-a-service/
    mobbanner: `${IMG}/mobile-bnr.jpg`,
  },
  subheadClass: "max-w-[46ch]",
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "Managed Backup as a Service\n(BaaS) for UAE Businesses",
        highlightLast: 4,
        subhead:
          "Backup as a Service moves daily backup operations to a managed provider, giving your business a reliable off-site copy without running backups internally.",
      },
      card: {
        icon: "ShieldCheck",
        title: "One Team Accountable",
        muted: "for Every Backup",
        text: "GS IT runs your backup operations and storage, monitors every job and restores your data to agreed recovery targets. One provider stays accountable across the full backup lifecycle, giving your team a single contact for issues and restore requests.",
        link: { text: "Book a backup assessment", href: FORM, hideUrl: true },
      },
      caption: "How we deliver",
      steps: [
        { icon: POLICY_ICON, meta: "Step 1", title: "Policy Design", text: "We define how often each workload is backed up, where copies are stored and how long they are kept." },
        { icon: "Calendar", meta: "Step 2", title: "Scheduled Backup", text: "We set up the backup agents, schedules and encryption, with immutable storage where it is in scope. Jobs run automatically." },
        { icon: "Activity", meta: "Step 3", title: "Monitoring & Alerts", text: "A failed job is retried automatically, then raised as an alert or support ticket if the issue continues." },
        { icon: "CircleCheck", meta: "Step 4", title: "Verified Restore", text: "Restore tests confirm the data can be recovered, and the results are documented and reported." },
      ],
    },
    {
      id: "problem",
      type: "risks",
      head: {
        tag: "The problem",
        heading: "What Goes Wrong with\nIn-House Backup",
        highlightLast: 2,
        subhead: "Most backup problems stay hidden until the day you need a restore. These are the situations we see most often.",
      },
      items: [
        {
          icon: "FileWarning",
          title: "Deleted Files Beyond Recovery",
          text: "A shared folder is deleted and nobody notices for a month, by which time the short-term copies have expired.",
          fix: { label: "How we address it:", text: "retention set per workload, so older versions stay recoverable" },
        },
        {
          icon: "Bug",
          title: "Ransomware Reaches the Backups",
          text: "Attackers encrypt the servers and the backup copies stored on the same network.",
          fix: { label: "How we address it:", text: "isolated backup copies, with immutable storage options" },
        },
        {
          icon: "Eye",
          title: "Failed Backups Go Unnoticed",
          text: "Nightly backups stopped weeks ago and nobody was watching the job reports.",
          fix: { label: "How we address it:", text: "monitored jobs, automatic retries and alerts" },
        },
        {
          icon: "RefreshCw",
          title: "A Restore That Doesn’t Work",
          text: "The backup exists, but it was never tested, and the restore fails or takes far longer than expected.",
          fix: { label: "How we address it:", text: "scheduled, documented restore tests" },
        },
        {
          icon: "Server",
          title: "No Off-Site Copy",
          text: "The server and its only backup are in the same room when the hardware fails or the site is damaged.",
          fix: { label: "How we address it:", text: "off-site backup included in the service" },
        },
        {
          icon: "Mail",
          title: "Cloud Data Without a Backup",
          text: "Microsoft 365 keeps its service running, but deleted or overwritten mail and files are not always recoverable without a separate backup.",
          fix: { label: "How we address it:", text: "Microsoft 365 and cloud workload backup" },
        },
      ],
    },
    {
      id: "offer",
      type: "choices",
      columns: 3,
      photo: true,
      head: {
        tag: "What we manage",
        heading: "Backup, Monitoring & Recovery\nHandled by GS IT",
        highlightLast: 4,
        subhead: "Every layer of the backup process is managed by our team under one Backup as a Service contract.",
      },
      groups: [
        {
          items: [
            {
              image: { src: `${IMG}/baas-svc3.webp`, alt: "IT engineer monitoring server racks in a data center", width: 900, height: 504 },
              badge: "01",
              title: "Managed Backup Operations",
              text: { text: "We schedule backup jobs and resolve failures, keeping your data protected consistently." },
            },
            {
              image: { src: `${IMG}/baas-svc2.webp`, alt: "Engineer checking backup servers in a data center", width: 900, height: 505 },
              badge: "02",
              title: "Backup Monitoring & Reporting",
              text: { text: "Monitoring and alerts identify backup failures and give you visibility into backup status." },
            },
            {
              image: { src: `${IMG}/baas-svc6.webp`, alt: "Laptop showing a cloud backup screen in an office", width: 900, height: 505 },
              badge: "03",
              title: "Backup Policy & Retention Management",
              text: { text: "Retention tiers are configured per workload, so production and archive data can follow separate requirements." },
            },
            {
              image: { src: `${IMG}/baas-svc1.webp`, alt: "Document being restored from a file drawer and database storage", width: 900, height: 505 },
              badge: "04",
              title: "Data Restore & Recovery Services",
              text: { text: "Recover files, applications and servers in line with your RTO and RPO targets." },
            },
            {
              image: { src: `${IMG}/baas-svc5.webp`, alt: "Protected cloud storage block on a circuit board", width: 900, height: 505 },
              badge: "05",
              title: "Ransomware-Resistant Backup",
              text: { text: "Immutable storage options help protect backup copies against unauthorized changes or deletion." },
            },
            {
              image: { src: `${IMG}/baas-svc4.webp`, alt: "Cloud and database storage illustration", width: 900, height: 505 },
              badge: "06",
              title: "Multi-Environment Backup",
              text: { text: "One service can cover supported backup workloads across cloud and on-premises environments." },
            },
          ],
        },
      ],
    },
    {
      // Types of BaaS, restored from the live page (SEO handoff); plain cards
      id: "types",
      type: "choices",
      columns: 3,
      head: {
        tag: "Types of Backup as a Service",
        heading: "Protection for Files, Servers,\nDatabases & Cloud Data",
        highlightLast: 4,
        subhead: "The right approach depends on what you need to protect. GS IT confirms which of these apply during the backup assessment.",
      },
      groups: [
        {
          items: [
            { title: "File-Level BaaS", text: { text: "Backup and recovery of individual files and folders." } },
            { title: "Server-Level BaaS", text: { text: "Protection of entire servers so they can be restored after a failure." } },
            { title: "Database-Level BaaS", text: { text: "Backup and recovery for business databases." } },
            { title: "Cloud-to-Cloud BaaS", text: { text: "Backup of data held in one cloud, such as Microsoft 365, to another cloud." } },
            { title: "Hybrid BaaS", text: { text: "One backup policy covering on-premises and cloud workloads." } },
            { title: "Archival BaaS", text: { text: "Long-term retention for data that must be kept for compliance or reference." } },
          ],
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "How BaaS compares",
        heading: "Backup as a Service vs\nTraditional In-House Backup",
        highlightLast: 3,
        subhead: "Compare the cost, workload and recovery readiness of a managed BaaS solution with backups run by your own team.",
      },
      caption: "Comparison",
      label: "Backup as a Service compared with traditional in-house backup",
      columns: [
        { label: "Backup as a Service", badge: "Managed by GS IT", short: "Backup as a Service" },
        { label: "Traditional In-House Backup", short: "Traditional In-House Backup" },
      ],
      rows: [
        {
          label: "Cost Structure",
          values: [
            { text: "Predictable monthly subscription without major upfront hardware investment." },
            { text: "Upfront hardware spend, followed by refresh cycles every few years." },
          ],
        },
        {
          label: "Off-Site Copy",
          values: [
            { text: "An off-site backup copy is included as part of the service." },
            { text: "Often depends on manual tape rotation or a separate off-site backup solution." },
          ],
        },
        {
          label: "Ransomware Resistance",
          values: [
            { text: "Can include immutable storage to help protect backup copies." },
            { text: "Depends on the backup architecture and whether copies are isolated from the production network." },
          ],
        },
        {
          label: "Monitoring",
          values: [
            { text: "Central monitoring and proactive alerts help identify failed backup jobs." },
            { text: "Internal staff must monitor backup systems and review job failures." },
          ],
        },
        {
          label: "Scalability",
          values: [
            { text: "New workloads are added within the agreed scope, without major hardware purchases." },
            { text: "Additional hardware or storage may be needed as capacity grows." },
          ],
        },
        {
          label: "Recovery Testing",
          values: [
            { text: "Restore tests follow an agreed schedule, with results recorded for review." },
            { text: "Recovery testing depends on internal resources and processes." },
          ],
        },
        {
          label: "Compliance Reporting",
          values: [
            { text: "Backup reports can support audit and compliance documentation." },
            { text: "Reports may need to be compiled manually from internal systems." },
          ],
        },
      ],
      overlap: {
        title: "What BaaS Changes for Your Business",
        // bold lead-in on each line, as in the handoff
        items: [
          ["Predictable monthly costs", " instead of sudden hardware purchases and refreshes"],
          ["Recovery to agreed targets", ", with planned and tested restore processes"],
          ["Monthly backup reports", " for reviews and compliance documentation"],
          ["Internal IT time freed up", " from chasing failed backup jobs"],
          ["Ransomware and data-loss recovery", " through off-site, protected copies"],
          ["Coverage that scales", " as you add systems, data and storage"],
        ].map(([bold, rest]) => ({ text: bold + rest, links: [{ text: bold }] })),
      },
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Service capabilities",
        heading: "Key Features of Our\nManaged Backup Service",
        highlightLast: 3,
        subhead: "The operational features that make a managed BaaS solution reliable when your business needs to recover data.",
      },
      items: [
        { icon: "ShieldCheck", title: "Ransomware Recovery Support", text: "Isolated and immutable copies can give you a clean version to restore from after an attack." },
        { icon: "RefreshCw", title: "Automated Backup Remediation", text: "Failed jobs restart without manual action, and unresolved errors go to an engineer for review." },
        { icon: "LayoutDashboard", title: "Centralized Management Console", text: "View backup status and manage policies and retention rules from a central web console." },
        { icon: "Calendar", title: "Flexible Backup Frequency", text: "Backup frequency is set according to workload requirements and agreed recovery objectives." },
        { icon: "Search", title: "Granular File Search & Recovery", text: "Find and restore individual files without restoring the entire dataset." },
        { icon: "CircleCheck", title: "Backup Verification & Testing", text: "Test restores run on a schedule to find problems before a real recovery is needed." },
        { icon: "Zap", title: "Fast Recovery Options", text: "Choose file, application or full server restores based on how quickly each system must return." },
        { icon: "Lock", title: "Encryption in Transit & at Rest", text: "Backup data is encrypted during transfer and while it is held in storage." },
        { icon: "Layers2", title: "Deduplication & Compression", text: "Data optimization can reduce storage requirements and bandwidth usage." },
      ],
    },
    {
      id: "recovery",
      type: "platform",
      head: {
        tag: "Recovery objectives",
        heading: "Data Recovery Objectives\n& Service Levels",
        highlightLast: 3,
        subhead: "RPO and RTO define how much data your business can afford to lose and how quickly it needs to be restored.",
      },
      image: { src: `${IMG}/baas-overview.webp`, alt: "Business user transferring files to a cloud backup from a laptop", width: 1000, height: 639 },
      title: "RPO & RTO, Agreed for Every Workload",
      text: "The Recovery Point Objective (RPO) is the maximum data loss you can accept, measured in time, and it decides how often backups run. The Recovery Time Objective (RTO) is the target time to restore access; it decides which restore options you need. We confirm both during onboarding and document them in your service agreement.",
      button: { text: "Book a backup assessment", shortText: "Book an assessment", href: FORM, hideUrl: true },
      checks: [
        "Targets set individually by workload",
        "Backup frequency matched to your RPO",
        "Restore options matched to your RTO",
        "Targets documented in the service agreement",
        "Actual targets depend on criticality, data volume and scope",
      ],
    },
    {
      id: "onboarding",
      type: "steps",
      head: {
        tag: "Onboarding",
        heading: "How Onboarding to\nManaged BaaS Works",
        highlightLast: 3,
        subhead: "A planned onboarding process confirms your scope, protects your first workloads and tests recovery before regular service begins.",
      },
      items: [
        { number: "01", title: "Assessment", description: "We review your data, workloads and network capacity to confirm the project scope." },
        { number: "02", title: "Policy Design", description: "You approve backup frequency, retention, storage locations and RTO and RPO targets." },
        { number: "03", title: "Configuration", description: "Engineers deploy the policy with encryption, alerts and immutable storage where in scope." },
        { number: "04", title: "Initial Backup", description: "The first full copy of each workload is taken and checked before scheduled jobs begin." },
        { number: "05", title: "Recovery Testing", description: "We run a sample restore and share the recorded results with your team before handover." },
      ],
    },
    {
      id: "partners",
      type: "partners",
      columns: 2,
      head: {
        tag: "Technology Partners",
        heading: "Backup Platforms We Work With",
        highlightLast: 3,
        subhead: "",
      },
      logos: [
        { src: "/assets/images/technology-partners/logos/acronis.webp", alt: "Acronis logo", width: 350, height: 72 },
        { src: "/assets/images/technology-partners/logos/veeam.webp", alt: "Veeam logo", width: 350, height: 106 },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Why GS IT",
        heading: "Your Dedicated BaaS\nProvider in Dubai",
        highlightLast: 3,
        subhead: "Managed data backup services from GS IT give your business specialist support, clear visibility of backup performance and proof that critical data can be recovered.",
      },
      items: [
        { dark: true, icon: "CircleCheck", title: "Scheduled Recovery Testing", text: "Your team receives written evidence of which files and systems were restored successfully." },
        { icon: "MapPin", title: "UAE Data Storage Requirements", text: "Storage locations and retention policies are planned around your business and applicable data-residency requirements." },
        { icon: "Clock", title: "SLA-Backed Recovery Targets", text: "RTO and RPO targets are written into your service agreement for clear accountability." },
        { icon: "Users", title: "One Partner for the Full Lifecycle", text: "Backup specialists handle your policy setup, daily operations and ongoing support under one contract." },
        { icon: "ShieldCheck", title: "Ransomware-Resistant Architecture", text: "Immutable backup copies and isolated storage can be built into your backup setup." },
        { icon: "ChartLine", title: "Transparent Reporting Each Month", text: "Backup activity and success metrics are reported monthly, with recovery results added after each test." },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Protect Your Business Data with\nManaged Backup Services",
      highlightLast: 3,
      text: "Get a managed backup solution designed for your infrastructure, with recovery requirements agreed before the service starts.",
      button: { text: "Book a backup assessment", href: FORM, hideUrl: true },
      checks: ["Workload & data review", "Retention & recovery targets", "Immutable storage options", "Tested, documented restores"],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead: "Extend your backup with services for business continuity, data loss prevention and device security.",
      },
      items: [
        {
          href: "/business-continuity-disaster-recovery-dubai",
          image: `${IMG}/bcdr-related.webp`,
          title: "Business Continuity & Disaster Recovery",
          text: "Keep operations running and bring IT back after an incident.",
        },
        {
          href: "/dlp-solutions",
          image: `${IMG}/dlp-related.webp`,
          title: "Data Loss Prevention (DLP)",
          text: "Stop sensitive data from leaving your business by email, cloud or device.",
        },
        {
          href: "/device-encryption",
          image: `${IMG}/encryption-related.webp`,
          title: "Device & Data Encryption",
          text: "Keep the data on lost or stolen devices unreadable to unauthorized users.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 5,
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nBackup as a Service",
        highlightLast: 3,
        subhead: "",
        contact: true,
      },
      items: [
        {
          question: "What is Backup as a Service and how does it differ from regular backup?",
          answer:
            "Backup as a Service is a managed offering where a provider runs backup operations and storage for a business. With a regular in-house backup setup, your team buys and maintains the infrastructure and manages backup jobs internally. BaaS in Dubai shifts much of this operational responsibility to a service provider, with agreed recovery targets.",
        },
        {
          question: "Is my data secure with Backup as a Service providers in Dubai?",
          answer:
            "Backup security depends on the provider’s controls and the selected solution. Important safeguards include encryption in transit and at rest, access controls and protected backup copies. Immutable storage can also help prevent backup copies from being modified or deleted during their retention period.",
          links: [{ text: "encryption in transit and at rest", href: "/device-encryption" }],
        },
        {
          question: "What recovery time can I expect from an enterprise Backup as a Service solution?",
          answer:
            "Recovery time depends on the type and volume of data, the backup environment and the recovery method. File-level recovery may be faster than restoring an entire server or application. RTO and RPO targets should be agreed for each workload and documented in the service agreement.",
          links: [{ text: "RTO and RPO targets", href: "/business-continuity-disaster-recovery-dubai" }],
        },
        {
          question: "How does BaaS protect against ransomware attacks?",
          answer:
            "BaaS can use immutable storage and isolated backup copies to help protect recovery data from ransomware-related modification or deletion. Regular backup monitoring and restore testing are also important to make sure usable recovery copies are available.",
        },
        {
          question: "What kinds of workloads can be covered by managed Backup as a Service?",
          answer:
            "Depending on the selected solution, coverage can include virtual machines, physical servers, databases, files, folders and supported SaaS platforms. Endpoint devices may also be included where business data is stored locally. The backup scope is set during the initial assessment.",
          links: [{ text: "virtual machines", href: "/virtualization" }],
        },
        {
          question: "How are backup retention policies decided for Backup as a Service solutions?",
          answer:
            "Retention is configured for each workload based on business requirements, data importance, recovery needs and applicable retention obligations. Production databases, file shares and archive data may need different backup schedules and retention periods.",
        },
        {
          question: "What is the difference between RTO and RPO?",
          answer:
            "RTO is the target time to restore access to data or systems after an incident. RPO is the maximum period of recent data a business can afford to lose, such as one hour or one day. RTO relates to recovery time, while RPO relates to how often recoverable backup points are created.",
        },
        {
          question: "How much does Backup as a Service cost in Dubai?",
          answer:
            "Pricing typically depends on the total volume of protected data, the number and type of workloads, retention requirements, storage options and recovery objectives. A BaaS provider can quote after assessing your current data and infrastructure requirements.",
        },
        {
          question: "How long does it take to onboard onto a managed BaaS solution?",
          answer:
            "Onboarding time depends on data volume, the number of environments, network capacity and the complexity of the backup setup. The process generally includes assessment, policy design, configuration, initial backup and recovery testing.",
        },
        {
          question: "What should I look for when comparing the best BaaS providers in the UAE?",
          answer:
            "Look at the provider’s documented RTO and RPO commitments, backup monitoring, retention options, recovery testing, security controls and support arrangements. Check whether immutable storage is included or offered as an option, and ask how often recovery tests are performed and reported.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "Backup assessment",
    heading: "Keep Critical Systems & Data\nReady to Recover",
    highlightLast: 3,
    text: "Tell us what you need to protect: servers, databases, Microsoft 365 or files. We’ll review your current backups and recommend a managed setup with clear recovery targets.",
    contacts: [
      { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
      { label: "Email us", text: contactData.email, href: contactData.emailHref },
    ],
    formId: "get-in-touch",
    formTitle: "Book a Backup Assessment",
    formSub: "Share a few details and our backup team will contact you.",
    submit: "Submit request",
    engineer: "backup specialist", // line under the button: "A GS IT backup specialist will review your request…"
    image: `${IMG}/baas-hero.webp`,
    narrowForm: true,
    steps: [
      { title: "Review your data & workloads", text: "Volumes, environments and how backups run today." },
      { title: "Discuss recovery targets", text: "RTO, RPO and retention for each workload." },
      { title: "Receive a managed BaaS proposal", text: "Scope, storage options and monthly fee." },
    ],
  },
};
