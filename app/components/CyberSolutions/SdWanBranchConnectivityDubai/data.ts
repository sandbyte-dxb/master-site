// Generated word for word from the design handoff (pages/sd-wan-branch-connectivity-dubai.html).
// Visible content only: the head tags and JSON-LD are in ./seo.ts (AGENTS.md "SEO files: one per page").
import type { CyberSolutionContent } from "../types";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, ROUTES, partnerLogo } from "../shared/it-infrastructure-shared";

const QUOTE = "#sdwan-quote";
// Phone banner, also the social-share image (mobile banner stays JPEG)
const MOBILE = "/assets/images/network-solutions/sd-wan-mobile.jpg";

export const sdWanBranchConnectivityDubai: CyberSolutionContent = {
  slug: "sd-wan-branch-connectivity-dubai",
  pageName: "SD-WAN & Branch Connectivity", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    tag: "SD-WAN · Dubai & UAE",
    heading: "SD-WAN Solutions &\nBranch Connectivity in Dubai",
    highlightLast: 4,
    description:
      "Give your branches reliable access to business applications, with a backup link if the main line fails. GS IT provides SD-WAN design, rollout and managed support for companies in Dubai and across the UAE.",
    buttons: [
      { text: "Compare WAN options", shortText: "Compare WAN", href: "#sd-wan-vs-mpls", outline: false, hideUrl: true },
      { text: "Book a consultation", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years of experience" },
      { value: "Multi-site", desc: "Branch connectivity" },
      { value: "Dual-link", desc: "Automatic failover" },
      { value: "End-to-end", desc: "Design to managed support" },
    ],
    image: {
      src: "/assets/images/network-solutions/sd-wan-branch-connectivity-dubai-hero.jpg",
      // One alt for every screen (desktop and phone banner) and the share image, from the SEO handoff
      alt: "Network engineer at a desk monitoring branch connectivity across UAE sites on an SD-WAN console, with a network switch and server racks behind",
      width: 1856,
      height: 630,
    },
    // Phone banner (below 768px): the social-share image
    mobbanner: MOBILE,
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "why-sd-wan",
      type: "problems",
      head: {
        tag: "Branch Network Challenges",
        heading: "Why Companies Move from\nMPLS to SD-WAN",
        highlightLast: 3,
        subhead: "Traditional branch networks often send internet traffic through head office over private MPLS circuits. As companies add sites and use more cloud applications, this setup can bring higher costs, slower access and longer waits for new connections.",
      },
      problemLabel: "The problem",
      solutionLabel: "With SD-WAN",
      rows: [
        {
          problem: { title: "Your apps moved to the cloud", text: "Microsoft 365, SaaS and cloud ERP now matter more than the head-office server room." },
          solution: { text: "Branches reach trusted cloud services directly, which reduces delays caused by routing traffic through head office." },
        },
        {
          problem: { title: "Downtime now stops sales", text: "When a branch line fails, card payments, bookings and orders can stop." },
          solution: { text: "With a second link in place, SD-WAN moves traffic automatically to help the site stay online." },
        },
        {
          problem: { title: "Private-circuit costs grow with every site", text: "MPLS bandwidth is priced per circuit and usually on multi-year terms." },
          solution: { text: "SD-WAN lets you add internet capacity where it fits and keep MPLS for sites that still need it." },
        },
        {
          problem: { title: "New sites need to open faster", text: "Waiting for a fixed circuit can delay an opening." },
          solution: { text: "New locations can open on 4G/5G using a prepared setup and move to fiber once it is installed." },
        },
        {
          problem: { title: "IT can't see or change sites quickly", text: "Configuring routers site by site is slow and error-prone." },
          solution: { text: "One console shows the status of each site and applies changes to all of them at once." },
        },
        {
          problem: { title: "Security differs from branch to branch", text: "Local internet access needs the same protection everywhere." },
          solution: { text: "Shared security rules protect branches consistently, including those with direct internet access." },
        },
      ],
      after: [
        {
          kind: "path",
          title: "A Typical Move to SD-WAN Happens in Stages:",
          items: [
            { kicker: "Today", title: "MPLS or single-line VPN", text: "Central internet gateway, one link per site" },
            { kicker: "Hybrid", title: "MPLS + internet under SD-WAN", text: "Critical traffic on the best path, cloud traffic local" },
            { kicker: "Internet-first", title: "Broadband, dedicated internet (DIA) and 5G under SD-WAN", text: "MPLS kept only where it is still needed" },
          ],
        },
      ],
    },
    {
      id: "sd-wan-services",
      type: "overview",
      head: {
        tag: "What GS IT Delivers",
        heading: "Our SD-WAN &\nBranch Connectivity Services",
        highlightLast: 3,
        subhead: "GS IT assesses your sites, builds the network and supports it through one point of contact, with connectivity and security planned together.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "ScanSearch",
          title: "SD-WAN Assessment & Design",
          dim: "",
          text: ["A clear plan for each site, based on your links and key applications."],
          list: ["Site and link audit", "Application priorities", "Topology and failover design"],
          link: { text: "Compare SD-WAN platforms", href: "#sd-wan-platforms", hideUrl: true },
        },
        {
          variant: "light",
          icon: "Router",
          title: "SD-WAN Implementation & Rollout",
          dim: "",
          text: ["Branch-by-branch installation and testing limit disruption to daily business."],
          list: ["Appliance rollout at each site", "Migration in planned phases, pilot first", "Failover and application testing"],
          link: { text: "Compare management options", href: "#sd-wan-platforms", hideUrl: true },
        },
        {
          variant: "light",
          icon: "Link",
          title: "Connectivity Integration",
          dim: "",
          text: ["Broadband, MPLS and 4G/5G work as one network, with backup links."],
          list: ["Primary and backup link plan per site", "Coordination with your internet providers", "Backup link setup"],
          link: { text: "Compare SD-WAN, MPLS & VPN", href: "#sd-wan-vs-mpls", hideUrl: true },
        },
        {
          variant: "light",
          icon: "ShieldCheck",
          title: "Secure SD-WAN & Segmentation",
          dim: "",
          text: ["Security planned with the network gives branches consistent protection."],
          list: ["Firewall rules at every branch", "Separate staff, POS and guest traffic", "Secure local internet breakout"],
          link: { text: "Explore next-generation firewalls", href: ROUTES.ngfw },
        },
        {
          variant: "light",
          icon: "Monitor",
          title: "Centralized Management",
          dim: "",
          text: ["Your team can update all locations without setting up each site by hand."],
          list: ["Central policy configuration", "One dashboard for every site", "Role-based access and change records"],
          link: { text: "See how SD-WAN works", href: "#how-sd-wan-works", hideUrl: true },
        },
        {
          variant: "light",
          icon: "Activity",
          title: "Managed SD-WAN & Support",
          dim: "",
          text: ["Early fault detection and updates help branches stay connected."],
          list: ["Monitoring and fault handling", "Firmware updates and license renewals", "Fully managed, co-managed or handover"],
          link: { text: "Discuss support options", href: QUOTE, hideUrl: true },
        },
      ],
    },
    {
      id: "how-sd-wan-works",
      type: "def",
      head: {
        tag: "What is SD-WAN?",
        heading: "How SD-WAN\nKeeps Branches Connected",
        highlightLast: 3,
        subhead: "SD-WAN monitors the links at each site and routes applications over the most suitable path. GS IT configures the routing rules with your team, based on the applications your business depends on.",
      },
      lead: {
        strong: true,
        text: "SD-WAN (software-defined wide area network) is a software layer that connects your offices over several internet and private links at once and chooses the best path for each application.",
      },
      paragraphs: [],
      feats: [
        {
          icon: "Lock",
          title: "Encrypted Overlays Between Sites",
          text: "Data moving between your offices, data centers and cloud stays private over any type of connection.",
        },
        { icon: "LayoutGrid", title: "Recognizes Your Applications", text: "Microsoft 365, ERP, payment and voice traffic is identified, giving important work the priority it needs." },
        {
          icon: "Activity",
          title: "Checks Every Link, All the Time",
          text: "If a connection slows down or drops data, the affected applications move to a healthier link.",
        },
        {
          icon: "Monitor",
          title: "Managed from One Console",
          text: "IT teams update all locations centrally and can open new branches faster with ready-made templates.",
        },
      ],
      panel: {
        kind: "health",
        title: "Branch Link Health & App Steering",
        label: "Illustrative example",
        links: [
          {
            name: "Link A · Fiber broadband",
            tag: { text: "Packet loss rising", tone: "amber" },
            stats: [
              { label: "Latency", value: "38 ms" },
              { label: "Jitter", value: "14 ms" },
              { label: "Loss", value: "2.8%" },
            ],
            percent: 58,
            warn: true,
          },
          {
            name: "Link B · Dedicated internet",
            tag: { text: "Healthy", tone: "green" },
            stats: [
              { label: "Latency", value: "9 ms" },
              { label: "Jitter", value: "2 ms" },
              { label: "Loss", value: "0%" },
            ],
            percent: 94,
          },
          {
            name: "Link C · 5G backup",
            tag: { text: "Standby", tone: "blue" },
            stats: [
              { label: "Latency", value: "27 ms" },
              { label: "Jitter", value: "6 ms" },
              { label: "Loss", value: "0.2%" },
            ],
            percent: 80,
          },
        ],
        policy: {
          title: "Where each app is sent now",
          items: [
            { text: "Teams calls & video", tag: { text: "Moved to Link B", tone: "green" } },
            { text: "POS & card payments", tag: { text: "Link B, Link C ready", tone: "green" } },
            { text: "Microsoft 365 & web", tag: { text: "Moved to Link B", tone: "green" } },
            { text: "Guest Wi-Fi", tag: { text: "Link A only", tone: "blue" } },
          ],
        },
        note: "Sample values for illustration. Real targets are set per application during design.",
      },
    },
    {
      id: "sd-wan-vs-mpls",
      type: "blocks",
      head: {
        tag: "SD-WAN vs MPLS",
        heading: "SD-WAN, MPLS or\nInternet VPN?",
        highlightLast: 2,
        subhead: "The right way to connect your branches depends on your budget, performance needs and the contracts already in place.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "What matters",
            label: "Comparison of internet VPN, MPLS and SD-WAN for connecting branch offices",
            highlight: 2,
            columns: [{ label: "Internet VPN" }, { label: "MPLS" }, { label: "SD-WAN" }],
            rows: [
              {
                label: "How sites connect",
                values: [
                  { text: "Site-to-site IPsec tunnels, usually over one internet line per site" },
                  { text: "The carrier's private IP/MPLS network, kept separate from the public internet" },
                  { text: "An encrypted overlay across two or more links per site, which can include MPLS" },
                ],
              },
              {
                label: "Encryption",
                values: [
                  { text: "Encrypted (IPsec)" },
                  { text: "Not encrypted by default; traffic is separated, not encrypted" },
                  { text: "Encrypted tunnels between sites as standard" },
                ],
              },
              {
                label: "Performance",
                values: [
                  { text: "Best effort, with no control over the internet path" },
                  { text: "Carrier QoS classes and SLAs, where included in the contract" },
                  { text: "Picks the best available path per application from live measurements; it cannot make a poor link better" },
                ],
              },
              {
                label: "When a link fails",
                values: [
                  { text: "Basic failover if a second line and router support it" },
                  { text: "The carrier reroutes inside its network, but a single access line at the site is still a single point of failure" },
                  { text: "Automatic, per application, across all available links at the site" },
                ],
              },
              {
                label: "Cloud & SaaS access",
                values: [
                  { text: "Often sent through head office" },
                  { text: "Usually through a central internet gateway, unless the carrier offers cloud connections" },
                  { text: "Local breakout for trusted apps, or through a cloud security service" },
                ],
              },
              {
                label: "Adding a new site",
                values: [
                  { text: "Often configured device by device" },
                  { text: "Order a new access circuit; lead times vary by location" },
                  { text: "Template-based setup on supported platforms; can start on 4G/5G" },
                ],
              },
              {
                label: "Visibility & control",
                values: [{ text: "Often limited to each device, unless centrally managed" }, { text: "Mostly with the carrier" }, { text: "One console with per-site and per-application visibility" }],
              },
              {
                label: "Main cost drivers",
                values: [
                  { text: "Internet lines and firewalls" },
                  { text: "Access circuits and bandwidth per site, usually on multi-year terms" },
                  { text: "Edge devices, subscription licenses, internet links and management" },
                ],
              },
            ],
          },
        },
        {
          kind: "note",
          icon: "Info",
          title: "SD-WAN & MPLS Can Work Together",
          text: {
            text: "SD-WAN can run over an existing MPLS circuit, and MPLS still suits some latency-sensitive sites. SD-WAN is not automatically cheaper either: the total depends on the links, licenses and support you choose, which is why we price each design site by site.",
          },
        },
      ],
    },
    {
      id: "is-sd-wan-right",
      type: "blocks",
      head: {
        tag: "Branch connectivity solutions",
        heading: "Is SD-WAN\nRight for Your Business?",
        highlightLast: 4,
        subhead: "Companies that run shared systems across several sites gain the most from SD-WAN, while a single office can often use a simpler firewall and internet setup.",
      },
      after: [
        {
          kind: "panels",
          wideFirst: true,
          items: [
            {
              tone: "white",
              title: "SD-WAN is a good fit when",
              checks: [
                "You run two or more sites that depend on shared systems or cloud apps",
                "An outage at one branch stops sales, bookings or operations",
                "Teams calls, ERP or POS suffer when a line is busy or unstable",
                "An MPLS contract is coming up for renewal",
                "You open, move or close sites often",
                "A small IT team has to look after many locations",
              ],
            },
            {
              tone: "tint",
              title: "You may not need SD-WAN yet when",
              dots: [
                "You have one office: a business firewall with dual internet links may be enough",
                "Each site works on its own and shares few central applications",
                "Short outages are acceptable and one stable line meets your needs",
              ],
              text: {
                text: "For a single site, see business firewalls and switching & routing. We recommend a simpler setup where it meets your needs.",
                links: [
                  { text: "business firewalls", href: ROUTES.ngfw },
                  { text: "switching & routing", href: ROUTES.switching },
                ],
              },
              button: { text: "Request an Assessment", href: QUOTE, hideUrl: true },
            },
          ],
        },
        {
          kind: "choices",
          title: "Multi-Site Businesses We Support",
          columns: 3,
          items: [
            {
              icon: "Store",
              title: "Retail Chains",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Keep POS and stock systems online and payments separate from guest Wi-Fi." },
            },
            {
              icon: "Warehouse",
              title: "Warehouses & Logistics",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Connect warehouse systems, scanners and cameras across yards and depots." },
            },
            {
              icon: "Hotel",
              title: "Hotels & Hospitality",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Link property systems, bookings and back office to head office and the cloud." },
            },
            {
              icon: "BriefcaseMedical",
              title: "Healthcare Groups",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Connect clinics and pharmacies to shared patient and booking systems." },
            },
            {
              icon: "Building2",
              title: "Head Office & Branch Offices",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Give every office the same access to ERP, files, Microsoft 365 and voice." },
            },
            {
              icon: "Signal",
              title: "Temporary & Remote Sites",
              titleAs: "h4", // H4 under the group title (SEO handoff)
              text: { text: "Bring construction sites, pop-up stores and new branches online quickly." },
            },
          ],
        },
      ],
    },
    {
      id: "sd-wan-applications",
      type: "table",
      head: {
        tag: "SD-WAN for Microsoft 365, Teams & cloud apps",
        heading: "Better Performance for\nBusiness Applications",
        highlightLast: 2,
        subhead: "SD-WAN treats each application differently, based on what it needs from the network.",
      },
      label: "How SD-WAN handles common business applications",
      columns: ["Application", "What users notice", "How SD-WAN handles it"],
      plainLast: true,
      rows: [
        {
          label: "Microsoft 365 & SaaS",
          cells: ["Slow Outlook, SharePoint and OneDrive at branches", "Connects each branch directly to Microsoft 365, avoiding the detour through head office"],
        },
        {
          label: "Teams & VoIP",
          cells: [
            "Choppy audio, frozen video and dropped calls",
            "Gives calls and meetings priority on the clearest link. Some platforms can also correct minor data loss",
          ],
        },
        {
          label: "ERP & business systems",
          cells: ["Timeouts and slow screens in SAP, Oracle or Dynamics", "Puts ERP ahead of less urgent traffic and uses the best route to your data center or cloud"],
        },
        {
          label: "POS & payments",
          cells: ["Card terminals that stop when the line fails", "Moves payments to a working backup link automatically when the main line fails"],
        },
        {
          label: "Azure, AWS & private cloud",
          cells: ["Branch traffic to cloud servers taking an indirect route", "Links your cloud servers to the same secure network as your branches, on supported platforms"],
        },
        {
          label: "Backups & updates",
          cells: ["Large transfers slowing other applications", "Limits the bandwidth used by large transfers or moves them to a less busy link"],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "SD-WAN Expertise,\nOne Point of Contact",
        highlightLast: 4,
        subhead:
          "An SD-WAN rollout involves several sites, internet providers and security requirements. GS IT coordinates all of this for your team and can also manage the network once your branches are connected.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          title: `${portfolioData.years}+ Years`,
          dim: "in the UAE",
          dimSpaced: true,
          text: ["Experience with local sites helps us plan around access rules and provider lead times."],
        },
        {
          variant: "light",
          title: "Network & Security",
          dim: "Specialists",
          dimSpaced: true,
          text: ["Network engineers design your connections while security engineers help protect them."],
        },
        {
          variant: "dark",
          tall: true,
          title: "Need support running",
          dim: "your SD-WAN?",
          dimSpaced: true,
          text: [
            "Managed SD-WAN suits companies with many sites or no in-house network engineer. GS IT runs the network day to day, leaving your IT team to approve changes and focus on other priorities.",
          ],
          list: ["Provider issues handled on your behalf", "Flexible support as your team grows"],
          link: { text: "Request managed support", shortText: "Request support", href: QUOTE, hideUrl: true },
        },
        {
          variant: "light",
          title: "98%",
          dim: "Client Retention",
          dimSpaced: true,
          text: ["Businesses across all service areas continue to work with GS IT as their needs grow."],
        },
        {
          variant: "light",
          title: "Clear",
          dim: "Project Records",
          dimSpaced: true,
          text: ["Diagrams and test results give your team a reliable reference for audits and changes."],
        },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: { tag: "Client reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      id: "sd-wan-platforms",
      type: "choices",
      head: {
        tag: "SD-WAN technology partners",
        heading: "Comparing\nSD-WAN Platforms",
        highlightLast: 2,
        subhead: "GS IT compares SD-WAN platforms against your sites, applications and team before recommending one.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              title: "Cisco Catalyst SD-WAN / Meraki MX",
              text: { text: "Central control and smart traffic routing for large or cloud-managed branch networks." },
              rows: [
                { label: "Management", text: "Catalyst SD-WAN Manager, on-premises or cloud-hosted, or the cloud-only Meraki Dashboard" },
                { label: "Consider it when", text: "You already use Cisco or Meraki at your branches", blue: true },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              title: "Fortinet FortiGate Secure SD-WAN",
              text: { text: "Next-generation firewall and SD-WAN in one device, reducing the equipment at each branch." },
              rows: [
                { label: "Management", text: "FortiManager or FortiGate Cloud" },
                { label: "Consider it when", text: "Your branches need integrated security and WAN control", blue: true },
              ],
            },
            {
              logo: partnerLogo("hpe-aruba-networking-logo.png", "HPE Aruba Networking (Hewlett Packard Enterprise) logo"),
              title: "HPE Networking EdgeConnect SD-WAN",
              text: { text: "Consistent application performance for businesses that use several types of link." },
              rows: [
                { label: "Management", text: "EdgeConnect SD-WAN Orchestrator, cloud-hosted or on-premises" },
                { label: "Consider it when", text: "You run larger multi-site environments and hybrid WANs", blue: true },
              ],
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              title: "Sophos Firewall (XGS) with SD-WAN",
              text: { text: "Branch security and SD-WAN managed together, with traffic routed by application." },
              rows: [
                { label: "Management", text: "Sophos Fusion (formerly Sophos Central)" },
                { label: "Consider it when", text: "You want a security-led branch deployment or already use Sophos", blue: true },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which platform fits?",
          text: "We confirm the platform after a review of your sites, internet options, security needs and support requirements.",
          buttons: [{ text: "Request an Assessment", shortText: "Request now", href: QUOTE, hideUrl: true }],
          fitButtons: true, // phones: the label swaps to its shortText instead of wrapping
        },
      ],
    },
    {
      id: "related-services",
      type: "blocks",
      head: {
        tag: "Related services",
        heading: "The Rest of Your Branch Network",
        highlightLast: 3,
        subhead: "SD-WAN connects your sites. These services cover the network inside each one.",
      },
      after: [
        {
          kind: "links",
          columns: 5,
          items: [
            {
              title: "Next-Generation Firewalls",
              text: "Need a firewall at each branch? GS IT supplies and configures next-generation firewalls for head offices and branches, with rules you can manage centrally.",
              href: ROUTES.ngfw,
            },
            {
              title: "IT AMC Services",
              text: "Need ongoing support for your IT network? Our IT annual maintenance contracts cover network devices, servers and users.",
              href: ROUTES.itAmc,
            },
            { title: "Switching & Routing", text: "Core and access switches, VLANs and routing inside each site", href: ROUTES.switching },
            { title: "Business & Managed Wi-Fi", text: "Staff and guest Wi-Fi for offices, stores and hotels", href: ROUTES.managedWifi },
            { title: "Structured Cabling", text: "Copper and fiber cabling for new and moved sites", href: ROUTES.cabling },
          ],
        },
      ],
    },
    {
      id: "sd-wan-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "SD-WAN\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      left: 6,
      items: [
        {
          question: "What is SD-WAN and how does it work?",
          answer:
            "SD-WAN (software-defined wide area network) connects branches, data centers and cloud services over multiple WAN links, such as fiber broadband, dedicated internet, MPLS and 4G/5G. Equipment at each site encrypts traffic, checks the quality of the available links and sends applications over the most suitable one. Your IT team can control the rules from one central console, or we can manage them for you.",
        },
        {
          question: "How much does SD-WAN cost in Dubai?",
          answer:
            "Cost depends on the number of sites, the edge device each site needs, license terms, the internet links you choose and whether you want managed support. Licenses are often sold as subscriptions. After a review of your sites, GS IT sends an itemized proposal covering hardware, licenses, installation and support.",
        },
        {
          question: "How long does an SD-WAN implementation take?",
          answer:
            "The timeline is shaped by your site count and how quickly new internet links can be installed. We start with an assessment and one pilot branch to prove the design, then roll out the remaining sites in planned phases, often outside business hours. Your proposal includes a timeline for each phase.",
        },
        {
          question: "Do you offer managed SD-WAN services in Dubai?",
          answer:
            "Yes. GS IT can run the network day to day, including monitoring, changes, firmware and faults with your internet providers. In a co-managed setup, your IT team makes daily policy changes while GS IT handles monitoring, escalations and upgrades. Companies with an experienced network team can take over after rollout, with documentation and training from GS IT. You can change the model later.",
          links: [{ text: "monitoring", href: "/24-7-it-monitoring-noc-dubai" }],
        },
        {
          question: "Can SD-WAN work with our existing MPLS and internet lines?",
          answer:
            "Yes. SD-WAN can use your current MPLS circuit alongside internet links. Many businesses keep MPLS at critical sites and decide on each circuit at renewal, based on how much traffic still uses it.",
        },
        {
          question: "What internet connections does each branch need for SD-WAN?",
          answer:
            "Most branches need at least two links so traffic can fail over. A common setup is fiber broadband or dedicated internet as the primary link and 4G/5G as backup. Lines from two different operators can still share the same building entry or fiber route, so we check the physical path before relying on it.",
        },
        {
          question: "Is SD-WAN secure?",
          answer:
            "Yes, with the right design. Secure SD-WAN encrypts traffic between sites and accepts only verified branch equipment. Network segmentation keeps payment, staff, guest and CCTV traffic apart, and GS IT applies the same separation to your branch switches, Wi-Fi networks and head-office firewall rules. Admin logins are limited by role, with multi-factor sign-in where supported, and security events can be reviewed in one place.",
          links: [
            { text: "switches", href: ROUTES.switching },
            { text: "Wi-Fi networks", href: ROUTES.managedWifi },
            { text: "firewall rules", href: ROUTES.ngfw },
          ],
        },
        {
          question: "Do we still need a firewall if we have SD-WAN?",
          answer:
            "Usually, yes. SD-WAN encryption keeps data private in transit, but it does not check that data for threats. Some SD-WAN platforms, such as Fortinet FortiGate Secure SD-WAN and Sophos Firewall (XGS), combine SD-WAN and next-generation firewall functions, so one device does both jobs. Others pair the SD-WAN edge with a separate firewall or a cloud security service.",
          links: [{ text: "next-generation firewall", href: ROUTES.ngfw }],
        },
        {
          question: "What is the difference between SD-WAN and SASE?",
          answer:
            "SD-WAN connects sites and chooses the best path for their traffic. SASE (secure access service edge) combines SD-WAN with cloud-delivered security, such as secure web gateway and zero trust access, so users and branches get the same protection wherever they connect. Many businesses start with SD-WAN and add cloud security later.",
        },
        {
          question: "Which is better for SD-WAN, Fortinet or Cisco?",
          answer:
            "Neither is best for every network. Fortinet FortiGate Secure SD-WAN often suits businesses that want the firewall and SD-WAN in one device, while Cisco suits teams already using Catalyst or Meraki. We compare both with HPE and Sophos options before recommending a platform that suits your applications and budget.",
          links: [
            { text: "Fortinet FortiGate Secure SD-WAN", href: "/fortinet-firewall-products" },
            { text: "Sophos", href: "/sophos-firewall-products" },
          ],
        },
        {
          question: "Will SD-WAN make our internet faster?",
          answer:
            "SD-WAN does not add bandwidth to a link. It makes better use of the links you already have: it sends priority applications over the healthiest path, uses backup links instead of leaving them idle, and moves traffic off a link that starts dropping packets. That usually means fewer dropped calls during link problems.",
        },
        {
          question: "Should SD-WAN be cloud-managed or self-hosted?",
          answer:
            "Cloud-managed SD-WAN suits fast rollouts, many small sites and companies with limited IT staff. Self-hosted SD-WAN is a better fit if you must keep logs and settings on your own servers, but the management platform then needs regular updates and backups by your IT team. Both options can also connect Azure, AWS and data centers, where the platform supports it.",
        },
        {
          question: "Can SD-WAN help with PCI DSS for card payments?",
          answer:
            "It can help by separating payment systems from staff, guest and CCTV networks, which can reduce the part of your network in scope for PCI DSS. Your assessor decides the final scope.",
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Next-generation firewall", href: ROUTES.ngfw },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "Business & managed Wi-Fi", href: ROUTES.managedWifi },
          { text: "IT AMC services in Dubai", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "SD-WAN service provider in Dubai",
    heading: "Plan Your SD-WAN\nProject with GS IT",
    highlightLast: 4,
    text: "Tell us how many sites you have, the links at each and the applications that matter most.",
    steps: [
      { title: "We review your sites", text: "A GS IT engineer looks at your locations, links and applications." },
      { title: "We suggest a design", text: "You receive a recommended platform, link mix and pilot site." },
      { title: "You get an itemized proposal", text: "Hardware, licenses, installation and support listed separately, with the recommended internet links for each site." },
    ],
    // image: "/assets/images/network-solutions/sd-wan-branch-connectivity-cta.webp",
    contacts: CONTACTS,
    formId: "sdwan-quote",
    formTitle: "Request an SD-WAN Assessment",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New SD-WAN deployment",
        "Replace or reduce MPLS",
        "Backup links or 5G failover",
        "Connect a new branch",
        "Managed SD-WAN support",
        "Other",
      ],
    },
    engineer: "network engineer",
    messageLabel: "Tell us about your sites",
    messagePlaceholder: "Head office in Business Bay and 8 stores. Each store has one fiber line and card payments drop when it fails.",
    submit: "Submit request",
  },
};
