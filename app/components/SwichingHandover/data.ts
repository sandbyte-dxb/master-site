  import { portfolioData } from "@/app/components/common/data";

// Callback form, used by the Free Assessment section at the bottom of the page
export const callbackFormData = {
  title: "Request a Call Back",
  subtitle: "Let’s discuss your IT support needs.",
  endpoint: "/api/callback",
  submitText: "Submit request",
  sendingText: "Sending...",
  successText: "Thanks, we will call you back shortly.",
  errorText: "Something went wrong. Please try again.",
  labels: {
    name: "Full name",
    company: "Company",
    email: "Work email",
    phone: "Phone",
    contract: "Current contract ends (optional)",
    users: "Number of users",
    usersPlaceholder: "Select range",
    comment: "What isn’t working today? (optional)",
    commentPlaceholder: "eg: Slow response times, repeat network issues...",
  },
  userRanges: [
    { value: "1-10", label: "1–10" },
    { value: "11-15", label: "11–15" },
    { value: "16-40", label: "16–40" },
    { value: "41-100", label: "41–100" },
    { value: "101-250", label: "101–250" },
    { value: "251+", label: "251+" },
    { value: "Multi-site / enterprise", label: "Multi-site / enterprise" },
  ],
};

// Top banner, rendered with the common BannerMain component
export const bannerData = {
  tag: "IT AMC Handover · Dubai & UAE",
  heading: "Switch IT AMC Providers in Dubai\nWithout the Usual Stress",
  highlightLast: 4, // "Without the Usual Stress"
  description:
    "If your current contract is not working, you do not have to wait it out or start from zero. GS IT manages the full handover, keeping your team supported through every stage of the switch.",

  // Stat grid under the buttons
  points: [
    { value: "Seamless", desc: "IT AMC provider transition" },
    { value: "360°", desc: "IT service coverage" },
    { value: "Proactive", desc: "IT monitoring and support" },
  ],

  buttons: [
    {
      text: "See how the handover works",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#handover",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#free-assessment",
      hideUrl: true,
    },
  ],

  // Tablet/desktop background image
  backgroundImage: "/assets/images/structured-handover/banner.webp",
  // One alt for every screen size and the share image
  backgroundImageAlt: "IT team reviewing handover plans around a table",
  // Phone background image
  mobbanner: "/assets/images/structured-handover/mobile-banner.jpg",
  // Tablets (768–1279px): the same photo as phones, at the right behind a white fade
  tabletImage: "/assets/images/structured-handover/mobile-banner.jpg",
  tabletImageFade: "linear-gradient(90deg, #fff 0%, #fff 46%, rgb(255 255 255 / 85%) 57%, rgb(255 255 255 / 0) 74%)",
};

export const freeAssessmentData = {
  tag: "Free Assessment",
  heading: "Start With a\nClear Picture of Your IT.",
  highlightLast: 4, // "Picture of Your IT."
  desc: "Share your contract renewal date, and we'll plan the handover around it.",
  points: [
    "A written report, yours to keep",
    "You decide after reading the report",
    "A dated handover plan when you choose to switch",
  ],
  form: callbackFormData,
  darkBackground: "/assets/images/structured-handover/cta-bg.webp",
};

