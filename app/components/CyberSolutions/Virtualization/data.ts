// Generated word for word from the design handoff (gsit-virtualization-handoff/virtualization.html).
// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS } from "../shared/it-infrastructure-shared";

const START = "#enquiry";
const IMG = "/assets/images/virtualization";

export const virtualization: CyberSolutionContent = {
  slug: "virtualization",
  pageName: "Virtualization", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    tag: "Server & Desktop Virtualization · Dubai & UAE",
    heading: "Virtualization Services\nin Dubai",
    highlightLast: 2,
    description:
      "GS IT turns underused servers into a shared pool of virtual machines that are easier to scale and quicker to recover. Our engineers plan, build and support these environments across the UAE.",
    buttons: [
      { text: "See what we virtualize", shortText: "What we virtualize", href: "#offer", outline: false, hideUrl: true },
      { text: "Book a virtualization assessment", shortText: "Book an assessment", href: START, outline: true, hideUrl: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "Delivering IT in the UAE",
      },
      { value: "1,500+", desc: "UAE clients" },
      { value: "150+", desc: "In-house experts" },
      { value: "10 min", desc: "AMC remote response" },
    ],
    image: {
      src: `${IMG}/virtualization-bnr.webp`,
      alt: "Server racks in a data center with layered glowing panels representing virtual machines",
      width: 1983,
      height: 793,
    },
    mobileImage: `${IMG}/virtualization-mobile.webp`,
  },
  sections: [
    {
      id: "overview",
      type: "grid",
      columns: 3,
      head: {
        tag: "Overview",
        heading: "How One Server\nCan Do the Work of Several",
        highlightLast: 5,
        subhead:
          "GS IT's virtualization services in Dubai move business systems off separate, underused servers onto shared hardware, where they continue to run independently.",
      },
      items: [
        {
          kicker: "Step 01",
          icon: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/>',
          title: "Systems Become Virtual Machines",
          description:
            "Each business system is moved into a virtual machine. It keeps its own software and settings and behaves like a separate computer.",
        },
        {
          kicker: "Step 02",
          icon: '<rect x="3" y="3" width="5" height="6" rx="1"/><rect x="9.5" y="3" width="5" height="6" rx="1"/><rect x="16" y="3" width="5" height="6" rx="1"/><rect x="3" y="12" width="18" height="3" rx="1"/><rect x="3" y="17" width="18" height="4" rx="1"/>',
          title: "Systems Share One Server",
          description:
            "A layer of software called a hypervisor divides the server's processing power and memory among the systems it hosts.",
        },
        {
          kicker: "Step 03",
          icon: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="m6 14 3-3 3 2 3-4 3 2"/><path d="M8 21h8"/>',
          title: "Managed From One Screen",
          description:
            "Your IT team can add, copy or move systems from one management screen, using spare capacity on existing servers.",
        },
      ],
    },
    {
      id: "why-it-matters",
      type: "problems",
      head: {
        tag: "Why it matters",
        heading: "Challenges Virtualization Solves\nfor Growing Businesses",
        highlightLast: 3,
        subhead:
          "One server per system was standard practice for years, but that setup grows costly and slow to change as a business expands. Virtualization solutions address this by letting several systems share the same hardware.",
      },
      problemLabel: "Without Virtualization",
      solutionLabel: "With Virtualization",
      rows: [
        {
          problem: {
            title: "Paying for idle hardware",
            text: "Each server typically runs a single system and uses only a fraction of its capacity, yet still has to be purchased, powered and supported.",
          },
          solution: {
            title: "Reduced hardware costs",
            text: "Several systems run on one server, which reduces the hardware you need to buy and maintain.",
          },
        },
        {
          problem: {
            title: "Long waits for new systems",
            text: "Launching a new application usually means buying and configuring a dedicated server first, which can take weeks.",
          },
          solution: {
            title: "Setup from existing capacity",
            text: "When spare capacity is available, new systems can be created on existing servers in minutes from ready-made templates.",
          },
        },
        {
          problem: {
            title: "Disruptive hardware upgrades",
            text: "Upgrading a server can take a business system offline for hours while software is reinstalled and data is copied.",
          },
          solution: {
            title: "Upgrades without rebuilds",
            text: "Virtual machines move to new hardware with their software and data intact, which shortens upgrades and reduces disruption.",
          },
        },
        {
          problem: {
            title: "Server room space and cooling",
            text: "Each additional server takes up rack space and adds to the power and cooling load in the server room.",
          },
          solution: {
            title: "Freed rack space and energy savings",
            text: "Consolidating onto fewer physical servers frees rack space and lowers power and cooling demand.",
          },
        },
      ],
    },
    {
      id: "offer",
      type: "grid",
      columns: 3,
      head: {
        tag: "What we offer",
        heading: "Coverage for Servers,\nStorage, Networks & Desktops",
        highlightLast: 4,
        subhead:
          "Many projects begin with servers and later extend to storage, desktops or business apps as needs change.",
      },
      items: [
        {
          icon: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
          title: "Server Virtualization",
          description:
            "Email, file storage and other systems run separately on one physical server.",
          cost: { label: "Best for", text: "Aging or underused servers" },
        },
        {
          icon: '<ellipse cx="12" cy="5" rx="8" ry="2.5"/><path d="M4 5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5"/><path d="M4 11v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/>',
          title: "Storage Virtualization",
          description:
            "Combine several storage devices into one pool, which makes expansion simpler.",
          cost: { label: "Best for", text: "Growing file and data volumes" },
        },
        {
          icon: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-2.5h14V17M12 12v2.5"/>',
          title: "Network Virtualization",
          description:
            "Network rules are set in software, keeping sensitive systems apart without recabling.",
          cost: { label: "Best for", text: "Separating sensitive systems" },
        },
        {
          icon: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 8h5v5H6z"/>',
          title: "Desktop Virtualization",
          description:
            "Virtual desktop infrastructure (VDI) hosts employee workspaces centrally, or as a managed Desktop as a Service.",
          links: [
            { text: "Desktop as a Service", href: "/desktop-as-a-service" },
          ],
          cost: { label: "Best for", text: "Hybrid and remote teams" },
        },
        {
          icon: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 14v6M14 17h6"/>',
          title: "Application Virtualization",
          description:
            "Business applications are delivered and updated centrally for all users.",
          cost: { label: "Best for", text: "Shared business software" },
        },
        {
          icon: '<rect x="2" y="6" width="7" height="12" rx="1.5"/><rect x="15" y="6" width="7" height="12" rx="1.5" stroke-dasharray="2 2"/><path d="M10 12h4M12 10l2 2-2 2"/>',
          title: "Moving Existing Servers",
          description:
            "Current servers are converted into virtual machines with their data intact.",
          cost: { label: "Best for", text: "Businesses new to virtualization" },
        },
      ],
    },
    {
      id: "trade-offs",
      type: "table",
      head: {
        tag: "Trade-offs",
        heading: "Know the Overhead\nBefore You Consolidate",
        highlightLast: 3,
        subhead:
          "Shared servers need regular monitoring, and the move can affect software licensing costs. We factor both into the scope, which helps keep running costs predictable.",
      },
      label: "Virtualization trade-offs and how GS IT plans for them",
      columns: ["Consideration", "What to expect", "How we plan for it"],
      plainLast: true,
      accentLast: true,
      rows: [
        {
          label: "Management Complexity",
          cells: [
            "Several business systems depend on the same servers, which need closer monitoring.",
            "We set up monitoring with alerts and hand over clear documentation to your IT team.",
          ],
        },
        {
          label: "Licensing Costs",
          cells: [
            "Some software is priced by processor core, which affects the total cost.",
            "We size servers with licensing in mind and show the cost of each option upfront.",
          ],
        },
        {
          label: "Performance Overhead",
          cells: [
            "The virtualization layer uses a small share of each server's capacity.",
            "Servers are sized from real usage data, with spare capacity kept for busy periods.",
          ],
        },
      ],
    },
    {
      id: "continuity",
      type: "grid",
      columns: 4,
      head: {
        tag: "Business continuity",
        heading: "Keeping Your Systems\nAvailable",
        highlightLast: 1,
        subhead:
          "Each design includes a recovery plan for hardware faults, failed updates and site outages, scaled to the level of protection you need.",
      },
      items: [
        {
          kicker: "Planned Maintenance",
          icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
          title: "Live Migration",
          description:
            "With shared storage and two or more servers, systems keep running elsewhere during updates.",
        },
        {
          kicker: "Host Failure",
          icon: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M17 15.5l-3 3M14 15.5l3 3"/>',
          title: "Clustered Failover",
          description:
            "If a server fails, another server in the cluster restarts the affected systems automatically.",
        },
        {
          kicker: "Faulty Update",
          icon: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
          title: "Snapshot Rollback",
          description:
            "If an update causes problems, we can restore the system to its earlier working state.",
        },
        {
          kicker: "Site Outage",
          icon: '<path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/>',
          title: "Replica Start-Up",
          description:
            "A replicated copy kept at a second site or in the cloud is brought online to restore service.",
        },
      ],
      after: [
        {
          kind: "note",
          icon: "ShieldAlert",
          text: {
            text: "Snapshots and replicas help with recovery but do not replace backup. We pair each design with a backup copy stored outside the virtual environment.",
          },
        },
      ],
    },
    {
      id: "hosting",
      type: "table",
      head: {
        tag: "Hosting options",
        heading: "Deployment Models\nfor Your Data",
        highlightLast: 3,
        subhead:
          "Virtual machines can be hosted in your office, in the Azure cloud or across both, depending on your data requirements.",
      },
      label:
        "Comparison of on-premises, cloud and hybrid hosting for virtual machines",
      columns: [
        "Consideration",
        "On-Premises Servers",
        "Cloud Virtual Machines",
        "Hybrid",
      ],
      plainLast: true,
      rows: [
        {
          label: "Best for",
          cells: [
            "Steady workloads and data that must stay on site",
            "Short projects and workloads with changing demand",
            "Organizations moving to the cloud in phases",
          ],
        },
        {
          label: "Cost model",
          cells: [
            "Hardware purchase, followed by support and power costs",
            "Monthly usage billing, with discounts for steady long-term use",
            "Owned hardware for core systems plus cloud usage",
          ],
        },
        {
          label: "Scaling",
          cells: [
            "Limited to the servers you have installed",
            "Capacity added or removed as demand changes",
            "Core load on site with cloud capacity for peaks",
          ],
        },
        {
          label: "Data location",
          cells: [
            "Your own server room or rack space",
            "The cloud region you select, including Azure UAE North in Dubai",
            "Each system placed according to your data policies",
          ],
        },
        {
          label: "Ongoing care",
          cells: [
            "Monitoring and maintenance available under a GS IT AMC",
            "Data center run by the cloud provider, with GS IT management available under an AMC",
            "Both environments managed from one view where the tools allow",
          ],
        },
      ],
    },
    {
      id: "security",
      type: "choices",
      columns: 3,
      head: {
        tag: "Security controls",
        heading: "Safeguards Across\nServers, Systems & Networks",
        highlightLast: 4,
        subhead:
          "Security is central to enterprise virtualization solutions in Dubai and the UAE, as one weak point on a shared server can put several business systems at risk.",
      },
      groups: [
        {
          items: [
            {
              title: "Server Level",
              checks: [
                { text: "Unused features removed to reduce weak points" },
                { text: "Security updates applied on a set schedule" },
                {
                  text: "Admin access limited to named staff with two-step sign-in",
                },
              ],
            },
            {
              title: "System Level",
              dark: true,
              checks: [
                { text: "Each virtual machine kept separate from the others" },
                { text: "Encryption for systems holding sensitive data" },
                { text: "Sensitive systems allowed only on approved servers" },
              ],
            },
            {
              title: "Network Level",
              checks: [
                { text: "Admin traffic kept apart from everyday traffic" },
                { text: "Systems grouped by role and risk" },
                { text: "Firewall rules applied between groups" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      head: {
        tag: "Implementation",
        heading: "A Phased Rollout\nwith Sign-Off at Each Stage",
        highlightLast: 5,
        subhead:
          "IT virtualization solutions from GS IT are delivered in planned stages, and the next stage begins only after your team approves.",
      },
      items: [
        {
          number: "01",
          title: "Discover",
          description:
            "We review your servers and how much of their capacity each system uses.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "You receive a design covering server sizing, storage and licensing costs.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "We prepare and test the servers before any business system moves.",
        },
        {
          number: "04",
          title: "Migrate",
          description:
            "Systems move in planned groups, with access checked after each move.",
        },
        {
          number: "05",
          title: "Manage",
          description:
            "Ongoing care is available under an IT AMC, with updates and regular reviews.",
          links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "choices",
      columns: 4,
      head: {
        tag: "Why GS IT",
        heading: "Server & Cloud Specialists,\nOne Point of Contact",
        highlightLast: 4,
        subhead:
          "GS IT delivers virtualization solutions in Dubai through specialists in servers, storage, networking and cloud. You deal with one contact, even when an issue involves more than one area.",
      },
      groups: [
        {
          items: [
            {
              title: "150+",
              text: {
                text: "In-house experts, including certified engineers for servers, cloud and security.",
              },
            },
            {
              title: "1,500+",
              text: {
                text: "Organizations across the UAE supported by GS IT since 2013.",
              },
            },
            {
              title: "98%",
              text: {
                text: "Client retention, with support continuing well beyond go-live.",
              },
            },
            {
              title: "10 min",
              text: {
                text: "Remote response on all priorities for clients on an AMC",
              },
              dark: true,
            },
          ],
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions",
        highlightLast: 3,
        subhead: "",
      },
      items: [
        {
          question:
            "What should we budget for virtualization services in Dubai?",
          answer:
            "Your budget for virtualization services in Dubai depends mainly on how many servers are needed and which licenses you already own. The level of backup and redundancy you choose also affects the total. After the assessment, you receive an itemized proposal covering hardware, licensing and labor.",
        },
        {
          question: "Can we reuse our existing servers and storage?",
          answer:
            "Often, yes, if the servers are still supported by the vendor and powerful enough to run several systems at once. Existing disk arrays can often remain in service. During the assessment, we confirm which equipment can be retained and which is due for replacement.",
        },
        {
          question: "Will our business applications work on virtual machines?",
          answer:
            "Most business applications run unchanged, since a virtual machine behaves like a standard computer. Programs that depend on a USB license key or specialist hardware are the usual exceptions. We test these during planning and connect the device to the virtual machine where possible.",
        },
        {
          question: "How long does a virtualization project take?",
          answer:
            "A single-site project with a few dozen servers often takes several weeks once the design is approved. Hardware delivery times and the availability of after-hours windows determine the overall timeline. Your proposal includes a schedule showing when each system moves.",
        },
        {
          question: "Do we need new storage hardware?",
          answer:
            "Not always, as new storage hardware is usually required only when systems need to move or restart automatically between servers. A single server can run from its own disks, though a hardware fault would then stop all of its systems. For multi-server setups, we either add a shared storage unit, such as Synology storage for VMware and Microsoft SCVMM environments, or use storage virtualization solutions to pool the drives your servers already have.",
          links: [{ text: "shared storage unit", href: "/server-and-storage" }],
        },
        {
          question: "Do you offer VDI solutions for remote and hybrid staff?",
          answer:
            "Yes. We design and build VDI infrastructure that runs staff desktops on central servers, and employees open them as a virtual remote desktop from home or while traveling. Company data stays on central servers, and copying it to personal devices can be blocked. For a fully managed cloud option, our Desktop as a Service is also available.",
          links: [
            { text: "Desktop as a Service", href: "/desktop-as-a-service" },
          ],
        },
        {
          question: "How is virtual desktop pricing worked out?",
          answer:
            "Virtual desktop pricing depends on the number of users and how much computing power their desktops need. On-site virtual desktop hosting may involve a server purchase, along with ongoing support costs. Desktops hosted in the cloud are usually billed monthly, which spreads the cost over time.",
          links: [{ text: "Desktops hosted in the cloud", href: "/desktop-as-a-service" }],
        },
        {
          question:
            "How is storage virtualization different from data virtualization?",
          answer:
            "Storage virtualization solutions pool physical disks into one shared resource, whereas data virtualization solutions give applications a single view of information held in separate sources such as databases and business applications. The first makes better use of storage capacity, and the second mainly supports reporting and analytics. Server projects often include storage virtualization, and the assessment shows whether data virtualization would also add value.",
        },
        {
          question: "Can you take over from our current VDI provider?",
          answer:
            "In most cases, yes. Environments set up by other VDI solution providers can be moved to a new platform in planned groups. We review how the current setup is configured and test the move on a copy first. Users keep working in their current virtual desktop environment until the new one is confirmed.",
        },
        {
          question: "Can we reuse the server licenses we already own?",
          answer:
            "In many cases you can, depending on the license type and whether your support agreement is still active. Some server licenses cover an unlimited number of virtual machines on one licensed server, which can make larger virtualization solutions more economical. Existing licenses may also reduce the cost of running virtual machines in the cloud.",
          links: [{ text: "cost of running virtual machines in the cloud", href: "/azure-cloud-solutions" }],
        },
      ],
    },
  ],
  contact: {
    tag: "Get started",
    heading: "Plan Your\nVirtual Infrastructure",
    text: "Share a few details about your servers and the systems they run. Our engineers will review your setup and arrange an assessment, followed by an itemized proposal.",
    steps: [
      { title: "Number of servers and office locations", text: "" },
      { title: "Main business systems you rely on", text: "" },
      { title: "Age of your current hardware", text: "" },
      { title: "Software licenses already in place", text: "" },
    ],
    stepChecks: true, // check marks in place of the numbers 1 to 4
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder:
      "For example: our file and accounting servers are out of warranty and running short on storage.",
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Request a Virtualization Assessment",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: {
      name: "servers",
      label: "Number of servers",
      empty: "Select",
      options: ["1 to 3", "4 to 10", "11 to 50", "More than 50"],
    },
    fields: [
      {
        name: "setup",
        label: "Current setup",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: [
          "All physical servers",
          "Partly virtualized",
          "Fully virtualized, planning a change",
          "Not sure yet",
        ],
      },
    ],
    engineer: "infrastructure engineer",
    submit: "Submit request",
  },
};

// Shown between "Why GS IT" and the FAQs (Index.tsx)
export const relatedServicesData = {
  tag: "Related Services",
  heading: "The Infrastructure Behind\nYour Virtual Environment",
  highlightLast: 3,
  subhead: "GS IT provides related services that support your systems before, during and after the move.",
  data: [
    {
      title: "Server & Storage Solutions",
      description: "Hardware sized for shared workloads.",
      href: "/server-and-storage",
    },
    {
      title: "Backup as a Service",
      description: "Managed copies kept off-site.",
      href: "/backup-as-a-service",
    },
    {
      title: "Azure Cloud Solutions",
      description: "Cloud hosting for virtual machines.",
      href: "/azure-cloud-solutions",
    },
  ],
};
