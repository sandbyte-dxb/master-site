// Generated word for word from the design handoff (pages/next-generation-firewall.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/next-generation-firewall/page.tsx.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, partnerLogo } from "../shared/network-security-shared";

const QUOTE = "#ngfw-quote";
const CALL = { text: contactData.phone, href: contactData.phoneHref, outline: true, icon: "Phone" };

export const data: CyberSolutionContent = {
  slug: "next-generation-firewall",
  // hideOverlayFrom: 1500, // no fade over the hero photo from 1500px up; smaller screens keep it
  hero: {
    tag: "Next-generation firewall · Dubai & UAE",
    heading: "Next-Generation Firewall\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Protect your business network, users and connected systems with next-generation firewall solutions from GS IT. We assess your network, recommend the right firewall for it, and handle supply, licensing, installation, configuration and migration.",
    // keypoints: ["Firewall capacity matched to your users & internet speed", "Leading NGFW brands compared for your network", "Installation, migration & ongoing support"],
    buttons: [
      { text: "Compare NGFW brands", href: "#ngfw-brands", outline: false, hideUrl: true },
      { text: "Book a consultation", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Right-sized", desc: "For your real traffic" },
      { value: "Hardware & virtual", desc: "Deployments" },
      { value: "Planned cutover", desc: "Old firewall on standby" },
    ],
    image: {
      src: "/assets/images/cyber-security/next-generation-firewall-dubai-hero.jpeg",
      alt: "Fortinet, Palo Alto Networks, Sophos and Cisco firewall appliances stacked in a server room",
      width: 1500,
      height: 934,
    },
    mobileImage: "/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "ngfw-services",
      type: "overview",
      head: {
        tag: "Firewall installation & configuration Dubai",
        heading: "Next-Generation Firewall\nServices from GS IT",
        highlightLast: 4,
        subhead: "GS IT manages your firewall project through supply, configuration and ongoing support.",
      },
      layout: "five",
      tiles: [
        { variant: "photo", image: "/assets/images/cyber-security/next-generation-firewall-services.jpeg", alt: "Fortinet FortiGate, Palo Alto Networks, Sophos XGS and Cisco Secure Firewall appliances", title: "", dim: "", text: [] },
        {
          variant: "light",
          icon: "Gauge",
          title: "Firewall Assessment & Sizing",
          dim: "",
          text: ["We review your users, bandwidth, current firewall and protection needs before suggesting a model."],
          list: ["User count & internet bandwidth", "Current rules, logs & license status", "Security requirements & end-of-support check"],
        },
        {
          variant: "light",
          icon: "KeyRound",
          title: "Firewall Supply & Licensing",
          dim: "",
          text: ["We supply the firewall with the licenses it needs, and align terms so renewals are predictable."],
          list: ["Appliance or virtual firewall", "Security subscription bundle", "Brand support & renewal terms"],
        },
        {
          variant: "light",
          icon: "SlidersHorizontal",
          title: "Installation, Configuration & Migration",
          dim: "",
          text: ["We configure and test the firewall for your network, and move existing rules across at a scheduled time."],
          list: ["Security policies, NAT & VPN", "Segmentation, SD-WAN & TLS inspection", "Testing & planned cutover"],
        },
        {
          variant: "light",
          icon: "RefreshCw",
          title: "Support, Renewals & Reviews",
          dim: "",
          text: ["After go-live, we keep the firewall updated, licensed and reviewed."],
          list: ["Firmware updates & troubleshooting", "Subscription renewals", "Periodic configuration reviews"],
        },
      ],
    },
    {
      id: "firewall-replacement",
      type: "problems",
      head: {
        tag: "Firewall replacement & upgrade",
        heading: "When Should Your Business\nUpgrade or Replace Its Firewall?",
        highlightLast: 5,
        subhead: "An outdated or undersized firewall can put your data, uptime and productivity at risk. Early action keeps the replacement planned and under control.",
      },
      problemLabel: "The problem",
      solutionLabel: "Our solution",
      rows: [
        { problem: { title: "Your firewall has reached end of support", text: "It no longer receives security fixes, so known weaknesses stay open." }, solution: { text: "We confirm the end-of-support date and plan the replacement." } },
        { problem: { title: "Security subscriptions have expired", text: "Traffic still flows, but threat protection usually stops updating." }, solution: { text: "We check what lapsed and quote a renewal or a better-fitting bundle." } },
        { problem: { title: "The internet slows when protection is on", text: "Staff notice slow apps and calls, and protection gets switched off to compensate." }, solution: { text: "We select a model with enough capacity for your traffic and security features." } },
        { problem: { title: "You cannot see which apps use your bandwidth", text: "Bandwidth goes to streaming or unknown apps while business tools slow down." }, solution: { text: "We set up application control and usage reports." } },
        { problem: { title: "Remote staff & branches use ad hoc VPNs", text: "Unmanaged access is hard to audit and easy to misuse." }, solution: { text: "We set up secure VPN access and SD-WAN links between your offices." } },
        { problem: { title: "Malware on one PC could spread to your servers", text: "On a flat network, ransomware can spread from one device to the rest." }, solution: { text: "We split the network into zones for servers, staff, guests and CCTV." } },
      ],
    },
    {
      id: "ngfw-process",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "How We Deploy\nYour New Firewall",
        highlightLast: 3,
        subhead: "You see the sizing and the design before anything is ordered, and the old firewall stays ready until the new one is proven.",
      },
      items: [
        { title: "Review Your Network & Current Firewall", text: "We look at users, sites, internet links, existing rules, logs and license expiry dates.", receive: { label: "You receive", text: "Current firewall assessment, with users, bandwidth and security needs" } },
        { title: "Size the Firewall & Design the Policy", text: "We size for throughput with protection turned on, and plan zones, VPN and high availability with you.", receive: { label: "You receive", text: "Recommended model, subscription bundle and network design" } },
        { title: "Supply & License", text: "We order the firewall, the security bundle and the support term, and register them to your company.", receive: { label: "You receive", text: "Hardware or virtual firewall, subscriptions and brand support" } },
        { title: "Configure, Migrate & Cut Over", text: "We build the policy, migrate the rules you still need and test them before switching over in an agreed window.", receive: { label: "You receive", text: "Configured policies, VPN and NAT, with your existing rules migrated" } },
        { title: "Test, Document & Hand Over", text: "After the switch, we check connectivity, apps and filtering, and walk your team through the dashboard and reports.", receive: { label: "You receive", text: "Test results, configuration backup and handover notes" } },
      ],
      after: [
        // Hidden for now: sample sizing summary card. Uncomment to show it again.
        // {
        //   kind: "sample",
        //   sample: {
        //     title: "Sample Firewall Sizing Summary",
        //     label: "Illustrative example",
        //     rows: [
        //       { label: "Site profile", text: "Head office plus 2 branches, 140 users" },
        //       { label: "Internet", text: "Two 500 Mbps links with failover" },
        //       { label: "Remote access", text: "40 VPN users, 2 site-to-site tunnels" },
        //     ],
        //     bars: {
        //       title: "Throughput with protection turned on",
        //       items: [
        //         { label: "Peak traffic today", value: "800 Mbps", percent: 53 },
        //         { label: "Needed with headroom", value: "1.1 Gbps", percent: 73 },
        //         { label: "Recommended rating", value: "1.5 Gbps", percent: 100, ok: true },
        //       ],
        //       note: "Compare the datasheet’s threat protection figure, not the headline firewall throughput.",
        //     },
        //     chips: [{ text: "HA pair", active: true }, { text: "IPS" }, { text: "App control" }, { text: "Web filtering" }, { text: "Sandboxing" }, { text: "4 network zones" }],
        //   },
        // },
        {
          kind: "band",
          title: "Planning a firewall upgrade or new deployment?",
          fitButtons: true, // phones: long labels swap to their short label instead of running past the card
          text: "Whether you need a new business firewall, a replacement for an out-of-support appliance or a multi-site deployment, we’ll assess your requirements and recommend a suitable solution.",
          buttons: [{ text: "Discuss Your Firewall Requirements", shortText: "Discuss Requirements", href: QUOTE, hideUrl: true }, CALL],
        },
      ],
    },
    {
      id: "what-is-ngfw",
      type: "what",
      head: {
        tag: "What is a next-generation firewall",
        heading: "NGFW vs\nTraditional Firewall",
        highlightLast: 2,
        subhead: "An NGFW applies rules based on the application, user and content, as well as the port a connection uses.",
      },
      lead: {
        strong:
          "A next-generation firewall (NGFW) is a network firewall that controls traffic by application, user and content, with built-in intrusion prevention and threat inspection.",
      },
      paragraphs: [
        "A traditional firewall mainly checks where a connection comes from, where it goes and which port it uses. Most business traffic now runs over the same few web ports and is encrypted, so port rules alone cannot tell Microsoft 365 from a file-sharing app or a malware download. An NGFW makes that distinction by identifying the application behind each connection, with the option to inspect its content for threats.",
      ],
      diagram: "ngfw",
      diagramScroll: true, // phones: the diagram scrolls sideways inside its card, with the slim bar
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Capability",
            label: "Traditional firewall vs next-generation firewall",
            highlight: 1,
            columns: [
              { label: "Traditional firewall", sub: "Port & address rules", short: "Traditional firewall" },
              { label: "Next-generation firewall (NGFW)", sub: "App, user & content rules", short: "NGFW" },
            ],
            rows: [
              { label: "Traffic control", values: [{ text: "Primarily based on IP addresses, ports and protocols" }, { text: "Also identifies applications, users and content" }] },
              { label: "Application awareness", values: [{ text: "Limited or unavailable, depending on the firewall" }, { text: "Identifies and controls traffic by application" }] },
              { label: "User-based policies", values: [{ text: "Primarily based on network addresses and rules" }, { text: "Can apply access policies based on user identity" }] },
              { label: "Encrypted traffic", values: [{ text: "May allow encrypted traffic without inspecting its contents" }, { text: "Can inspect supported encrypted traffic through TLS inspection when configured" }] },
              {
                label: "Threat prevention",
                values: [
                  { text: "May require separate security solutions or additional capabilities" },
                  { text: "Integrates features such as intrusion prevention (IPS) and malware detection; advanced capabilities may require subscriptions" },
                ],
              },
              { label: "Network visibility", values: [{ text: "Primarily provides connection and traffic logs" }, { text: "Provides greater visibility into applications, users and detected threats" }] },
            ],
          },
        },
      ],
    },
    {
      id: "ngfw-features",
      type: "grid",
      head: {
        tag: "NGFW features",
        heading: "Key Features & Capabilities\nof a Next-Generation Firewall",
        highlightLast: 4,
        subhead: "Some features are active only when configured, and others need a security subscription that affects the overall cost.",
      },
      columns: 3,
      items: [
        { icon: "LayoutGrid", title: "Application Control", description: "Identifies apps such as Zoom, YouTube or Dropbox on any port, and lets you allow, limit or block each one.", badge: { text: "Depends on brand & license" } },
        { icon: "ScanSearch", title: "Intrusion Prevention (IPS)", description: "Inspects traffic for exploit attempts against servers, PCs and devices, and blocks known attack patterns.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "LockKeyhole", title: "TLS Inspection", description: "Decrypts web traffic for inspection, with exceptions such as banking sites. The added load is considered in sizing.", badge: { text: "Depends on brand & license" } },
        { icon: "Filter", title: "Web & DNS Filtering", description: "Blocks malicious, phishing and unwanted website categories for staff, by user group and time of day.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "Box", title: "Malware & Sandboxing", description: "Scans downloads and sends unknown files to an isolated sandbox for analysis, depending on license and configuration.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "Globe", title: "VPN & Zero Trust Access", description: "Connects remote staff and partners securely, with site-to-site tunnels between offices and ZTNA where the brand supports it.", badge: { text: "Depends on brand & license" } },
        { icon: "Grid2x2", title: "Network Segmentation", description: "Separates servers, staff, guest Wi-Fi, CCTV and IoT into zones, which limits how far an infected device can reach.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Split", title: "SD-WAN", description: "Uses two or more internet links together, steers each app to the best link and fails over automatically.", badge: { text: "Depends on brand & license" } },
        { icon: "ChartColumn", title: "Visibility & Reporting", description: "Shows app usage and bandwidth by user, reports blocked threats and keeps logs for reviews and audits.", badge: { text: "Depends on brand & license" } },
      ],
      after: [
        {
          kind: "cards",
          columns: 4,
          items: [
            { kicker: "AI features", icon: "Sparkles", dark: true, title: "AI-Assisted Threat Protection", description: "Some NGFW brands add AI and machine learning to catch threats that have no known signature yet.", badge: { text: "Depends on brand & license" } },
            { title: "New & Unknown Threats", description: "Machine learning can flag new malware and exploit patterns before a signature exists." },
            { title: "Threats in Encrypted Traffic", description: "Traffic patterns reveal suspicious encrypted sessions without decrypting all of them." },
            { title: "Faster Protection Updates", description: "Cloud threat services analyze new attacks and push updated protection to your firewall." },
          ],
        },
      ],
    },
    {
      id: "ngfw-deployment",
      type: "choices",
      head: {
        tag: "Firewall deployment options",
        heading: "NGFW Deployment Options:\nHardware & Virtual",
        highlightLast: 3,
        subhead: "Most offices use a hardware appliance. A virtual firewall suits server and data center networks.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "HardDrive",
              badge: "Most offices",
              title: "Hardware Appliance",
              text: { text: "A physical firewall at the internet edge of each office, sized to your traffic." },
              rows: [{ label: "Choose this when", checks: ["You have staff in an office or warehouse", "You need ports, PoE or Wi-Fi on the device", "You want a dedicated device on site"] }],
            },
            {
              icon: "Server",
              title: "Virtual Firewall",
              text: { text: "The same firewall software on your virtualization platform, such as VMware, Hyper-V or KVM." },
              rows: [{ label: "Choose this when", checks: ["You run an on-premises data center", "You need to segment server traffic", "You want to scale by license, not hardware"] }],
            },
            {
              icon: "Cloud",
              dark: true,
              title: "Protecting cloud workloads?",
              text: { text: "Servers and apps in Microsoft Azure or AWS need a firewall inside the cloud network." },
              button: { text: "Cloud firewall solutions", href: "/cloud-firewall" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          icon: "Layers",
          text: { text: "Where downtime is costly, we pair two appliances in high availability, so the second unit can take over if the first fails." },
        },
      ],
    },
    {
      id: "ngfw-brands",
      type: "choices",
      head: {
        tag: "NGFW brands in Dubai",
        heading: "Compare Leading\nNGFW Brands",
        highlightLast: 2,
        subhead: "Each is a full NGFW platform. The better fit depends on your network and the security tools you already use.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Partner",
              title: "Fortinet FortiGate",
              text: { text: "FortiGate NGFWs run on FortiOS and Fortinet’s own security processors, with models from small branch units to data center chassis." },
              rows: [
                { label: "Forms", text: "Appliance, virtual, cloud and FortiGate-as-a-Service" },
                { label: "Security subscriptions", text: "FortiGuard bundles, such as UTP or Enterprise Protection, or individual services" },
                { label: "Often a fit for", text: "Multi-branch networks that need built-in SD-WAN", blue: true },
              ],
              button: { text: "Fortinet firewall products", href: "/fortinet-firewall-products" },
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              partner: "Partner",
              title: "Sophos Firewall",
              text: { text: "Sophos Firewall runs on XGS Series appliances with the Xstream architecture, and is also available as a virtual or cloud firewall." },
              rows: [
                { label: "Forms", text: "XGS appliance, virtual, software and cloud" },
                { label: "Security subscriptions", text: "Base License plus a protection bundle, such as Xstream Protection, or individual modules" },
                { label: "Often a fit for", text: "Offices and branches already using Sophos Endpoint (Synchronized Security)", blue: true },
              ],
              button: { text: "Sophos firewall products", href: "/sophos-firewall-products" },
            },
            {
              logo: partnerLogo("palo-alto-networks-logo.png", "Palo Alto Networks logo"),
              partner: "Partner",
              title: "Palo Alto Networks",
              text: { text: "Palo Alto Networks NGFWs run PAN-OS, from PA-Series appliances for branch offices to data center models, with central management in Panorama or Strata Cloud Manager." },
              rows: [
                { label: "Forms", text: "PA-Series appliance, VM-Series virtual and Cloud NGFW" },
                { label: "Security subscriptions", text: "Cloud-Delivered Security Services added by subscription, such as Advanced Threat Prevention, Advanced URL Filtering and Advanced WildFire" },
                { label: "Often a fit for", text: "Offices, data center and cloud firewalls managed from one platform", blue: true },
              ],
              button: { text: "Palo Alto Networks firewalls", href: "/palo-alto-networks-partner-dubai" },
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Partner",
              title: "Cisco Secure Firewall",
              text: { text: "Cisco Secure Firewall runs Threat Defense software, with appliances for branches, head offices and data centers." },
              rows: [
                { label: "Forms", text: "Appliance, private cloud (virtual) and public cloud" },
                { label: "Security subscriptions", text: "Essentials, plus IPS, Malware Defense and URL Filtering subscriptions" },
                { label: "Often a fit for", text: "Corporate networks built on Cisco switching and identity (ISE)", blue: true },
              ],
              button: { text: "Cisco firewall products", href: "/cisco-firewall-products" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which fits?",
          text: "We compare the most suitable brands for your network, with sizing and license costs for each.",
          fitButtons: true, // phones: the button swaps to its short label instead of running past the card
          buttons: [{ text: "Request a Firewall Consultation", shortText: "Get a Consultation", href: QUOTE, hideUrl: true }],
        },
      ],
    },
    {
      id: "ngfw-sizing",
      type: "quote",
      head: {
        tag: "Firewall sizing & licensing",
        heading: "Firewall Sizing, Licensing\n& Cost Factors",
        highlightLast: 3,
        subhead: "A firewall that is too small slows the network when security features are active. Correct sizing and licensing protect both performance and budget.",
      },
      checks: {
        title: "What We Size Against",
        items: [
          "Number of users & connected devices",
          "Internet links, speeds & any second ISP",
          "Throughput with IPS, malware & TLS inspection on",
          "Remote VPN users & site-to-site tunnels",
          "Number of offices & SD-WAN needs",
          "High availability: one unit or a pair",
          "Ports needed: 10G, fiber, PoE or Wi-Fi",
          "Expected growth over the license term",
        ],
        tip: { label: "Tip:", text: "datasheets list several throughput figures. Compare the threat protection figure first, and check the TLS inspection figure separately if you plan to decrypt traffic." },
      },
      table: {
        title: "What a Firewall Quote Includes",
        rows: [
          { label: "Firewall Appliance or Virtual License", text: "Purchased once, or as a subscription for some virtual and as-a-service options." },
          { label: "Security Subscription Bundle", text: "IPS, web filtering, sandboxing and threat intelligence updates, for a fixed term." },
          { label: "Brand Support", text: "Firmware updates, technical support from the brand and hardware replacement terms." },
          { label: "Management & Logging (Optional)", text: "Central management or extended log storage for multiple firewalls." },
          { label: "Design, Configuration & Migration", text: "GS IT’s work to size, configure, migrate and hand over." },
        ],
      },
    },
    {
      id: "firewall-types",
      type: "table",
      head: {
        tag: "Firewall types",
        heading: "NGFW vs Cloud Firewall\nvs WAF vs AI Security",
        highlightLast: 5,
        subhead: "An NGFW protects your internal networks and users. Cloud workloads, web applications and AI tools need their own type of protection.",
      },
      label: "Which type of firewall protects what",
      columns: ["Firewall type", "Protects", "Choose this if"],
      rows: [
        { label: "Next-Generation Firewall", cells: ["Office and data center networks, users and the internet edge", "“You need to protect your offices and staff”"] },
        { label: "Cloud Firewall", href: "/cloud-firewall", cells: ["Cloud networks and workloads", "“Your servers have moved to the cloud”"] },
        { label: "Web Application Firewall", href: "/web-application-firewall-dubai", cells: ["Websites, web apps and APIs", "“You run a portal, online store or public API”"] },
        { label: "AI Application Security", href: "/ai-application-security-dubai", cells: ["AI apps, chatbots and agents", "“You're launching an AI assistant or agent”"] },
      ],
      after: [
        {
          kind: "links",
          title: "Related IT & Security Services",
          columns: 3,
          items: [
            { title: "Cybersecurity Solutions", text: "Our full security portfolio", href: "/cyber-security-solutions-dubai" },
            { title: "VPN Solutions", text: "Secure remote access for staff", href: "/secure-remote-access-dubai" },
            { title: "Endpoint Security", text: "Protection on every PC and laptop", href: "/endpoint-security" },
            { title: "SOC as a Service", text: "Monitoring and threat detection", href: "/soc-as-a-service" },
            { title: "Switching & Routing", text: "The network behind the firewall", href: "/switching-and-routing-solutions" },
            { title: "Network Solutions", text: "Design and build of business networks", href: "/network-solutions" },
          ],
        },
      ],
    },
    { id: "client-reviews", type: "reviews", head: { tag: "Client reviews", heading: "Trusted by\n1,500+ UAE Businesses", highlightLast: 3, subhead: "" } },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT\nfor Your Firewall Project",
        highlightLast: 4,
        subhead: "GS IT supports your firewall project with clear advice, transparent pricing and local engineers.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "ShieldCheck",
          title: "Brand-neutral advice",
          dim: "",
          text: ["We supply Fortinet, Sophos, Palo Alto Networks and Cisco firewalls, and recommend one based on your security needs."],
        },
        {
          variant: "light",
          icon: "Network",
          title: "Complete network infrastructure support",
          dim: "",
          text: ["GS IT also has specialists in switching and routing, structured cabling and Wi-Fi, which helps the firewall fit your network."],
          links: [
            { text: "switching and routing", href: "/switching-and-routing-solutions" },
            { text: "structured cabling", href: "/structured-cabling-company" },
            { text: "Wi-Fi", href: "/wifi-solutions" },
          ],
        },
        {
          variant: "light",
          icon: "FileText",
          title: "Transparent, itemized quotations",
          dim: "",
          text: ["Review a clear cost breakdown of hardware, subscriptions, support and services before approving the project."],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "Dubai-based delivery team",
          dim: "",
          text: ["Our engineers work from SIT Tower, Dubai Silicon Oasis, and deliver projects on site in Dubai and across the UAE."],
        },
      ],
    },
    {
      id: "ngfw-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Next-Generation Firewall\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      left: 7,
      showAllOnMobile: true, // all 14 questions on phones, no "See All" button
      items: [
        { question: "What is a next-generation firewall?", answer: "A next-generation firewall (NGFW) is a security device or virtual appliance that filters network traffic by the application, user and content behind it, as well as by IP address and port. It combines stateful filtering with intrusion prevention, application control and threat inspection in one device. GS IT supplies and configures NGFWs for businesses in Dubai." },
        { question: "Which NGFW brands does GS IT provide?", answer: "GS IT provides Fortinet FortiGate, Sophos Firewall, Palo Alto Networks NGFWs and Cisco Secure Firewall. Each brand offers models from small offices to large networks, in hardware and virtual form. Working with four brands lets us recommend the platform that fits your network, existing tools and budget, rather than one product for every site.",
          links: [
            { text: "Fortinet FortiGate", href: "/fortinet-firewall-products" },
            { text: "Sophos Firewall", href: "/sophos-firewall-products" },
            { text: "Palo Alto Networks NGFWs", href: "/palo-alto-networks-partner-dubai" },
            { text: "Cisco Secure Firewall", href: "/cisco-firewall-products" },
          ],
        },
        { question: "How much does a next-generation firewall cost in Dubai?", answer: "Cost depends on the model size your traffic needs, the security subscription bundle, the term length, brand support and the configuration work involved, so a small office and a multi-site business can differ widely. After reviewing your users, sites and internet links, GS IT sends an itemized quotation covering hardware, licenses, support and services." },
        { question: "Can GS IT replace or upgrade our existing firewall?", answer: "Yes. We review your current firewall, its rules and license status, and recommend an upgrade or a replacement. Rules that are still in use are migrated with the brand’s own tools where suitable, and the new policy is tested before the planned switch." },
        { question: "Does GS IT provide firewall installation and configuration?", answer: "Yes. GS IT installs the firewall and configures security policies, NAT, VPN access, network zones, SD-WAN, web filtering and TLS inspection to suit your network. Where two appliances are used, we set up high availability. Every configuration is tested with your applications before handover, and we show your team how to use the management console.",
          links: [{ text: "SD-WAN", href: "/sd-wan-branch-connectivity-dubai" }],
        },
        { question: "Can GS IT support a firewall we already own?", answer: "Yes. We can review and reconfigure firewalls you already own, renew their subscriptions, apply firmware updates and troubleshoot problems. If a model has reached end of support, we explain the risk and the replacement options. Support is quoted per firewall and site, based on the scope you need." },
        { question: "How long does firewall installation and migration take?", answer: "It depends on the number of sites, the size of the existing rule set, VPN and SD-WAN needs, and whether high availability is required. A single office with a simple policy takes far less time than a multi-site migration. We agree on a schedule and a cutover window in the quotation, and plan the work around your business hours." },
        { question: "Does a next-generation firewall need annual licensing or renewal?", answer: "Yes, in most cases. The hardware or base license runs the firewall, but intrusion prevention, web filtering, sandboxing and threat updates need a security subscription, and firmware updates need brand support. These are sold for one year or longer terms and must be renewed, so we align renewal dates across your firewalls." },
        { question: "What is the difference between Fortinet, Sophos, Palo Alto Networks and Cisco firewalls?", answer: "All four offer full NGFW protection. FortiGate offers models for small branches through to data centers, with built-in SD-WAN. Sophos Firewall shares threat information with Sophos endpoint products and can be managed from the same cloud console. Palo Alto Networks manages hardware, virtual and cloud firewalls from one platform. Cisco Secure Firewall uses Talos threat intelligence and fits well in networks built on Cisco. The right choice depends on your environment.",
          links: [
            { text: "FortiGate", href: "/fortinet-firewall-products" },
            { text: "Sophos Firewall", href: "/sophos-firewall-products" },
            { text: "Palo Alto Networks", href: "/palo-alto-networks-partner-dubai" },
            { text: "Cisco Secure Firewall", href: "/cisco-firewall-products" },
          ],
        },
        { question: "How is an NGFW different from a traditional firewall?", answer: "A traditional firewall allows or blocks connections by IP address, port and protocol. An NGFW also identifies the application and user behind the traffic, inspects content for exploits and malware, and can decrypt TLS traffic for inspection. That lets you write rules such as “allow Microsoft 365, block file-sharing apps” instead of opening ports." },
        { question: "Does a small business in Dubai need a next-generation firewall?", answer: "Most businesses whose staff use the internet, cloud apps or remote access benefit from one. Each brand we supply makes entry-level models for small offices that include VPN, web filtering and intrusion prevention when licensed. We size the firewall to your users and internet speed, so you do not pay for capacity you will not use." },
        {
          question: "Can a next-generation firewall stop ransomware?",
          answer: "It reduces the risk, but no firewall can guarantee prevention on its own. An NGFW can block malicious sites and files, detect exploit attempts, sandbox unknown files and limit an infected device’s access to other network zones. Ransomware protection also needs endpoint security, email security, patching and backups.",
          links: [
            { text: "endpoint security", href: "/endpoint-security" },
            { text: "email security", href: "/email-security" },
            { text: "backups", href: "/backup-as-a-service" },
          ],
        },
        { question: "When should a business replace its firewall?", answer: "Replace it when the model reaches end of support, when it slows down with inspection turned on, or when you need features it cannot run. Unsupported firewalls no longer get security updates, which leaves your network exposed to published vulnerabilities. We check the end-of-support date for your model as part of the assessment." },
        {
          question: "What is the difference between an NGFW and a web application firewall?",
          answer: "An NGFW protects your network, users and internet edge across all kinds of traffic. A web application firewall (WAF) protects specific websites, web applications and APIs from attacks such as SQL injection and cross-site scripting. Businesses that host public web apps often need both. See our web application firewall page.",
          links: [{ text: "web application firewall page", href: "/web-application-firewall-dubai" }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Fortinet firewall products", href: "/fortinet-firewall-products" },
          { text: "Sophos firewall products", href: "/sophos-firewall-products" },
          { text: "Cisco firewall products", href: "/cisco-firewall-products" },
          { text: "VPN solutions", href: "/secure-remote-access-dubai" },
          { text: "Cybersecurity solutions", href: "/cyber-security-solutions-dubai" },
        ],
      },
    },
  ],
  contact: {
    tag: "Firewall consultation",
    heading: "Replacing or Adding\na Firewall?",
    highlightLast: 2,
    text: "Tell us your current firewall model and license expiry date, how many users and sites you have, and your internet links. A GS IT engineer will review it and send sizing options with an itemized quote.",
    steps: [
      { title: "Send Your Details", text: "Use the form, call or email us." },
      { title: "We Review & Size", text: "We may ask for a configuration export or a short call." },
      { title: "You Receive Options", text: "Recommended model, bundle, term and itemized cost." },
    ],
    image: "/assets/images/cyber-security/next-generation-firewall-cta.webp",
    contacts: CONTACTS,
    formId: "ngfw-quote",
    formTitle: "Request a Firewall Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New next-generation firewall",
        { label: "Replace an end-of-life firewall", value: "Replace end-of-life firewall" },
        { label: "License or subscription renewal", value: "Firewall license renewal" },
        { label: "Configuration or rule migration", value: "Firewall configuration or migration" },
        { label: "Support for an existing firewall", value: "Firewall support" },
        "Other",
      ],
    },
    messageLabel: "Tell us about your network",
    messagePlaceholder: "FortiGate 60F, subscription ends in March. 120 users, 2 offices, two 500 Mbps links.",
    submit: "Submit request",
  },
};
