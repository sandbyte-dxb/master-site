// Generated word for word from the design handoff (pages/cloud-firewall.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/cloud-firewall/page.tsx.
import type { CyberSolutionContent } from "../types";
import { portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, partnerLogo } from "../shared/network-security-shared";

const HERO = "/assets/images/cyber-security/cloud-firewall-dubai-hero.jpg";
const QUOTE = "#cf-quote";

export const cloudFirewall: CyberSolutionContent = {
  slug: "cloud-firewall",
  hero: {
    tag: "Cloud firewall Dubai",
    heading: "Cloud Firewall Solutions &\nDeployment in Dubai",
    highlightLast: 3,
    description:
      "Protect your cloud servers, applications and network connections with a firewall designed for your cloud. GS IT helps businesses in Dubai and across the UAE plan, deploy and manage cloud firewall protection across public, private, hybrid and multi-cloud environments.",
    
    buttons: [
      { text: "Compare firewall platforms", href: "#cf-products", outline: false, hideUrl: true },
      { text: "Book a consultation", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years of experience" },
      { value: "Cloud & hybrid", desc: "Network protection" },
      { value: "End-to-end", desc: "Design to deployment" },
      { value: "Centralized", desc: "Security management" },
    ],
    image: {
      src: HERO,
      alt: "Open hand presenting a white cloud and padlock icon over a faint global network grid",
      width: 1856,
      height: 630,
    },
    // Phone banner (below 768px). JPEG copy of cloud-firewall-mobile-banner.webp: it is also the share image, and some platforms don't show WebP previews
    mobbanner: "/assets/images/cyber-security/cloud-firewall-banner-mobile.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "cf-what",
      type: "what",
      head: {
        tag: "How it works",
        heading: "What Is a\nCloud Firewall?",
        highlightLast: 2,
        subhead: "As your business adds more cloud services, keeping them secure takes more time and planning. GS IT simplifies this with a cloud firewall suited to your team and future growth.",
      },
      lead: {
        strong: "A cloud firewall controls network traffic to, from and between cloud workloads.",
        text: "It can run as a virtual appliance or a managed cloud service.",
      },
      paragraphs: [
        "Cloud applications and data are often accessed directly over the internet, without passing through your office firewall. A cloud firewall adds protection in Azure, AWS or a private cloud by applying your security rules to the traffic routed through it. The level of protection depends on the security controls you enable.",
      ],
      facts: [
        { label: "Hardware", text: "No dedicated physical firewall appliance is required for the cloud deployment itself." },
        { label: "Runs as", text: "Software on a virtual machine, or a service run by the provider." },
        { label: "Coverage", text: "Depends on routing, enabled security controls and deployment design." },
      ],
      diagram: "cloud",
      diagramScroll: true, // phones: the diagram scrolls sideways inside its card, with the slim bar (as on /next-generation-firewall)
      after: [
        {
          kind: "cards",
          title: "Why Businesses Add a Cloud Firewall",
          columns: 4,
          items: [
            {
              icon: "Lock",
              title: "Unrestricted server access",
              heading: "h4",
              description: "Cloud servers with public IP addresses can have management ports such as RDP left open.",
              cost: { label: "", text: "The firewall publishes only the ports you choose." },
            },
            {
              icon: "LayoutGrid",
              title: "Flat networks with no internal checks",
              heading: "h4",
              description: "If one server is compromised, attackers can reach the rest.",
              cost: { label: "", text: "The firewall separates networks and checks traffic between them." },
            },
            {
              icon: "Link",
              title: "Unchecked links & outbound traffic",
              heading: "h4",
              description: "VPN users can reach any server, and servers can reach any site.",
              cost: { label: "", text: "The firewall limits each link to the apps and domains it needs." },
            },
            {
              icon: "Eye",
              title: "No central inspection point",
              heading: "h4",
              description: "Rules are spread across many security groups.",
              cost: { label: "", text: "The firewall inspects and logs the connected networks in one place." },
            },
          ],
        },
      ],
    },
    {
      id: "cf-services",
      type: "grid",
      head: {
        tag: "Our expertise",
        heading: "Cloud Firewall Services\nFrom GS IT",
        highlightLast: 3,
        subhead: "From the first assessment to ongoing changes, GS IT helps you plan and operate cloud firewall protection around your business applications.",
      },
      columns: 3,
      tint: true,
      items: [
        { icon: "ClipboardCheck", title: "Assessment & Rule Review", description: "Review cloud networks, exposed services, access rules and traffic flows to identify gaps and priorities." },
        { icon: "Gauge", title: "Architecture & Sizing", description: "Select the deployment model, plan inspection paths and estimate capacity, resilience and licensing requirements." },
        { icon: "SlidersHorizontal", title: "Deployment & Configuration", description: "Configure the firewall, routing, access policies and agreed security features for your environment." },
        { icon: "Shuffle", title: "Migration & Testing", description: "Move policies and traffic in stages, test critical applications and maintain an agreed rollback plan." },
        { icon: "ChartColumn", title: "Logging & Integration", description: "Configure supported traffic and threat logs, dashboards and integration with your monitoring tools." },
        { icon: "RefreshCw", title: "Ongoing Management", description: "Provide policy changes, rule reviews and platform maintenance within an agreed support scope." },
      ],
    },
    {
      id: "cf-environments",
      type: "grid",
      head: {
        tag: "Cloud network security",
        heading: "Cloud Environments\nWe Secure",
        highlightLast: 2,
        subhead: "Plan firewall protection around where your applications run and how your networks connect.",
      },
      columns: 4,
      tint: true,
      items: [
        {
          icon: "Cloud",
          title: "Public Cloud",
          description: "Limit workload access and inspect traffic between virtual networks, sites and the internet.",
        },
        { icon: "Server", title: "Private Cloud", description: "Apply firewall policies to virtual infrastructure in your data center or hosted setup." },
        { icon: "Layers", title: "Hybrid Cloud", description: "Control the traffic that moves between offices, data centers and public cloud workloads." },
        { icon: "Globe", title: "Multi-Cloud", description: "Coordinate security policies across cloud platforms, with controls adapted to each one." },
      ],
    },
    {
      id: "cf-keyfeatures",
      type: "grid",
      head: {
        tag: "Security capabilities",
        heading: "Key Cloud Firewall\nFeatures",
        highlightLast: 1,
        subhead: "Choose the controls your applications need, with the right firewall platform, license and configuration.",
      },
      columns: 3,
      items: [
        {
          icon: "SlidersHorizontal",
          title: "Traffic & Application Control",
          description: "Allow required connections and restrict unwanted traffic. Application-aware controls are available on supported platforms.",
        },
        { icon: "LayoutGrid", title: "Network Segmentation", description: "Separate workloads and restrict traffic between network zones to reduce unnecessary access." },
        { icon: "Crosshair", title: "Intrusion Prevention", description: "Inspect traffic for known attack patterns and block matching threats when prevention is enabled." },
        { icon: "ShieldCheck", title: "Threat Intelligence", description: "Use supported intelligence feeds to identify or block connections associated with malicious destinations." },
        { icon: "Filter", title: "Web & DNS Protection", description: "Restrict access to domains, web categories or URLs using the filtering options supported by your product." },
        {
          icon: "Lock",
          title: "TLS Inspection",
          description: "Inspect selected encrypted connections where supported, with certificate management, exclusions and performance planning.",
        },
        { icon: "Package", title: "Malware Protection", description: "Scan inspected traffic for malicious content with supported analysis services." },
        { icon: "Link", title: "Secure Connectivity", description: "Integrate office and cloud connections using supported VPN features or separate cloud gateways." },
        { icon: "Expand", title: "Availability & Capacity", description: "Design failover and capacity around expected traffic, inspection settings and the selected deployment model." },
        { icon: "List", title: "Logs & Reporting", description: "Collect configured traffic and threat events for troubleshooting, security reviews and reporting." },
        { icon: "Code", title: "Policy Management", description: "Apply and maintain firewall policies through supported tools, templates or APIs to keep rules consistent across environments." },
        {
          icon: "Info",
          title: "Confirmed during assessment",
          description: "Feature availability depends on the firewall product, tier, license, region and configuration. GS IT confirms the required capabilities during assessment.",
          dark: true,
          link: { text: "Request an assessment", href: QUOTE, hideUrl: true },
        },
      ],
    },
    {
      id: "cf-products",
      type: "choices",
      head: {
        tag: "Technology partners",
        heading: "Cloud Firewall Platforms\nWe Deploy & Manage",
        highlightLast: 4,
        subhead: "Select the right firewall for your cloud environment, security requirements and operating model. GS IT helps you compare the options and plan the deployment.",
      },
      columns: 3,
      groups: [
        {
          title: "Virtual Firewall Platforms",
          items: [
            {
              logo: partnerLogo("sophos-logo-2.svg", "Sophos logo"),
              title: "Sophos Firewall",
              titleAs: "h4",
              text: { text: "A virtual firewall for AWS, Microsoft Azure and supported private clouds. GS IT confirms the subscription and management scope." },
            },
            {
              logo: partnerLogo("fortinet-logo-2.svg", "Fortinet logo"),
              title: "Fortinet FortiGate-VM",
              titleAs: "h4",
              text: { text: "A next-generation firewall for public and private clouds, well suited to aligning cloud security with an existing Fortinet environment." },
            },
            {
              logo: partnerLogo("palo-alto-networks-logo.svg", "Palo Alto Networks logo"),
              title: "Palo Alto Networks VM-Series",
              titleAs: "h4",
              text: { text: "Next-generation protection for cloud and virtual environments, with subscriptions, capacity and management confirmed during design." },
            },
          ],
        },
        {
          title: "Cloud-Native Firewall Services",
          items: [
            {
              logo: partnerLogo("microsoft-logo-2.png", "Microsoft logo"),
              title: "Microsoft Azure Firewall",
              titleAs: "h4",
              text: { text: "A Microsoft-managed network firewall for Azure environments, with tiers that offer different levels of filtering and inspection." },
            },
            {
              logo: partnerLogo("aws-logo.svg", "Amazon Web Services (AWS) logo"),
              title: "AWS Network Firewall",
              titleAs: "h4",
              text: { text: "An AWS-managed network firewall for Amazon VPC environments, with rules and logging planned around your workloads." },
            },
            {
              icon: "Layers",
              dark: true,
              title: "Not sure which platform fits?",
              text: { text: "Tell us where your workloads run and how you manage security today. We compare the options for your environment." },
              button: { text: "Help me choose a firewall", href: QUOTE, hideUrl: true },
            },
          ],
        },
      ],
    },
    {
      id: "cf-types",
      type: "choices",
      head: {
        tag: "Virtual firewall vs cloud-native vs FWaaS",
        heading: "Choose the Right\nDeployment Model",
        highlightLast: 2,
        subhead: "The models differ in who runs the firewall, where traffic is inspected and how responsibilities are shared.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Server",
              title: "Virtual Firewall",
              text: {
                text: "Firewall software runs on a virtual machine that your team or service provider manages, with more control over deployment and features.",
              },
            },
            {
              icon: "Cloud",
              title: "Cloud-Native Firewall",
              text: {
                text: "The cloud provider operates the firewall infrastructure. Your team or GS IT configures policies, traffic inspection and monitoring.",
              },
            },
            {
              icon: "Globe",
              title: "Firewall as a Service (FWaaS)",
              text: {
                text: "The provider delivers firewall protection as a service. Some options cover remote users and branches, while others protect cloud workloads.",
              },
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          text: {
            text: "These terms can overlap. A cloud-native firewall can also be described as FWaaS. Compare the deployment, inspection coverage and operating responsibilities. To protect your office network, see our next-generation firewall page.",
            links: [{ text: "next-generation firewall", href: "/next-generation-firewall" }],
          },
        },
      ],
    },
    {
      id: "cf-uses",
      type: "grid",
      head: {
        tag: "Cloud firewall use cases",
        heading: "Where Cloud Firewalls\nAdd Value",
        highlightLast: 2,
        subhead: "GS IT's cloud firewall solutions support SMEs and enterprises that run servers, desktops or applications in public, private or hybrid cloud environments.",
      },
      columns: 3,
      tint: true,
      items: [
        { icon: "Server", title: "Cloud Servers & Applications", description: "Restrict access to ERP systems, databases and business applications according to their communication needs." },
        { icon: "Link", title: "Office-to-Cloud Connections", description: "Limit connected offices and sites to the cloud systems they need to use." },
        { icon: "Monitor", title: "Virtual Desktops", description: "Apply supported outbound access and web policies to traffic routed from cloud desktops." },
        { icon: "Layers", title: "Hybrid & Multi-Cloud Networks", description: "Coordinate inspection and policy management across connected environments." },
        { icon: "Lock", title: "Sensitive Workloads", description: "Separate sensitive systems and configure inspection and logging to support your security controls." },
        { icon: "RefreshCw", title: "Cloud Migration", description: "Plan firewall policies and testing as applications move into a new cloud environment." },
      ],
      after: [
        {
          kind: "note",
          text: { text: "Compliance depends on your full set of controls. A cloud firewall supports standards such as PCI DSS but does not make a system compliant on its own." },
        },
      ],
    },
    {
      id: "cf-process",
      type: "procedure",
      head: {
        tag: "How we work",
        heading: "How GS IT Delivers\nYour Cloud Firewall",
        highlightLast: 3,
        subhead: "The design, access rules and estimated cost are shared for your approval before any changes are made.",
      },
      items: [
        { title: "Assess", text: "", receive: { label: "You receive", text: "a review of cloud networks, applications, current rules and security requirements." } },
        { title: "Recommend", text: "", receive: { label: "You receive", text: "a proposed platform, deployment model and itemized estimate." } },
        { title: "Design", text: "", receive: { label: "You receive", text: "a plan for traffic paths, access rules, capacity, resilience and logging requirements." } },
        { title: "Deploy & Test", text: "", receive: { label: "You receive", text: "a staged implementation with application tests and a rollback plan." } },
        { title: "Hand Over & Support", text: "", receive: { label: "You receive", text: "configuration documents, with support or review services under the agreed scope." } },
      ],
    },
    {
      id: "cf-pricing",
      type: "blocks",
      head: {
        tag: "Cost & scope",
        heading: "Cloud Firewall Pricing\n& Licensing",
        highlightLast: 2,
        subhead: "Your cost depends on the firewall platform, license, cloud region, traffic volume and management scope.",
      },
      after: [
        {
          kind: "band",
          title: "An itemized estimate for your environment",
          text: "The estimate lists licenses, cloud resources, usage-based charges and services for your review before approval. Monthly cloud charges can vary with traffic, and each estimate is prepared for a specific environment.",
          buttons: [{ text: "Request an Itemized Cloud Firewall Quote", shortText: "Request a Quote", href: QUOTE, hideUrl: true }],
          fitButtons: true, // phones: the long label swaps to its shortText instead of wrapping
        },
      ],
    },
    {
      id: "cf-related",
      type: "choices",
      head: {
        tag: "Related services",
        heading: "Firewall Protection From\nOffice to Cloud",
        highlightLast: 3,
        subhead: "A cloud firewall protects your cloud networks. Related services extend protection to your offices, web applications and remote users.",
      },
      columns: 2,
      groups: [
        {
          items: [
            {
              icon: "ShieldCheck",
              dark: true,
              title: "Securing your office network?",
              text: { text: "A next-generation firewall at your office edge protects users, Wi-Fi and the internet link on site." },
              button: { text: "Next-generation firewall", href: "/next-generation-firewall" },
            },
            {
              icon: "Globe",
              title: "Running a website or web app in the cloud?",
              text: { text: "A web application firewall filters website and API requests, helping stop common attacks on your apps." },
              button: { text: "Web application firewall", href: "/web-application-firewall-dubai" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "links",
          columns: 4,
          plainFirst: true,
          items: [
            { title: "Cloud Solutions", text: "Build and run the cloud environment your firewall protects", href: "/cloud-and-ai-solutions" },
            { title: "Cloud Migration", text: "Move servers and apps to the cloud with a planned security setup", href: "/cloud-migration" },
            { title: "SOC as a Service", text: "Monitoring of firewall and security alerts", href: "/soc-as-a-service" },
            { title: "VPN Solutions", text: "Secure links between offices, remote staff and the cloud", href: "/secure-remote-access-dubai" },
          ],
        },
      ],
    },
    {
      id: "cf-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Cloud Firewall\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      left: 6,
      showAllOnMobile: true, // all 11 questions on phones, no "See All" button
      items: [
        {
          question: "What is a cloud firewall?",
          answer:
            "A cloud firewall is a network firewall delivered as software or a managed service to protect workloads hosted in the cloud. It inspects the traffic routed through it and blocks connections your rules do not allow. GS IT deploys and manages virtual and cloud-native firewalls for businesses in Dubai, across Azure, AWS, private and hybrid cloud.",
          links: [
            { text: "Azure", href: "/azure-cloud-solutions" },
          ],
        },
        {
          question: "What are the main features of a cloud firewall?",
          answer:
            "The main features are traffic rules, address translation, domain and web filtering, threat intelligence, intrusion prevention, encrypted traffic inspection, central management and logging. High availability and scaling are automatic in some cloud-native services but must be designed for virtual firewalls. Some products also add malware scanning, application control, VPN and SD-WAN. The features you receive vary by product and license.",
          links: [
            { text: "SD-WAN", href: "/sd-wan-branch-connectivity-dubai" },
          ],
        },
        {
          question: "What is the difference between a cloud firewall and a next-generation firewall?",
          answer:
            "The terms describe two different things: where a firewall runs and what it can do. A cloud firewall runs in the cloud, while a next-generation firewall (NGFW) adds application control, intrusion prevention and TLS inspection, as hardware or software. A virtual next-generation firewall in Azure or AWS is both, although some cloud firewalls offer fewer features. For office hardware, see our next-generation firewall page.",
          // "our …": the phrase also appears earlier in the answer, and only the first match is linked
          links: [{ text: "our next-generation firewall", href: "/next-generation-firewall" }],
        },
        {
          question: "Is a virtual firewall the same as firewall as a service (FWaaS)?",
          answer:
            "No, although the terms can overlap. A virtual firewall is software on a virtual machine, with sizing, licensing and updates handled by you or your service provider. With firewall as a service (FWaaS), the provider runs and scales the platform, while you or GS IT manage the policies, inspection settings and monitoring.",
        },
        {
          question: "Which cloud firewall platform should I choose?",
          answer:
            "The right choice depends on your cloud platforms, existing security tools and in-house skills. A cloud-native service such as Microsoft Azure Firewall or AWS Network Firewall suits workloads that run mainly in one cloud, with no firewall virtual machines to maintain. A virtual firewall such as Fortinet FortiGate-VM, Sophos Firewall or Palo Alto Networks VM-Series suits multi-cloud setups, VPN or SD-WAN in the cloud, or alignment with an existing firewall estate. GS IT reviews your setup before recommending one.",
          links: [
            { text: "Microsoft Azure Firewall", href: "/azure-cloud-solutions" },
            { text: "Fortinet FortiGate-VM", href: "/fortinet-virtual-cloud-firewalls" },
            { text: "Sophos Firewall", href: "/sophos-firewall-products" },
            { text: "Palo Alto Networks VM-Series", href: "/palo-alto-networks-partner-dubai" },
          ],
        },
        {
          question: "Do I need a cloud firewall if I already use network security groups?",
          answer:
            "Often, yes. Network security groups in Azure, and security groups in AWS, filter traffic by IP address, port and protocol. They are a useful first layer and their traffic can be logged. A cloud firewall adds domain-based rules, threat intelligence and one central point to inspect and manage policy across many networks. The two controls work best together.",
        },
        {
          question: "How much does a cloud firewall cost in Dubai?",
          answer:
            "Cost depends on the product, tier and traffic. Cloud-native services such as Azure Firewall and AWS Network Firewall can incur hourly and data-processing charges. Virtual firewalls are licensed through a cloud marketplace or as your own license, and their cloud resources are billed separately by the provider. GS IT sends an itemized estimate after reviewing your environment.",
        },
        {
          question: "Can a cloud firewall protect my office network as well?",
          answer:
            "Yes, for traffic between your office and the cloud. When your office connects over a VPN or private link, the cloud firewall controls which cloud systems each site can access. Office internet traffic usually still needs a firewall at the edge, unless it is routed through an FWaaS platform. GS IT supplies both types and can manage them under an agreed support plan.",
          links: [
            { text: "firewall at the edge", href: "/next-generation-firewall" },
          ],
        },
        {
          question: "Can our data and firewall stay in the UAE?",
          answer:
            "Often, yes. Microsoft Azure has two UAE regions: UAE North in Dubai, and UAE Central in Abu Dhabi, where access is restricted and mainly supports in-country disaster recovery. Firewall availability also depends on the service, tier and subscription. GS IT verifies regional availability and your data residency requirements during design, before anything is deployed.",
          links: [
            { text: "Microsoft Azure", href: "/azure-cloud-solutions" },
          ],
        },
        {
          question: "Does GS IT manage the cloud firewall after deployment?",
          answer:
            "Yes. After handover, GS IT can review rules, apply updates, check logs and adjust policies as your applications change, under an agreed support plan. Your cloud subscription and any firewall license remain yours. If your IT team prefers to manage the firewall, we can train them using the handover documentation.",
        },
        {
          question: "Does a cloud firewall replace a web application firewall?",
          answer:
            "No. A cloud firewall controls network traffic between users, servers and the internet. A web application firewall (WAF) sits in front of websites and APIs and blocks web attacks such as SQL injection and cross-site scripting. Public web apps in the cloud often need both. See our web application firewall page for WAF options.",
          // "our …": the phrase also appears earlier in the answer, and only the first match is linked
          links: [{ text: "our web application firewall", href: "/web-application-firewall-dubai" }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Next-generation firewall", href: "/next-generation-firewall" },
          { text: "Azure cloud solutions", href: "/azure-cloud-solutions" },
          { text: "Cybersecurity solutions", href: "/cyber-security-solutions-dubai" },
        ],
      },
    },
  ],
  contact: {
    tag: "Get a quote",
    heading: "Planning to Secure\nYour Cloud Network?",
    highlightLast: 3,
    text: "Tell us which cloud you use, what runs there and how your offices connect. A GS IT security engineer will review your request and discuss the next steps toward a recommended design and itemized estimate.",
    steps: [
      { title: "We review your environment", text: "A short call, or read-only access to your cloud if you prefer." },
      { title: "You receive a design and estimate", text: "Model, tier or VM size, license type and expected costs." },
      { title: "We deploy and hand over", text: "Staged switch-over, tested flows and rule documentation." },
    ],
    image: "/assets/images/cyber-security/cloud-firewall-dubai-cta.jpg",
    contacts: CONTACTS,
    formId: "cf-quote",
    formTitle: "Request a Cloud Firewall Quote",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New cloud firewall deployment",
        "Help choosing a firewall platform",
        "Review of an existing cloud firewall",
        "Ongoing cloud firewall management",
        "Other",
      ],
    },
    messageLabel: "Tell us about your cloud setup",
    messagePlaceholder: "We run ERP and file servers in Azure UAE North and have two offices connected by VPN.",
    submit: "Submit request",
  },
};
