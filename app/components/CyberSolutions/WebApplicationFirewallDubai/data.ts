// Generated word for word from the design handoff (pages/web-application-firewall-dubai.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/web-application-firewall-dubai/page.tsx.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, partnerLogo } from "../shared/network-security-shared";

// Banner photo for tablet and desktop
const BANNER = "/assets/images/cyber-security/web-application-firewall-dubai.webp";
// Phones, and the share image (og:image, twitter:image). No mobile file yet, so it reuses the desktop photo:
// put the mobile file path here (JPEG, so every platform shows the preview) and both update.
const MOBILE_BANNER =
  "/assets/images/cyber-security/web-application-mobile.jpg";
const QUOTE = "#waf-quote";

export const webApplicationFirewall: CyberSolutionContent = {
  slug: "web-application-firewall-dubai",
  hero: {
    tag: "WAF solutions · Dubai",
    heading: "Web Application Firewall\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Protect your website, customer portal and APIs from attacks that lead to lost sales, data breaches or downtime. GS IT recommends, deploys, tunes and supports WAF solutions for businesses across the UAE.",
    // keypoints: ["Multi-brand advice, not a single-product pitch", "Cloud, virtual or physical WAF to suit your hosting", "Itemised quote before you commit"],
    buttons: [
      { text: "Compare WAF brands", href: "#waf-brands", outline: false, hideUrl: true },
      { text: "Book a consultation", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Securing UAE businesses" },
      { value: `${portfolioData.cybersecurity_engineers}+`, desc: "Certified security engineers" },
      { value: "Real-time", desc: "Web attack detection" },
      { value: "Flexible", desc: "Cloud, virtual or physical WAF" },
    ],
    image: {
      src: BANNER,
      // one alt for the banner (every screen) and the share image, written from the photo
      alt: "Man at a desk pointing to a firewall on a monitor that blocks attack traffic before it reaches a website, with the Dubai skyline behind",
      width: 2784,
      height: 1148,
    },
    mobileImage: MOBILE_BANNER,
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "waf-features",
      type: "grid",
      head: {
        tag: "WAF capabilities",
        heading: "Key Features of a\nWeb Application Firewall",
        highlightLast: 3,
        subhead: "Most WAFs share a core feature set. Advanced features vary by brand, product and license, so we check them for every proposal.",
      },
      columns: 3,
      items: [],
      allTabsInHtml: true, // the Advanced Features cards are in the page HTML too, hidden until their tab is picked
      tabs: [
        {
          label: "Core Features",
          sub: "Found in most business WAFs",
          items: [
            { icon: "ScanSearch", title: "Layer 7 Request Inspection", description: "Reads URLs, form fields, headers, cookies and API calls." },
            { icon: "ListChecks", title: "Managed Attack Rules", description: "Brand-maintained rules for common attacks, updated over time." },
            { icon: "SlidersHorizontal", title: "Custom Rules & Allow Lists", description: "Block or allow traffic by IP address, country, path or header." },
            { icon: "Gauge", title: "Rate Limiting", description: "Limits repeated requests from one source to login, search or API endpoints." },
            { icon: "Lock", title: "HTTPS Inspection", description: "Decrypts TLS traffic so encrypted attacks can be inspected." },
            { icon: "BellRing", title: "Logging & Alerts", description: "Records blocked and flagged requests for review and audit." },
          ],
        },
        {
          label: "Advanced Features",
          sub: "Depend on the product and license",
          items: [
            { title: "Bot Management", description: "Separates good bots from bad ones beyond simple rate limits." },
            { title: "API Discovery & Schema Rules", description: "Finds API endpoints and enforces their expected structure." },
            { title: "Machine-Learning Detection", description: "Learns normal application behavior to catch unknown attacks." },
            { title: "Malware Scanning of Uploads", description: "Scans files uploaded through forms and portals." },
            { title: "Payment Page Script Protection", description: "Monitors browser scripts on checkout pages for tampering." },
            { title: "Reverse-Proxy Authentication", description: "Asks users to log in at the WAF before reaching the app." },
          ],
        },
      ],
    },
    {
      id: "waf-apps",
      type: "overview",
      head: {
        tag: "Who needs a WAF",
        heading: "Which Applications\nNeed a WAF?",
        highlightLast: 3,
        subhead: "Any application reachable from the internet that handles logins, payments or personal data is a strong candidate.",
      },
      layout: "side",
      tiles: [
        { variant: "light", icon: "ShoppingCart", title: "E-commerce & Payment Pages", dim: "", text: ["Online stores and checkout pages that take card payments or hold customer accounts."] },
        { variant: "light", icon: "UserRound", title: "Customer Portals & Booking Systems", dim: "", text: ["Member, patient, student or tenant portals with logins and personal data."] },
        { variant: "light", icon: "Smartphone", title: "APIs & Mobile App Back Ends", dim: "", text: ["APIs used by your mobile app, partners or system integrations."] },
        { variant: "light", icon: "Briefcase", title: "Published Business Apps", dim: "", text: ["ERP, HR, webmail and file portals that staff and partners reach over the internet."] },
        {
          variant: "dark",
          tall: true,
          label: "Compliance note",
          title: "PCI DSS Requirement 6.4.2",
          dim: "",
          text: [
            "Since March 31, 2025, PCI DSS v4.x requires an automated technical solution that detects and prevents web-based attacks on public-facing web applications. A WAF is a common way to meet this requirement.",
            "A WAF supports compliance but does not deliver it on its own. Your assessor or acquiring bank can confirm how the requirement applies to your environment.",
          ],
        },
      ],
    },
    {
      id: "waf-services",
      type: "stepTabs",
      allStepsInHtml: true, // steps 02 to 05 are in the page HTML too, hidden until each is picked
      head: {
        tag: "WAF services in Dubai",
        heading: "WAF Assessment,\nDeployment & Support",
        highlightLast: 3,
        subhead: "GS IT security engineers manage your WAF project through assessment, deployment and support, with clear deliverables along the way.",
      },
      items: [
        {
          title: "WAF Assessment",
          text: "We list your public websites, portals and APIs, check how each is hosted and identify what needs protecting first.",
          receive: { label: "You receive", text: "Application inventory and risk priorities" },
        },
        {
          title: "Multi-Brand Recommendation",
          text: "We compare cloud, virtual and physical options from leading WAF brands against your hosting, traffic and budget.",
          receive: { label: "You receive", text: "Written recommendation and itemized quote" },
        },
        {
          title: "Supply & Deployment",
          text: "We supply the hardware, VM license or cloud subscription and place the WAF in front of your applications.",
          receive: { label: "You receive", text: "WAF connected, in watch-only mode where supported" },
        },
        {
          title: "Configuration & Tuning",
          text: "We set up rules, certificates and exceptions, test them on your real traffic and then switch on blocking.",
          receive: { label: "You receive", text: "Tuned policy and handover pack" },
        },
        {
          title: "Ongoing Support",
          text: "We adjust rules when your applications change, review alerts with you and manage license renewals.",
          receive: { label: "You receive", text: "Up-to-date policy and active licenses" },
        },
      ],
      after: [
        {
          kind: "checks",
          title: "To Get Started, Send Us:",
          checks: [
            "The domains and applications to protect",
            "Where each one is hosted",
            "Login, payment or API features",
            "Any compliance target, such as PCI DSS",
          ],
          button: { text: "Start with an assessment", shortText: "Start Assessment", href: QUOTE, hideUrl: true },
        },
      ],
    },
    {
      id: "waf-attacks",
      type: "grid",
      head: {
        tag: "Web application attacks",
        heading: "What a WAF\nProtects Against",
        highlightLast: 2,
        subhead: "A WAF can detect and block many common web attacks. The level of protection varies with the product and subscriptions you choose.",
      },
      columns: 3,
      items: [
        { icon: "Database", title: "SQL & Command Injection", description: "Malicious input that tries to read or change your database can be blocked before it reaches the application." },
        { icon: "Code", title: "Cross-Site Scripting (XSS)", description: "Script hidden in forms, URLs or cookies can be detected and blocked." },
        { icon: "Bot", title: "Bad Bots & Credential Stuffing", description: "Automated logins and scraping can be slowed or stopped with challenges and rate limits." },
        { icon: "Braces", title: "API Abuse", description: "Unexpected calls and floods against API endpoints can be limited or rejected." },
        { icon: "Bug", title: "Known Vulnerability Exploits", description: "Managed rule updates can shield unpatched plugins and frameworks while you patch." },
        { icon: "Activity", title: "Application-Layer DoS", description: "Floods of valid-looking requests can be throttled before they overload your server." },
      ],
    },
    {
      id: "waf-process",
      type: "stepList",
      head: {
        tag: "WAF implementation process",
        heading: "A Phased Rollout\nTo Active WAF Protection",
        highlightLast: 4,
        subhead: "Protection is introduced in stages, starting in watch-only mode where the product and plan support it, and you approve what gets blocked.",
      },
      items: [
        {
          title: "Tell Us What You Need to Protect",
          text: "Share your domains and where they are hosted. We confirm which applications the WAF should cover.",
          part: { label: "Your part:", text: "A short call or email with your list of applications" },
        },
        {
          title: "We Connect the WAF in Watch-Only Mode",
          text: "The WAF records what it would block while visitors use your site. DNS or network changes are planned with you.",
        },
        {
          title: "We Review the Results With You",
          text: "We show you what was flagged, correct any false positives and agree on what should be blocked.",
          part: { label: "Your part:", text: "Confirm how key pages and logins should behave" },
        },
        {
          title: "Protection Goes Live in Stages",
          text: "We switch on blocking step by step, starting with the highest-risk attacks, and check traffic after each change.",
        },
        {
          title: "We Hand Over & Stay Available",
          text: "You receive a policy summary and admin access, and our engineers continue to support the WAF.",
        },
      ],
      aside: {
        title: "Sample WAF Tuning Summary",
        label: "Illustrative example",
        rows: [
          { label: "Site", text: "portal.example.ae" },
          { label: "Policy", text: "Standard web application" },
        ],
        stages: [
          { strong: "Watch", text: "Week 1: Log only" },
          { strong: "Tune", text: "Week 2: Exceptions added" },
          { strong: "Block", text: "Week 3: Enforcing", active: true },
        ],
        table: {
          columns: ["Event", "Rule group", "Outcome"],
          rows: [
            { cells: [{ before: "SQL injection in ", code: "/search?q=" }, "Injection"], status: { text: "Blocked", tone: "red" } },
            { cells: ["High-rate login attempts from one IP range", "Bots & rate limits"], status: { text: "Challenged", tone: "amber" } },
            { cells: ["Rich-text editor post flagged as XSS", "Cross-site scripting"], status: { text: "Exception added", tone: "blue" } },
            { cells: [{ before: "Scanner probing ", code: "/wp-admin" }, "Known exploits"], status: { text: "Blocked", tone: "red" } },
          ],
        },
        foot: "Example data only. Real reports depend on the WAF product and your traffic.",
      },
      after: [
        {
          kind: "band",
          title: "Not sure which WAF fits your applications?",
          text: "Send us a few details about your applications and hosting. We’ll compare suitable options and prepare a clear proposal.",
          fitButtons: true, // phones: a long label swaps to its shortText instead of wrapping
          buttons: [
            { text: "Get a WAF recommendation", shortText: "Get WAF Advice", href: QUOTE, hideUrl: true },
            { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
          ],
        },
      ],
    },
    {
      id: "waf-deployment",
      type: "choices",
      head: {
        tag: "WAF deployment options",
        heading: "Cloud, Virtual or\nPhysical WAF?",
        highlightLast: 2,
        subhead: "Each option protects the same kind of applications. The difference is where the WAF runs and who manages it.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Cloud",
              badge: "Run by the provider as a service",
              title: "Cloud WAF",
              text: { text: "Traffic is routed through the provider’s network by a DNS change. No hardware or WAF software to maintain." },
              rows: [
                { label: "Choose this when", text: "Sites are with a hosting provider and you want the fastest setup." },
                { label: "Keep in mind", text: "Your origin server must accept web traffic only through the WAF, and requests pass through the provider’s network." },
              ],
            },
            {
              icon: "Server",
              badge: "A VM in your environment",
              title: "Virtual WAF",
              text: { text: "Runs on your VMware, Hyper-V or KVM hosts, or in a cloud account such as Microsoft Azure or AWS." },
              rows: [
                { label: "Choose this when", text: "Applications run in your data center or cloud account, and inspection must stay inside your environment." },
                { label: "Keep in mind", text: "The VM needs CPU and memory sized to your traffic, plus updates and monitoring." },
              ],
            },
            {
              icon: "HardDrive",
              badge: "Hardware in your rack",
              title: "Physical WAF",
              text: { text: "A hardware appliance between your firewall and web servers, sized to the throughput you need to protect." },
              rows: [
                { label: "Choose this when", text: "On-premises applications carry high traffic, and you want dedicated capacity and full control." },
                { label: "Keep in mind", text: "The appliance needs rack space, power and a hardware support contract, and its capacity should allow for future growth." },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "WAF Partners",
      logos: [
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo("sophos-logo.svg", "Sophos logo"),
        partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
        partnerLogo("microsoft-logo.png", "Microsoft logo"),
      ],
        logoClass: "h-[20px] lg:h-[26px] 3xl:h-[30px] max-w-full object-contain mx-auto", // wide wordmarks: shorter than the default logo strip
    },
    {
      id: "waf-brands",
      type: "choices",
      head: {
        tag: "WAF brands in Dubai",
        heading: "Compare\nWAF Brands",
        highlightLast: 2,
        subhead: "A WAF can be a dedicated product, a cloud platform or a feature within a firewall, depending on the brand.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Partner",
              title: "Fortinet FortiWeb",
              text: { text: "A dedicated WAF and API protection product from Fortinet." },
              rows: [
                { label: "Forms", text: "Appliance, virtual machine or container, including deployment on Microsoft Azure and AWS" },
                { label: "Who runs it", text: "You or GS IT run the appliance or VM" },
                { label: "Protection scope", text: "WAF, bot mitigation, API protection and client-side protection" },
                { label: "Often a fit when", text: "You host several applications or APIs yourself, or already run FortiGate", blue: true },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Partner",
              title: "Fortinet FortiAppSec Cloud",
              text: { text: "Fortinet’s cloud security platform, which includes the former FortiWeb Cloud." },
              rows: [
                { label: "Forms", text: "SaaS only" },
                { label: "Who runs it", text: "Fortinet runs the platform; policies are managed in a portal" },
                { label: "Protection scope", text: "WAF, API security, Advanced Bot Protection, global server load balancing and threat analytics" },
                { label: "Often a fit when", text: "You want a cloud WAF with bot and API protection and already use Fortinet products", blue: true },
              ],
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              partner: "Partner",
              title: "Sophos Web Server Protection",
              text: { text: "A WAF capability built into Sophos Firewall, not a standalone WAF product." },
              rows: [
                { label: "Forms", text: "XGS hardware, virtual or software firewall, with cloud options on Azure and AWS" },
                { label: "Who runs it", text: "You or GS IT run the firewall" },
                { label: "Protection scope", text: "Reverse proxy with protection policies, IPS and reverse-proxy authentication; up to 60 WAF rules per firewall, IPv4 only" },
                { label: "Often a fit when", text: "You already run Sophos Firewall, publish a few web applications and can add the Web Server Protection subscription", blue: true },
              ],
            },
            {
              logo: partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
              title: "Cloudflare WAF",
              text: { text: "A cloud WAF that runs on Cloudflare’s global network." },
              rows: [
                { label: "Forms", text: "SaaS only, onboarded through DNS" },
                { label: "Who runs it", text: "Cloudflare runs the network; rules are managed in a dashboard" },
                { label: "Protection scope", text: "Managed and custom rules, rate limiting and leaked-credential checks; some features, such as log-only testing, depend on the plan" },
                { label: "Often a fit when", text: "You need a quick setup for public websites and APIs on almost any host", blue: true },
              ],
            },
          ],
        },
      ],
      after: [{ kind: "band", title: "Need help choosing a WAF brand?", text: "Get advice based on your hosting, traffic and the security tools you already use.", fitButtons: true, buttons: [{ text: "Ask for a recommendation", shortText: "Ask for Advice", href: QUOTE, hideUrl: true }] }],
    },
    {
      id: "waf-licensing",
      type: "quote",
      head: {
        tag: "WAF licensing & subscriptions",
        heading: "How WAF\nLicensing Works",
        highlightLast: 2,
        subhead: "Most WAFs involve recurring subscription or support costs, and the licensing model depends on how the product is deployed.",
      },
      tableFirst: true,
      table: {
        rows: [
          { label: "Appliance & Subscriptions", text: "Buy the hardware once, then renew security services and support as they expire." },
          { label: "Term License for a VM", text: "A license for a set VM size, renewed each term. Larger sizes cost more." },
          { label: "Cloud Marketplace", text: "Run the WAF in your cloud account and bring a license or pay as you go." },
          { label: "SaaS Plan", text: "A monthly or yearly plan, with features set by the plan tier." },
        ],
      },
      checks: {
        title: "What Affects Your Quote",
        items: [
          "Number of applications and domains",
          "Traffic and protected throughput",
          "Form factor and subscription term",
          "Add-ons such as bot or API protection",
          "Support level after go-live",
        ],
        foot: "You receive an itemized quote that separates hardware, licenses and services.",
      },
    },
    { id: "client-reviews", type: "reviews", head: { tag: "Client reviews", heading: "Trusted by\n1,500+ UAE Businesses", highlightLast: 3, subhead: "" } },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT for\nWAF Solutions?",
        highlightLast: 2,
        subhead: "A WAF is most effective when it fits your applications and is tuned to your traffic. GS IT supports you with both, before and after go-live.",
      },
      layout: "row",
      tiles: [
        { variant: "dark", icon: "Scale", title: "Multi-Brand Assessment", dim: "", text: ["We assess several WAF vendors against your applications before recommending one."] },
        { variant: "light", icon: "Server", title: "Cloud, Virtual or Physical", dim: "", text: ["Our engineers deploy all three WAF types, matched to where your applications run."] },
        { variant: "light", icon: "ShieldCheck", title: "Tuned on Your Traffic", dim: "", text: ["Policies are tested before blocking, in watch-only mode where the product and plan support it, to reduce the risk of locking out real users."] },
        { variant: "light", icon: "Wrench", title: "Support After Go-Live", dim: "", text: ["Rule changes, renewals and reviews continue alongside your firewall and IT support."] },
      ],
    },
    {
      id: "waf-related",
      type: "blocks",
      head: {
        tag: "Related security services",
        heading: "Complete Your\nSecurity Layers",
        highlightLast: 2,
        subhead: "A WAF protects your web applications. These services cover your network, cloud and AI applications.",
      },
      after: [
        {
          kind: "links",
          columns: 3,
          items: [
            { title: "Next-Generation Firewall", text: "Office and data center security with intrusion prevention and VPN.", href: "/next-generation-firewall", more: "Explore NGFW" },
            { title: "Cloud Firewall", text: "Network security for servers, apps and traffic in Azure, AWS, private and hybrid cloud.", href: "/cloud-firewall", more: "Explore cloud firewall" },
            {
              title: "AI Application Security",
              text: "Protection for AI apps against prompt injection and data leaks.",
              href: "/ai-application-security-dubai",
              more: "Explore AI app security",
            },
          ],
          foot: { text: "Need ongoing help across your wider IT? See our IT AMC services in Dubai.", links: [{ text: "IT AMC services in Dubai", href: "/it-amc-dubai" }] },
        },
      ],
    },
    {
      id: "waf-faq",
      type: "faq",
      head: {
        tag: "WAF FAQs",
        heading: "Web Application Firewall\nQuestions",
        highlightLast: 1,
        subhead: "",
      },
      left: 4,
      showAllOnMobile: true, // all 8 questions on phones, no "See All" button
      items: [
        {
          question: "What is a web application firewall (WAF)?",
          answer:
            "A web application firewall is a security layer placed in front of a website or API. It inspects incoming HTTP and HTTPS requests and can block malicious ones, including SQL injection, cross-site scripting and bad bot traffic, before they reach the application. For businesses in Dubai and the UAE, it helps protect online stores, customer portals and mobile app back ends that are open to the internet.",
        },
        {
          question: "What is the difference between a WAF and a network firewall?",
          answer:
            "A network firewall controls which traffic can enter or leave your network, based on ports, addresses, applications and users. A WAF looks inside web requests to your own applications and can block attacks hidden in allowed HTTPS traffic. They solve different problems, so most businesses with public web applications use both.",
          links: [
            { text: "network firewall", href: "/next-generation-firewall" },
          ],
        },
        {
          question: "Do I need a WAF if my website is hosted by a provider or in the cloud?",
          answer:
            "Usually, yes. Hosting providers secure their servers, but your application code, plugins and logins remain your responsibility. A cloud WAF works in front of almost any host through a DNS change. For applications you run in Microsoft Azure or another public cloud, a virtual WAF is another option.",
          links: [
            { text: "Hosting providers", href: "/web-hosting" },
            { text: "Microsoft Azure", href: "/azure-cloud-solutions" },
          ],
        },
        {
          question: "Which WAF should I choose: FortiWeb, FortiAppSec Cloud, Sophos or Cloudflare?",
          answer:
            "It depends on where your applications run and what you already use. FortiWeb suits several applications or APIs that you host yourself. FortiAppSec Cloud and Cloudflare WAF suit sites on almost any host. Sophos Web Server Protection suits businesses already on Sophos Firewall. GS IT compares them for your setup first.",
          links: [
            { text: "Sophos Firewall", href: "/sophos-firewall-products" },
          ],
        },
        {
          question: "Will a WAF slow down my website or block real customers?",
          answer:
            "A correctly sized WAF adds very little delay to each request. The bigger risk is false positives that block genuine users. GS IT reduces this by testing the WAF before blocking is switched on, using watch-only mode where the product and plan support it. We review flagged requests with your team and add exceptions where needed.",
        },
        {
          question: "Will a WAF make my website PCI DSS compliant?",
          answer:
            "No single product makes a business PCI DSS compliant. A WAF helps with requirement 6.4.2, which covers automated protection for public-facing web applications. You also need controls such as secure development, access management and regular testing, and your assessor can advise on which ones apply.",
        },
        {
          question: "How is a WAF licensed, and how much does it cost in Dubai?",
          answer:
            "It depends on the form factor. Appliances need security and support subscriptions, usually for one year or longer, while virtual WAFs use term or pay-as-you-go licenses and cloud WAFs use monthly or annual plans. Cost depends on the number of applications, traffic, add-ons and support. After a short assessment, GS IT provides a quote with each cost listed separately.",
        },
        {
          question: "Can GS IT manage our WAF after deployment?",
          answer:
            "Yes. GS IT can continue to manage your WAF after go-live by reviewing security events and keeping its policies in line with application updates. When you launch new features, our engineers can add any exceptions they need, and we also take care of license renewals. The support scope, including how changes are requested, is agreed with you and written into your proposal before any work starts.",
        },
      ],
    },
  ],
  contact: {
    tag: "Get a WAF quote",
    heading: "Get the Right WAF for\nYour Applications",
    highlightLast: 2,
    text: "Tell us which websites, portals or APIs you need to protect and where they are hosted. We’ll recommend the best-fit WAF and send an itemized quote covering hardware, licenses and services.",
    steps: [
      { title: "Share your requirements", text: "Use the form, call or email us." },
      { title: "Short assessment", text: "We review hosting, traffic and requirements with you." },
      { title: "Recommendation & quote", text: "You receive our proposed option with license and service costs." },
    ],
    noImage: true, // plain white section, no background photo
    mediumForm: true, // form card a little narrower than the default (620px on screens from 1440px)
    contacts: CONTACTS,
    formId: "waf-quote",
    formTitle: "Request a WAF Recommendation",
    formSub: "Complete the details below and our team will review your requirements. Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: ["New WAF deployment", "Replace or renew an existing WAF", "WAF tuning or policy review", "Not sure, need advice"],
    },
    fields: [
      {
        name: "hosting",
        label: "Where are your applications hosted?",
        type: "select",
        show: ["consultation"],
        empty: "Select hosting",
        options: [
          { label: "On-premises or own data center", value: "On-premises or own data center" },
          { label: "Public cloud", value: "Public cloud (AWS, Azure, Google Cloud)" },
          "Hosting provider or managed hosting",
          "Mixed or not sure",
        ],
      },
    ],
    messageLabel: "Applications to protect",
    messagePlaceholder: "Online store and customer portal, plus an API for our mobile app.",
    submit: "Submit request",
  },
};