export const SectionHeaderData = {
  tag: "Signs It's Time",
  heading: "A Weak AMC Costs More \n Than the Contract Fee.",
  highlightLast: 4,
  subhead: "Businesses rarely switch over a single incident. Months of small failures add up to lost working hours.",
  servicesData: [
  {
    icon: "ClockFading",
    title: "Slow Response & Resolution",
    description: "Unresolved tickets stack up while employees sit idle waiting for assistance.",
    href: "#",
    featured: true,
  },
  {
    icon: "RefreshCw",
    title: "Repeat Faults",
    description: "System issues keep recurring when root causes are not properly addressed.",
    href: "#",
    featured: false,
  },
  {
    icon: "FileXCorner",
    title: "Visits Without Reports",
    description: "Field technicians leave without providing detailed service logs.",
    href: "#",
    featured: false,
  },
  {
    icon: "UserX",
    title: "No Preventive Care",
    description: "Engineers only appear after something breaks, never before.",
    href: "#",
    featured: false,
  },
  {
    icon: "ReceiptText",
    title: "Unexpected Parts Bills",
    description: "Unexpected hardware charges appear despite earlier promises of full coverage.",
    href: "#",
    featured: false,
  },
  {
    icon: "/assets/images/icons/notebookdot.svg",
    title: "Locked Records",
    description: "Your provider holds key network details that your own team cannot access.",
    href: "#",
    featured: false,
  },
  {
    icon: "ListTodo",
    title: "Silent Renewals",
    description: "Agreements roll over automatically without thorough service quality reviews.",
    href: "#",
    featured: false,
  },
  {
    icon: "OctagonAlert",
    title: "Vendor Blame",
    description: "Network, AV and cloud vendors pass issues between each other.",
    href: "#",
    featured: false,
  },
],
cta: {
  title: "Seeing these signs in your current AMC?",
  description:"Talk to our engineers about the faults your team faces most.",
  button:'Book an assessment',
  href: "#free-assessment",
  hideUrl: true,
  background:"bg-[#F5F9FC]",
}
};

