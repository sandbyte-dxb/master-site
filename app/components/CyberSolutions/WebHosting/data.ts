// Generated word for word from the design handoff (web-hosting.html, 21 Dec 2026), on the shared solution-page sections.
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/web-hosting/page.tsx.
import type { CyberSolutionPage } from "../types";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS } from "../shared/it-infrastructure-shared";

const SLUG = "web-hosting";
const FORM = "#hosting-enquiry";
const IMG = "/assets/images/web-hosting";
const HERO = `${IMG}/web-hosting-hero.webp`;
const CLOUD_AI = "/cloud-and-ai-solutions";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="M9 12h6"/>',
  panel: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/><path d="M7 13h4M7 15.5h7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  licence: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  sync: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  redirect: '<path d="M4 7h16M4 12h10M4 17h7"/><path d="m16 15 2 2 4-4"/>',
};

export const data: Omit<CyberSolutionPage, "seo" | "jsonLd"> = {
  slug: SLUG,
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Cloud & AI", href: CLOUD_AI }, { label: "Web Hosting" }],
    tag: "Business website hosting · Dubai & UAE · Since 2013",
    heading: "Managed Web Hosting\nin Dubai",
    highlightLast: 2,
    description:
      "GS IT provides managed web hosting for businesses across the UAE, covering setup, security, backups and ongoing support. Our engineers manage the technical side and help keep your website fast, protected and available to your customers.",
    buttons: [
      { text: "Get a hosting quote", href: FORM, outline: false, hideUrl: true },
      { text: "Compare hosting types", href: "#types", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Delivering IT in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "UAE clients" },
      { value: `${portfolioData.employees}+`, desc: "Experts across all domains" },
      { value: "24/7", desc: "Remote support by plan" },
    ],
    image: {
      src: HERO,
      alt: "IT engineer reviewing website server performance on a monitor beside a glass-walled server room",
      width: 1926,
      height: 817,
    },
    mobbanner: `${IMG}/web-hosting-hero-mobile.jpg`, // phones: the right part of the same photo; also the share image
  },
  sections: [
    {
      id: "types",
      type: "typeTabs",
      head: {
        tag: "Hosting types",
        heading: "Server Options\nFor Different Business Needs",
        highlightLast: 4,
        subhead: "Our website hosting solutions vary in server resources, administrator access and monthly cost. Each type suits a different size of website, and both Windows and Linux environments are supported.",
      },
      label: "Hosting types",
      items: [
        {
          name: "Shared Hosting",
          hint: "Lowest entry cost",
          title: "Shared Hosting",
          text: "Several websites use the resources of one server, which keeps the monthly price low. It works well for company profiles and small sites with steady, moderate traffic.",
          specs: [
            { label: "Server control", text: "Managed by our team" },
            { label: "Growth path", text: "Upgrade to a larger plan" },
            { label: "Good fit", text: "Brochure sites & startups" },
            { label: "Keep in mind", text: "Busy neighboring sites can affect speed" },
          ],
          art: "shared",
        },
        {
          name: "VPS Hosting",
          hint: "Isolated resources",
          title: "VPS Hosting",
          text: "With VPS hosting, one physical server is divided into isolated virtual servers. Your site receives its own allocation of processing power and memory, with administrator access for custom software.",
          specs: [
            { label: "Server control", text: "Full administrator access" },
            { label: "Growth path", text: "Resize processors & memory" },
            { label: "Good fit", text: "Growing sites & custom applications" },
            { label: "Keep in mind", text: "Needs regular upkeep, which we can manage" },
          ],
          art: "vps",
        },
        {
          name: "Dedicated Servers",
          hint: "Full physical server",
          title: "Dedicated Servers",
          text: "Dedicated servers are among our enterprise hosting solutions and reserve an entire physical machine for your business. No resources are shared with other customers, which gives consistent performance and full freedom over the configuration.",
          specs: [
            { label: "Server control", text: "Full software control & choice of hardware" },
            { label: "Growth path", text: "Add servers or upgrade hardware" },
            { label: "Good fit", text: "High-traffic stores & heavy workloads" },
            { label: "Keep in mind", text: "Usually costs more than shared or VPS" },
          ],
          art: "dedicated",
        },
        {
          name: "Cloud Hosting",
          hint: "Flexible capacity",
          title: "Cloud Hosting",
          text: "Cloud hosting runs your site across a group of connected servers. Capacity can grow during busy periods and shrink when demand drops, with charges tied to the resources you use.",
          specs: [
            { label: "Server control", text: "Configurable, from managed to full access" },
            { label: "Growth path", text: "Automatic scaling where configured" },
            { label: "Good fit", text: "Online stores & seasonal traffic" },
            { label: "Keep in mind", text: "Usage-based bills need monitoring" },
          ],
          art: "cloud",
        },
      ],
      after: [
        {
          kind: "note",
          text: { text: "GS IT helps you pick the best web hosting platform for your traffic, and each type can be fully managed." },
        },
      ],
    },
    {
      id: "included",
      type: "sideCards",
      head: {
        tag: "Hosting features",
        heading: "Essentials That Support\nA Secure, Reliable Website",
        highlightLast: 4,
        subhead: "Our web hosting services in the UAE bring together the security, backup and domain support a business website needs.",
      },
      items: [
        { icon: I.lock, title: "Free SSL Certificates", text: "An SSL certificate is installed at launch and renewed before it expires." },
        { icon: I.globe, title: "Domain & DNS Control", text: "We manage DNS records and point your domain to the right server." },
        { icon: I.database, title: "Automated Backups", text: "Site files and databases follow a backup schedule agreed with you." },
        { icon: I.shield, title: "Firewall & DDoS Defense", text: "Firewalls and DDoS protection filter hostile traffic aimed at your website." },
        { icon: I.panel, title: "Control Panel Access", text: "A web dashboard lets your team manage files, mailboxes and databases." },
        { icon: I.mail, title: "Email on Your Domain", text: "Mailboxes use your own domain, which gives clients a consistent address." },
      ],
    },
    {
      id: "buyer-checklist",
      type: "factorRows",
      head: {
        tag: "Buyer checklist",
        heading: "What to Consider\nWhen Choosing a Hosting Plan",
        highlightLast: 5,
        subhead:
          "Knowing how to choose a web hosting plan starts with your current traffic and the growth you expect. Our engineers review these factors with you before recommending a setup.",
      },
      items: [
        { title: "Traffic & Peak Demand", text: "Sales events and marketing campaigns can multiply visits within a few hours.", fit: "How high can your traffic peak?" },
        { title: "Purpose of the Website", text: "A company profile and a store that takes payments place very different loads on a server.", fit: "What will visitors do on the site?" },
        { title: "Level of Server Control", text: "Custom applications often need specific software versions and administrator rights.", fit: "Who needs administrator access?" },
        {
          title: "Data Location",
          text: "Regulated firms may need customer data kept local, which makes web hosting in Dubai a practical choice.",
          fit: "Does your data need to stay in the UAE?",
        },
        { title: "Budget & Billing Style", text: "Some finance teams want a fixed monthly figure, while others prefer paying for actual usage.", fit: "Do you prefer fixed or usage-based costs?" },
      ],
    },
    {
      id: "security",
      type: "layers",
      head: {
        tag: "Security & availability",
        heading: "Website Protection\nAcross Network, Server & Data",
        highlightLast: 5,
        subhead:
          "Secure web hosting can combine protection at the network edge, on the server and inside the application. A tested recovery plan supports these controls if something goes wrong.",
      },
      items: [
        { tag: "Network edge", title: "Traffic Filtering", text: "Firewalls and DDoS mitigation help filter hostile requests early.", depth: 1 },
        { tag: "Server", title: "Patching & Hardening", text: "Operating system updates follow a planned schedule.", depth: 2 },
        { tag: "Application", title: "Web Application Firewall", text: "Where needed, it filters common attacks such as SQL injection.", depth: 3 },
        { tag: "Data", title: "Encryption & Isolation", text: "Data is encrypted at rest, with backup copies stored separately.", depth: 4 },
      ],
      dark: {
        title: "High Availability Design",
        text: "For sites that cannot afford long outages, our enterprise hosting solutions can spread servers across physically separate data center zones. A load balancer directs visitors to a healthy server if one of them fails.",
        zones: ["Zone 1", "Zone 2", "Zone 3"],
      },
      light: {
        title: "Restore Testing",
        text: "A backup is only useful when it restores cleanly. We run a test restore at launch and repeat it on a schedule as part of managed web hosting.",
      },
    },
    {
      id: "migration",
      type: "steps",
      plain: true,
      columns: 5, // three to a row from 768px, five from 1280px
      head: {
        tag: "Migration support",
        heading: "Change Hosting Providers\nWith Limited Disruption",
        highlightLast: 3,
        subhead: "When you change your website hosting provider, GS IT plans the move outside your busy hours and keeps your current site running until the new one is ready.",
      },
      items: [
        { number: "01", title: "Audit", description: "We record your site files, databases, email and DNS settings." },
        { number: "02", title: "Stage", description: "A full copy runs on the new server for your team to test." },
        { number: "03", title: "Cut Over", description: "Our engineers switch DNS records during a low-traffic window." },
        { number: "04", title: "Verify", description: "We check forms and HTTPS while the old host stays active." },
        { number: "05", title: "Maintain", description: "Managed hosting includes uptime monitoring and updates." },
      ],
      after: [
        {
          kind: "pair",
          items: [
            { kind: "note", icon: I.sync, text: { text: "If email is part of the move, mailboxes are transferred with their messages at a time that reduces missed email." } },
            { kind: "note", icon: I.redirect, text: { text: "Existing page addresses are kept or redirected to help protect the search visibility you have earned." } },
          ],
        },
      ],
    },
    {
      id: "use-cases",
      type: "useCards",
      head: {
        tag: "Use cases",
        heading: "Hosting Suited To\nYour Type of Website",
        highlightLast: 4,
        subhead: "The best web hosting in Dubai for your business matches the way your website is used, including its traffic, features and access needs.",
      },
      items: [
        { title: "Corporate Websites", text: "Company profiles need dependable uptime and quick loading for visitors.", fit: "Shared or VPS" },
        { title: "Online Stores", text: "Checkout pages need strong encryption and extra capacity during sales.", fit: "VPS or cloud" },
        { title: "Customer Portals & Web Apps", text: "Logins and dashboards rely on databases and developer access to the server.", fit: "VPS or cloud" },
        { title: "Campaign & Event Sites", text: "Launch pages draw heavy traffic for a short time before visits settle.", fit: "Cloud" },
        { title: "Multi-Brand Groups", text: "Several brand websites can share one plan while keeping separate domains.", fit: "VPS or cloud" },
        { title: "Staff & Partner Sites", text: "Access can be limited to approved users or office networks.", fit: "VPS or cloud" },
      ],
    },
    {
      id: "responsibility",
      type: "ownerMatrix",
      head: {
        tag: "Shared responsibility",
        heading: "Clear Ownership\nFor Hosting & Website Tasks",
        highlightLast: 5,
        subhead: "Clear roles help avoid gaps between teams. As your web hosting provider, GS IT confirms the final scope in your proposal.",
      },
      aside: {
        title: "Typical Task Split",
        text: "GS IT manages the hosting while your team or agency stays in charge of the website.",
        lead: "Leads the task",
        support: "Supports or approves",
      },
      label: "Hosting task split table",
      columns: ["Activity", "GS IT", "Your business"],
      rows: [
        { label: "Server setup & configuration", cells: [{ text: "Leads", lead: true }, { text: "Approves" }] },
        { label: "Security patches & updates", cells: [{ text: "Leads", lead: true }, { text: "Notified" }] },
        { label: "SSL renewal & DNS changes", cells: [{ text: "Leads", lead: true }, { text: "Requests" }] },
        { label: "Backups & restore tests", cells: [{ text: "Leads", lead: true }, { text: "Reviews results" }] },
        { label: "Website content & design", cells: [{ text: "Advises" }, { text: "Leads", lead: true }] },
        { label: "Domain registration renewal", cells: [{ text: "On request" }, { text: "Leads", lead: true }] },
      ],
    },
    {
      id: "pricing",
      type: "sideCards",
      head: {
        tag: "Pricing factors",
        heading: "Understand the Cost\nBefore You Choose a Plan",
        highlightLast: 5,
        subhead: "Pricing for web hosting in Dubai depends on a few planning decisions. Knowing them early makes budgeting easier.",
      },
      columns: 2,
      stackOnPhone: true, // up to 430px: icon above the title and text
      items: [
        {
          icon: I.server,
          title: "Hosting Type & Server Size",
          text: "Shared plans usually cost the least and dedicated servers the most, and server size affects each price.",
        },
        {
          icon: I.download,
          title: "Storage & Data Transfer",
          text: "Image-heavy sites need more disk space. Data transfer also grows with visitor numbers and downloads.",
        },
        {
          icon: I.calendar,
          title: "Billing Commitment",
          text: "Pay-as-you-go suits changing demand. Reserving cloud capacity for one or three years lowers the rate.",
        },
        {
          icon: I.licence,
          title: "Licenses & Add-Ons",
          text: "Windows licenses and extra IP addresses can add to the bill. Existing licenses can sometimes be reused.",
        },
      ],
      after: [
        {
          kind: "band",
          title: "Need a hosting cost estimate?",
          text: "Share your website address and typical monthly visitors, and we will return a clear web hosting cost estimate.",
          buttons: [{ text: "Request a quote", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "metricsAside",
      head: {
        tag: "Why GS IT",
        heading: "Support from a Team\nThat Knows Your Environment",
        highlightLast: 4,
        subhead:
          "GS IT has supported UAE businesses since 2013. As a web hosting company in Dubai that also manages networks, we can check the server, the code and the connection when a site is slow.",
      },
      metrics: [
        { value: `${portfolioData.employees}+`, text: "Experts across all domains, including cloud, networking and cybersecurity." },
        { value: `${portfolioFormatted.clients}+`, text: "Public and private sector clients supported across the Emirates." },
        { value: "98%", text: "Client retention, as businesses rely on GS IT for their changing needs." },
        { value: "0–10 min", text: "Remote response on all priorities for managed hosting clients." },
      ],
      aside: {
        title: "One Contact for Hosting & IT",
        text: "Hosting, domains and email often depend on the same network and security setup. Working with a web hosting company that manages both helps resolve issues faster.",
        checks: ["Hosting & domains", "Business email & DNS", "Firewalls & backup"],
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions\nAbout Web Hosting",
        highlightLast: 3,
        subhead: "",
      },
      left: 5,
      showAllOnMobile: true, // all 10 questions on phones, no "See All" button
      items: [
        {
          question: "What is web hosting, and what does a managed service add?",
          answer:
            "Web hosting is the service that stores your website on a server and makes it available to visitors through your domain name. A managed service adds a team that looks after updates, backups and security, leaving your staff free to focus on content and customers.",
        },
        {
          question: "How much does web hosting cost for a business?",
          answer:
            "There is no single price, because the cost depends on your hosting type and the resources your website needs. After a short review of your site, we send a written quote with the estimated monthly or annual cost. The quote also lists the services included, so you can compare options clearly.",
        },
        {
          question: "Can our website be hosted on servers located in the UAE?",
          answer:
            "Yes, UAE web hosting is available through cloud regions inside the country. This can keep customer data local, provided backups and email are also set up in the UAE, and it shortens load times for visitors in the region. We confirm the region during setup and record it in your hosting documentation.",
          links: [{ text: "cloud regions", href: CLOUD_AI }],
        },
        {
          question: "Do you offer free web hosting?",
          answer:
            "No, GS IT offers paid plans only. Free web hosting often limits storage, displays advertising or leaves you without help when something breaks. With managed hosting, GS IT sets up SSL certificates and backups and supports your site after launch.",
        },
        {
          question: "Does web hosting include business email?",
          answer:
            "Yes, our web hosting service can include mailboxes on your own domain, which is often enough for smaller teams. If you already use a dedicated email platform, you can keep it. In that case, we add the DNS records that link it to your domain.",
          links: [{ text: "dedicated email platform", href: "/microsoft-365" }],
        },
        {
          question: "Can you host a website that another agency built?",
          answer:
            "Yes, our web hosting services in Dubai cover sites from any developer or agency once we receive the site files and database exports. Your agency can keep handling design and content while our engineers look after the server, and we define each party's role in the project scope before launch.",
        },
        {
          question: "How often are backups taken on enterprise web hosting plans?",
          answer:
            "Enterprise plans can run backups several times a day, which suits online stores and portals where orders or records change constantly. Most company websites need only one backup a day. We agree on the retention period with you during setup. Backup copies are held on storage separate from the live server.",
          links: [{ text: "Backup copies", href: "/backup-as-a-service" }],
        },
        {
          question: "What happens if our website gets a sudden surge in visitors?",
          answer:
            "Cloud hosting can be set up to add server capacity automatically while traffic is high and scale back once it settles. Fixed plans have set limits, and we can raise them ahead of a planned campaign. Our web hosting support team also receives alerts if a site starts slowing under load.",
        },
        {
          question: "Does choosing a web hosting company in Dubai help search rankings?",
          answer:
            "Only to a small degree, mainly through faster load times for visitors in the UAE. Search engines do weigh page experience, and our team can review image sizes and site code during onboarding to improve speed further.",
        },
        {
          question: "Do you offer an uptime guarantee?",
          answer:
            "Yes, each proposal includes an uptime commitment that reflects how your hosting is designed. A single server carries more risk of downtime, while our enterprise hosting solutions can use a high availability design for critical sites. We explain what each design can achieve before you sign.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Find the Right\nHosting Setup",
    text: "Tell us a little about your website, and we will recommend the right setup for web hosting in Dubai with an estimated monthly cost.",
    // Shown as numbered lines under the text: what to have ready
    steps: [
      { title: "Website address and current host", text: "" },
      { title: "Monthly visitors and busy periods", text: "" },
      { title: "Platform or code the site uses", text: "" },
      { title: "Email and domain requirements", text: "" },
    ],
    contacts: CONTACTS,
    formId: "hosting-enquiry",
    formTitle: "Request a Hosting Quote",
    formSub: "A GS IT specialist will contact you to confirm the details.",
    select: {
      name: "hosting_type",
      label: "Hosting type",
      empty: "Select",
      options: ["Shared hosting", "VPS hosting", "Dedicated server", "Cloud hosting", "Not sure yet"],
    },
    fields: [{ name: "website", label: "Website address", type: "text", show: ["consultation"], placeholder: "https://" }],
    messagePlaceholder: "Current host, monthly visitors, website platform and any email or domain needs",
    engineer: "hosting engineer",
    submit: "Submit request",
  },
};