export const handoverData = {
  tag: "The Handover",
  heading: "A Planned IT AMC Handover, Start to Finish",
  highlightLast: 3,
  subhead: "Switching IT AMC providers with GS IT follows a planned handover, where you know what happens at each stage, who owns it and what you receive.",

  whatWeDoLabel: "What We Do",
  youReceiveLabel: "You Receive",
  steps: [
    {
      number: "01",
      title: "Free Environment Assessment",
      description:
        "Before you commit to anything, we assess your current IT setup at no cost, so you know exactly what you are moving to.",
      featured: true,
      whatWeDo: [
        "Review servers, network, endpoints, security and backups",
        "Compare your current contract scope with what you actually use",
        "Flag risks to fix before handover: expired licenses, untested backups, single points of failure",
      ],
      receive: {
        text: "A written assessment with findings, risks and a proposed AMC scope.",
        note: "Written report within 1 business day of the site review",
      },
    },
    {
      number: "02",
      title: "Documentation Handover",
      description:
        "Our team reviews and takes over your infrastructure records, asset inventory and system documentation. You will not need to start from scratch.",
      featured: false,
      whatWeDo: [
        "Prepare the handover request for your approval",
        "Verify every asset, license and admin account against your live environment",
        "Rebuild what is missing: network diagrams, asset register, renewal calendar",
      ],
      receive: {
        text: "A verified asset register and documentation pack, with a copy for your records.",
        note: "No more records locked inside one provider.",
      },
    },
    {
      number: "03",
      title: "Notice Period Transition",
      description:
        "We coordinate the transition around your existing contract’s notice period, so your business is never left without support during the switch.",
      featured: false,
      whatWeDo: [
        "Map your current notice period and renewal date",
        "Set a go-live date that lands before your current cover ends",
        "Carry over open tickets and work in progress, so nothing is dropped",
      ],
      receive: {
        text: "A dated transition plan with one clear go-live day.",
        note: "Your current provider stays responsible until that day.",
      },
    },
    {
      number: "04",
      title: "Dedicated Onboarding Engineer",
      description:
        "One engineer manages your handover through to go-live and keeps your team and the outgoing provider aligned on every task.",
      featured: false,
      whatWeDo: [
        "Act as the single contact for your team and the outgoing provider",
        "Brief your staff on the new help desk and escalation path",
        "Remain your contact for the first 30 days to confirm stability",
      ],
      receive: {
        text: "One name and one person accountable for the whole switch.",
        note: "The same contact throughout the switch.",
      },
    },
  ],
};
export const timelineData = {
  tag: "The Timeline",
  heading: "From First Call\nto First Day of Support",
  highlightLast: 5, // "to First Day of Support"
  subhead: "Your notice period sets the pace, and the 3-day handover is planned backwards from that date.",
  steps: [
    {
      number: "01",
      label: "Day 1",
      title: "Assessment",
      description: "Site review, findings and a proposed scope.",
    },
    {
      number: "02",
      label: "Day 2",
      title: "Documentation",
      description: "Records transferred, verified and rebuilt.",
    },
    {
      number: "03",
      label: "Day 3",
      title: "Parallel Preparation",
      description: "Access, monitoring and support set up in the background.",
    },
    {
      number: "04",
      label: "Go-Live Day",
      title: "Active Support",
      description: "Your team calls GS IT. Everything else is already in place.",
    },
    {
      number: "05",
      label: "Day 30",
      title: "Stability Review",
      description: "A review of fixes, next steps and service performance.",
    },
  ],

 cta: {
  title: "Unsure what your old provider holds?",
  description:"Our engineers can list what to request before you serve notice.",
  button:'Book an assessment',
  href: "#free-assessment",
  hideUrl: true,
  background:"bg-[#F5F9FC]",
  },
};

 export const assetsData = {
  tag: "What We Take Over",
  heading: "The Records Your New AMC Team Needs",
  highlightLast: 5, // "Your New AMC Team Needs"
  subhead: "We collect and check each of these before go-live, so support starts with complete records.",
  items: [
    {
      icon: "FolderKanban",
      title: "Asset Inventory",
      description: "Hardware site locations, asset serial numbers, warranty terms.",
    },
    {
      icon: "HardDrive",
      title: "Backups",
      description: "Automated backup schedules, retention policies, restore logs.",
    },
    {
      icon: "Network",
      title: "Network Maps",
      description: "Topologies, IP assignments, firewall setups, VPN access rules.",
    },
    {
      icon: "TicketCheck",
      title: "Open Tickets",
      description: "Pending user requests carried over from your current provider.",
    },
    {
      icon: "/assets/images/icons/usershield.svg",
      title: "Admin Accounts",
      description: "Microsoft 365 global admins, server admin rights, firewall passwords.",
    },
    {
      icon: "NotebookTabs",
      title: "Vendor Contacts",
      description: "Direct ISP lines, OEM support contacts, active service contracts.",
    },
    {
      icon: "ListChecks",
      title: "Licenses & Renewals",
      description: "Active software keys, domain records, upcoming renewal dates.",
    },
    {
      icon: "ShieldCheck",
      title: "Security Setup",
      description: "Antivirus controls, system patch rules, user access parameters.",
    },
  ],
};

export const partnersData = {
  tag: " Technology partners",
  heading: "Genuine Products, \n from the Industry’s Best",
  highlightLast: 4,
};
export const logoData = [
  { src: "/assets/images/itamc/pdt1.svg", alt: "Acronis Service Provider" },
  { src: "/assets/images/itamc/pdt3.svg", alt: "Dell Technologies Partner" },
  { src: "/assets/images/itamc/pdt5.svg", alt: "Microsoft Partner" },
  { src: "/assets/images/itamc/pdt4.svg", alt: "Sophos MSP Partner" },
  { src: "/assets/images/itamc/pdt2.svg", alt: "Huawei Enterprise Partner, Authorized" },
];

export const parnerpoints = [
  {
    title: "Partner Sourcing",
    description: "Products sourced through our authorized partner channels, with a clear written quote.",
  },
  {
    title: "Authentic Sourcing",
    description: "100% genuine products with factory warranty.",
  },
  {
    title: "One Accountable Team",
    description: "One team handles both procurement and support.",
  },
  {
    title: "Compatible Technology ",
    description: "Hardware selected to match your existing tech stack. ",
  },
  {
    title: "Faster Procurement ",
    description: "Direct partner relationships shorten delivery times.",
  },
  {
    title: "Vendor-Agnostic ",
    description: "Brands matched to your exact requirements.",
  },
];
 export const whyStayData = {
  tag: "Why Businesses Stay",
  heading: "Switch Once &\nStay Supported for Years",
  highlightLast: 4, // "Stay Supported for Years"
  subhead: "Close the gaps between multiple vendors with one IT partner that offers prompt ticket responses, structured handovers, proactive remote assistance and on-site support when needed.",
  stats: [
    { value: "360°", label: "Service coverage" },
    { value: "24/7", label: "Remote help desk, by plan" },
    { value: portfolioData.google_score, label: "Google rating" },
    { value: "1–4 hours", label: "Critical on-site support" },
    { value: "98%", label: "Client retention" },
    { value: "0–10 min", label: "Remote response on all priorities" },
    { value: `${portfolioData.clients}+`, label: "UAE clients supported" },
    { value: `${portfolioData.years}+ yrs`, label: "Supporting UAE businesses" },
  ],
  teamLabel: "One accountable partner across",
  teamTags: ["Core IT", "ELV", "AV", "Cloud", "Cybersecurity"],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions\non Switching IT AMC Providers",
  highlightLast: 5,
 faqData: [
  {
    question: "My contract still has months to run. Should I start planning now?",
    answer:
      "Yes. Starting early leaves time to assess your setup and prepare the handover while your current cover stays active. Go-live is set to match the end of your notice period.",
  },
  {
    question: "What if my current AMC provider will not hand over passwords or records?",
    answer:
      "In most cases, the switch can still move forward. Microsoft 365 and most domain registrars offer recovery routes that return control to the account owner. We follow those routes with your written authorization and rebuild missing records from the live systems.",
    links: [{ text: "Microsoft 365", href: "/microsoft-365" }],
  },
  {
    question: "Will I pay a penalty for leaving my current provider early?",
    answer:
      "Early exit penalties depend on the specific termination clauses in your current agreement. During our initial review, we highlight these notice terms for your attention. Your legal or procurement team should review the contract to confirm financial liabilities.",
  },
  {
    question: "Who pays to fix equipment that is already faulty when you take over?",
    answer:
      "Pre-existing faults are quoted separately before AMC coverage begins. You can choose to approve the repair or keep that specific device out of the scope until it is fixed. This keeps billing straightforward for both parties.",
  },
  {
    question: "Will users face downtime on the day support moves to GS IT?",
    answer:
      "Users experience minimal impact because the transition date is planned around your business hours. Background setups and software updates happen during off-peak windows, and any step requiring a system restart is coordinated with you in advance.",
  },
  {
    question: "Can we move only part of our IT to GS IT?",
    answer:
      "Yes, a partial takeover is possible. You can transfer specific parts of your IT setup while keeping specialized vendors or internal teams for other systems. The agreed scope is documented to keep operational boundaries clear.",
  },
  {
    question: "Do you cover offices in more than one emirate?",
    answer:
      "Yes, we support multi-site businesses across all UAE emirates. Your branches share a central help desk and a single point of contact for routine support and escalations.",
    links: [{ text: "central help desk", href: "/remote-it-support-dubai" }],
  },
  {
    question: "Can GS IT work alongside our in-house IT staff?",
    answer:
      "Yes, the AMC can be set up to support an internal IT person. We agree in writing which tasks each side handles. Your staff keep their role and gain backup for work outside their scope.",
    links: [{ text: "AMC", href: "/it-amc-dubai" }],
  },
  {
    question: "Will the AMC fee change when the contract renews?",
    answer:
      "Renewal fees are reviewed against your active user count and hardware at that time. Any changes made during the year are logged, so you see the revised figures well before renewal.",
  },
  {
    question: "What happens if we decide to leave GS IT later?",
    answer:
      "We treat offboarding with the same care as onboarding if you ever choose to move on. All credentials, diagrams, and documentation updated during our contract remain your property. Once you approve, these records can be passed to your next provider.",
  },
]
};

