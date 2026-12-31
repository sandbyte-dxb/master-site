import { portfolioData, contactData, IndustriesHeaderData } from "../common/data";
export const bannerData = {
  tag: "IT SOLUTIONS COMPANY IN DUBAI, UAE · SINCE 2013",
  heading: "One Partner.\nEvery Layer of Your IT.",
  highlightLast: 5,
  description:
    "From managed IT and cybersecurity to enterprise AV and SIRA-approved ELV, GS IT's specialist companies work together to deliver complex, multi-system projects at scale across the UAE.",
  backgroundImage: "/assets/images/home/banner1.jpeg",
  backgroundImageAlt:
    "IT consultant working on a laptop at a white office desk",
  mobbanner: "/assets/images/home/home-mobile-banner.jpg",
  buttons: [
    {
      text: "View Our <uppercase>IT</uppercase> Solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#whatwedo",
      hideUrl: true,
    },
    {
      text: "Talk to an <uppercase>IT</uppercase> Consultant",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#contact",
      hideUrl: true,
    },
  ],
};



export const ImpactStatsData = {
  tag: "Outcome",
  heading: "What You Can Count On",
  highlightLast: 2,
  subhead:
    "Fast response, monitoring options and long-term client relationships.",
  stats: [
    {
      stat: "0–10 min",
      title: "Remote response",
      description: "On all priorities, during your agreed support hours",
    },
    {
      stat: "24/7",
      title: "Security monitoring",
      description: "Available with eligible managed service plans",
    },
    {
      stat: "98%",
      title: "Client retention",
      description: "Clients who continue working with us year after year",
    },
    {
      stat: `${portfolioData.google_score}/5`,
      title: "Google rating",
      description: "Average rating from client reviews posted on Google",
    },
  ],
};
// Same industries as the shared list, with the home page's own heading, intro and card text
export const industriesData = {
  ...IndustriesHeaderData,
  heading: "Technology Built Around {{Your Industry}}",
  subhead:
    "Regulations, working hours and site conditions shape the technology a business needs. We design IT environments that account for these factors and support your teams in their daily operations.",
  data: [
    {
      icon: "Landmark",
      title: "Government & Public Sector",
      description: "Controlled access and audit records that support UAE compliance needs.",
      href: "",
    },
    {
      icon: "Hospital",
      title: "Healthcare",
      description: "Patient records and clinical systems that staff can access securely.",
      href: "",
    },
    {
      icon: "GraduationCap",
      title: "Education",
      description: "Stable connectivity for digital classrooms, online exams and libraries.",
      href: "",
    },
    {
      icon: "Handshake",
      title: "Hospitality",
      description: "Guest connectivity, front-desk systems and SIRA-approved CCTV in Dubai.",
      href: "",
    },
    {
      icon: "HandCoins",
      title: "Retail",
      description: "Store networks, payment systems and CCTV coordinated across branches.",
      href: "",
    },
    {
      icon: "Van",
      title: "Logistics",
      description: "Warehouse Wi-Fi, handheld scanners and yard cameras on a reliable network.",
      href: "",
    },
    {
      icon: "Factory",
      title: "Industrial",
      description: "Segmented networks that keep OT systems separate from corporate IT.",
      href: "",
    },
  ],
};
export const whatGsitData = {
  tag: "What we do",
  heading: "IT Solutions for Every \n Part of Your Business",
  highlightLast: 4,
  subhead:
    "GS IT is an IT solutions company based in Dubai Silicon Oasis, serving businesses across the UAE. Each service is delivered by a dedicated team of specialists who understand how it fits into your wider IT environment.",
  items: [
    {
      icon: "Projector",
      title: "AV Solutions",
      link: "/audio-video-solutions",
      description:
        "Professional AV environments, meeting rooms and video conferencing systems give your teams clear sound, visuals and simple controls.",
    },
    {
      icon: "ShieldCheck",
      title: "Cybersecurity",
      link: "/cyber-security-solutions-dubai",
      description:
        "We help protect your networks, devices, email and cloud environments through threat prevention, monitoring and incident response.",
    },
    {
      icon: "Cctv",
      title: "ELV & Physical Security",
      link: "/elv-company-in-dubai",
      description:
        "Our team installs and maintains CCTV, access control and intercom systems, including SIRA-approved security solutions in Dubai.",
    },
    {
      icon: "Server",
      title: "IT Infrastructure",
      link: "/it-infrastructure",
      description:
        "Well-planned networks, servers, structured cabling and communication systems keep your business connected and ready to grow.",
    },
    {
      icon: "Cloudy",
      title: "Cloud & AI",
      link: "/cloud-and-ai-solutions",
      description:
        "GS IT migrates businesses to Microsoft 365 and Azure, secures their cloud environments and guides the adoption of Microsoft Copilot.",
    },
    {
      icon: "Headset",
      title: "IT Support & Services",
      link: "/it-services-dubai",
      description:
        "From everyday user support to infrastructure monitoring and maintenance, we manage your IT operations or work alongside your internal team.",
    },
  ],
};


export const ClienteleData = {
  tag: " clients",
  heading: "Trusted by Organizations \n Across the UAE  ",
  highlightLast: 3,
};
export const logosData = [
  { src: "/assets/images/home/org/org1.svg", alt: "Emaar" },
  { src: "/assets/images/home/org/org2.svg", alt: "Dubai Municipality" },
  { src: "/assets/images/home/org/org3.svg", alt: "Swiss International Hotels & Resorts" },
  { src: "/assets/images/home/org/org4.svg", alt: "Sobha Construction" },
  { src: "/assets/images/home/org/org5.svg", alt: "Sofitel Luxury Hotels" },
  { src: "/assets/images/home/org/org6.svg", alt: "Dubai Health Authority" },
  { src: "/assets/images/home/org/org7.svg", alt: "ASGC" },
  { src: "/assets/images/home/org/org8.svg", alt: "Al Ghurair" },
  { src: "/assets/images/home/org/org9.svg", alt: "Bayara" },
  { src: "/assets/images/home/org/org10.svg", alt: "Doha Bank" },
  { src: "/assets/images/home/org/org11.svg", alt: "Mercedes-Benz" },
  { src: "/assets/images/home/org/org12.svg", alt: "Rolls-Royce" },
  { src: "/assets/images/home/org/org13.svg", alt: "Odoo" },
  { src: "/assets/images/home/org/org14.svg", alt: "Dubai Integrated Economic Zones" },
  { src: "/assets/images/home/org/org15.svg", alt: "Dubai Holding" },
  { src: "/assets/images/home/org/org16.svg", alt: "Nakheel" },
  { src: "/assets/images/home/org/org17.svg", alt: "Thumbay" },
  { src: "/assets/images/home/org/org18.svg", alt: "Tiger Group" },
  { src: "/assets/images/home/org/org19.svg", alt: "Pullman Hotels and Resorts" },
  { src: "/assets/images/home/org/org20.svg", alt: "American School" },
  { src: "/assets/images/home/org/org21.svg", alt: "Bulgari Hotels & Resorts" },
  { src: "/assets/images/home/org/org22.svg", alt: "Ras Al Khaimah Municipality" },
  { src: "/assets/images/home/org/org23.svg", alt: "Meydan Free Zone" },
  { src: "/assets/images/home/org/org24.svg", alt: "MultiBank Group" },
  { src: "/assets/images/home/org/org25.svg", alt: "Lamprell" },
  { src: "/assets/images/home/org/org26.svg", alt: "Dubai Petroleum" },
  // { src: "/assets/images/home/org/org27.svg", alt: "Dubai Municipality" },
  { src: "/assets/images/home/org/org28.svg", alt: "INB" },
  { src: "/assets/images/home/org/org29.svg", alt: "Seara" },
];

export const partnersHeaderData = {
  tag: "tech partners",
  heading: "Powered by Global \nTech Leaders ",
  highlightLast: 2,
};

export const ClienteleHeaderData = {
  tag: "clientele",
  heading: "Trusted by Organizations \n Across the UAE",
  highlightLast: 3,
};

export const testimonialsHeader = {
  tag: "TESTIMONIALS",
  heading: "Inspiring People Trust Us.",
  highlightLast: 2,
};

export const KnowledgeData = {
  tag: "KNOWLEDGE & INSIGHTS",
  heading: "Technology Insights, Grounded in Practice",
  highlightLast: 3,
  subhead:
    "Our perspectives on the latest technology challenges faced by UAE businesses. ",
  items: [
    {
      image: "/assets/images/home/blog1.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
    {
      image: "/assets/images/home/blog3.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
    {
      image: "/assets/images/home/blog2.jpg",
      category: "INDUSTRY UPDATES",
      date: "21-01-2025",
      title:
        "The 'Hidden' Benefits of Local IT Support in Dubai: Beyond Technical Fixes..",
      href: "#",
    },
  ],
};
export const ctaData = {
  tag: "Contact Us",
  heading: "Tell us what \nyou're working on",
  highlightLast: 7,
  text: "A few details about your sites or systems are enough to begin, even if the scope is still being defined.",
  steps: [
    "Submit the form with your contact details and requirements.",
    "A specialist for the relevant area reviews your inquiry.",
    "We contact you to suggest next steps, such as a call or an assessment.",
  ],
  // Call and email buttons under the steps
  contacts: [
    { text: contactData.phone, href: contactData.phoneHref, icon: "Phone" },
    { text: contactData.email, href: contactData.emailHref, icon: "Mail" },
  ],
  image: "/assets/images/home/cta.jpg",
  form: {
    title: "Book a consultation",
    sub: "Fields marked * are required.",
    serviceLabel: "Service",
    servicePlaceholder: "Choose an option",
    serviceDefault: "Not sure yet",
    services: [
      "IT Support & Services",
      "Cloud & AI",
      "Cybersecurity",
      "IT Infrastructure",
      "AV Solutions",
      "ELV & Physical Security",
      "Not sure yet",
    ],
    serviceHelp:
      'If you are unsure which service applies, choose "Not sure yet" and we will direct your request to the relevant team.',
    placeholders: { name: "Your name", company: "Company name", email: "Your email address" },
    messageLabel: "Message",
    messagePlaceholder: "Sites, systems, timeline or the problem you want to solve",
    submitText: "Submit request",
    note: "We only use your details to reply to this inquiry.",
    doneText: "Thank you. A GS IT specialist will review your inquiry and contact you shortly.",
    errorText: `Sorry, your inquiry did not send. Please try again, or call us on ${contactData.phone}.`,
  },
};
export const gsitApproachData = {
  tag: "The GS IT Approach",
  heading: "Technical depth.\nHuman accountability.",
  highlightLast: 2,
  subhead:
    "Good technology starts with understanding your business. We bring the right expertise to the table and stay involved beyond installation.",
  button: {
    text: "Get To Know <uppercase>GS IT</uppercase>",
    href: "/about-us",
  },
  items: [
    {
      icon: "MessageSquare",
      title: "Understand Before We Recommend",
      description:
        "We review your existing systems, business priorities and budget before recommending what to keep, upgrade or replace.",
    },
    {
      icon: "Network",
      title: "Design for the Wider Environment",
      description:
        "We consider how each solution affects your network, security, users and future expansion before installation begins.",
    },
    {
      icon: "Headset",
      title: "Stay Accountable After Delivery",
      description:
        "We document what we install, hand it over to your team and provide ongoing support under agreed service terms.",
    },
  ],
  partnersTag: "Technology Partners",
  partners: [
    {
      src: "/assets/images/home/partners/client01.svg",
      alt: "Sophos MSP Partner",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client2.svg",
      alt: "Mimecast",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/microsoft-solution-partner.png",
      alt: "Microsoft Solutions Partner for AI Business Solutions",
      width: 88,
      height: 80,
      // This file has wide empty margins around the logo, so it is scaled up to match the width of the logos beside it
      className: "h-[42px] lg:h-[56px] 2xl:h-[72px] scale-135",
    },
    {
      src: "/assets/images/home/partners/client04.svg",
      alt: "Dell Technologies Partner",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client5.svg",
      alt: "CrowdStrike",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client6.svg",
      alt: "Logitech",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client7.svg",
      alt: "Yealink",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client8.svg",
      alt: "Pelco",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client009.svg",
      alt: "Fortinet Engage Partner Specialization: Secure Networking Firewall",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client10.svg",
      alt: "Bose",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client12.svg",
      alt: "Barco",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client013.svg",
      alt: "Hewlett Packard Enterprise",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client14.svg",
      alt: "Proofpoint",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/ubiquiti-unifi-logo.svg",
      alt: "Ubiquiti UniFi",
      width: 88,
      height: 80,
      // This file has no white space around the logo, so the padding brings its lettering close to the height of the Bose logo
      className:
        "h-[42px] lg:h-[56px] 2xl:h-[72px] px-[24px] lg:px-[42px] 2xl:px-[54px] py-[14px] lg:py-[19px] 2xl:py-[24px]",
    },
    {
      src: "/assets/images/home/partners/client016.svg",
      alt: "Acronis Gold Service Provider",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client017.svg",
      alt: "Huawei Authorized Enterprise Partner",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client18.svg",
      alt: "Hikvision",
      width: 88,
      height: 80,
    },
    {
      src: "/assets/images/home/partners/client19.svg",
      alt: "Cisco",
      width: 88,
      height: 80,
    },
  ],
};

export const whyOnePartnerData = {
  tag: "Why One Partner",
  heading: "Fewer vendors to manage.\nOne partner accountable.",
  highlightLast: 3,
  subhead:
    "Choosing an IT solutions provider in Dubai often means approving separate firms for the network, cameras and meeting rooms. GS IT brings network, security and AV specialists together and manages the full project for you.",
  cards: [
    {
      icon: "ShieldCheck",
      title: "One Contact for Any Issue",
      description:
        "GS IT is your contact for IT, AV, ELV and security support, and involves the right specialists whenever they are needed.",
      highlight: "Staff get back to work sooner.",
    },
    {
      icon: "ClipboardCheck",
      title: "Simplified Procurement Cycles",
      description:
        "One round of supplier onboarding, document checks and contract reviews covers all the services you need from us.",
      highlight: "Approved projects can start earlier.",
    },
    {
      icon: "HandCoins",
      title: "Less Rework, Predictable Spend",
      description:
        "When your systems are planned together, there is less rework to pay for and only one AMC to budget each year.",
      highlight: "Fewer disruptions after you move in.",
    },
  ],
  // Shown above the cards
  intro: {
    title: "The Right Expert for Each System",
    description:
      "Network, security, cloud, AV and ELV projects are led by certified specialists in each field, while GS IT remains responsible for the overall result.",
  },
};

export const quoteFactors = {
    "tag": "How we work",
    "heading": "How a project runs, \n from assessment to support",
    "highlightLast": 4,
    "subhead": "Each stage ends with a clear output, from the first assessment to a documented handover.",
    "items": [
      {
        "title": "Assess",
        "description": "We review your sites, current systems and requirements, then agree the scope with your team."
      },
      {
        "title": "Design",
        "description": "We design the solution and send a proposal with the design, bill of materials, timeline and quote. Work starts once you approve it."
      },
      {
        "title": "Deploy",
        "description": "Specialist teams install, configure and test each system, then hand it over with documentation."
      },
      {
        "title": "Support",
        "description": "After handover, we maintain and support the systems under an AMC or managed service plan, if you choose one."
      },
    ],
    "note": ""
  };
export const faqHeaderData = {
  tag: "FAQ",
  heading: "Questions about working with GS IT",
  highlightLast: 4,
  // Grouped: each question carries its category, shown as a subheading above the first question of the group
  faqData: [
    // Expertise & Capabilities
    {
      category: "Expertise & Capabilities",
      question: "Can one company really specialize in IT, AV and physical security?",
      answer:
        "Yes. GS IT brings together specialist companies for IT, AV and physical security, with departments staffed by experienced, certified engineers. The AV team holds AVIXA certifications, including CTS and ANP, and our security installations in Dubai are SIRA-approved. Dedicated engineers also handle cybersecurity, network infrastructure, cloud and managed IT services, while one point of contact coordinates the work from assessment to ongoing support.",
      links: [
        { text: "our security installations in Dubai are SIRA-approved", href: "/sira-approved-cctv-company-dubai" },
      ],
    },
    {
      category: "Expertise & Capabilities",
      question: "How can we assess your technical expertise before engaging you?",
      answer:
        "You can request details of our engineers’ qualifications, relevant certifications and experience with similar projects. GS IT is a Microsoft Solutions Partner for AI Business Solutions, a Fortinet Authorized Partner and a Sophos Gold Partner. Where a project has specific technical or regulatory requirements, we can provide the relevant credentials as part of your evaluation process.",
    },
    {
      category: "Expertise & Capabilities",
      question: "Can we engage GS IT for a single service?",
      answer:
        "Yes. Each department delivers projects independently. You can engage us for a firewall upgrade, meeting room installation, structured cabling or Microsoft 365 migration without changing your existing IT provider or support arrangements.",
      links: [
        { text: "You can engage us for a firewall upgrade", href: "/next-generation-firewall" },
        { text: "meeting room installation", href: "/meeting-room-solutions" },
        { text: "structured cabling", href: "/structured-cabling-company" },
        { text: "Microsoft 365 migration", href: "/microsoft-365-migration-service" },
      ],
    },
    {
      category: "Expertise & Capabilities",
      question: "How do you manage projects involving multiple technologies?",
      answer:
        "Each department takes responsibility for its area of expertise. For a new office, for example, our network engineers plan connectivity, our AV engineers design the meeting rooms, and our physical security team handles CCTV and access control. GS IT coordinates the design, installation, testing and handover across all systems.",
      links: [
        { text: "our physical security team handles CCTV and access control", href: "/access-control-systems" },
      ],
    },
    {
      category: "Expertise & Capabilities",
      question: "Which technology brands do you work with?",
      answer:
        "We work with technology providers including Microsoft, Cisco, Fortinet, Sophos, Dell and Huawei. Our recommendations take into account your existing infrastructure, technical requirements, budget and long-term support needs. Where several options are suitable, we explain the differences in performance, cost and maintenance.",
      links: [
        { text: "We work with technology providers", href: "/technology-partners" },
      ],
    },
    {
      category: "Expertise & Capabilities",
      question: "Do you support cloud platforms other than Microsoft?",
      answer:
        "Our cloud department specializes in Microsoft technologies. We license, migrate, secure and manage Microsoft 365 and Azure environments, and help businesses deploy Microsoft Copilot. We don’t undertake Google Cloud or Oracle Cloud projects, and AWS support is limited to cloud firewalls.",
      links: [
        { text: "We license, migrate, secure and manage Microsoft 365", href: "/microsoft-365" },
        { text: "Azure environments", href: "/azure-cloud-solutions" },
        { text: "help businesses deploy Microsoft Copilot", href: "/microsoft-copilot" },
      ],
    },
    // Support & Accountability
    {
      category: "Support & Accountability",
      question: "Who is responsible if a problem involves more than one system?",
      answer:
        "GS IT coordinates the investigation across the systems covered by your agreement, and you only need to report the issue once. For example, if a CCTV camera goes offline, our physical security and network engineers check the camera, cabling, power supply and network connection together.",
    },
    {
      category: "Support & Accountability",
      question: "What happens if a critical system fails outside office hours?",
      answer:
        "Remote IT support is available up to 24/7, depending on your plan. Clients on a GS IT AMC receive a 0–10 minute remote response on all priorities during their agreed support hours. Eligible managed service plans include 24/7 security monitoring. On-site attendance and response commitments depend on the terms of your service level agreement (SLA).",
      links: [
        { text: "Remote IT support is available up to 24/7", href: "/remote-it-support-dubai" },
        { text: "Clients on a GS IT AMC", href: "/it-amc-dubai" },
      ],
    },
    // Your Existing IT Environment
    {
      category: "Your Existing IT Environment",
      question: "Can you work alongside our internal IT team or existing service providers?",
      answer:
        "Yes. We can provide specialist expertise for a particular project, manage selected systems or take responsibility for day-to-day IT operations. We agree on responsibilities, access permissions and escalation procedures with your team before work begins.",
      links: [
        { text: "take responsibility for day-to-day IT operations", href: "/it-outsourcing-dubai" },
      ],
    },
    {
      category: "Your Existing IT Environment",
      question: "Will we need to replace our existing infrastructure?",
      answer:
        "Not always, because existing equipment, software and licenses that still meet your needs can often stay in place. If a replacement is needed, we explain the reason, the expected cost and whether the investment can be phased over time.",
    },
    {
      category: "Your Existing IT Environment",
      question: "How do you minimize disruption during installation or migration?",
      answer:
        "Installation and migration schedules are planned around the systems, users and business operations they could affect. Depending on the project, this may include phased implementation, backups, testing, rollback plans and work outside business hours. We discuss any expected downtime with you in advance.",
    },
    {
      category: "Your Existing IT Environment",
      question: "How do you manage the transition from an existing IT provider?",
      answer:
        "The transition starts with a review of your infrastructure, documentation, licenses, administrative access and current support agreements. GS IT coordinates the handover with your outgoing provider, verifies critical systems and raises any gaps in access, documentation or support coverage before taking over.",
    },
    // Pricing, Contracts & Compliance
    {
      category: "Pricing, Contracts & Compliance",
      question: "How is pricing structured?",
      answer:
        "Project costs reflect the scope of work and site requirements. Following an assessment, we provide a proposal covering the solution design, bill of materials, implementation timeline and costs. Ongoing support is priced through an annual maintenance contract (AMC) or a managed service plan, based on the systems covered and the agreed service levels.",
      links: [
        { text: "a managed service plan", href: "/managed-it-services-dubai" },
      ],
    },
    {
      category: "Pricing, Contracts & Compliance",
      question: "What do your contracts and warranties cover?",
      answer:
        "Your agreement specifies the scope of work, applicable response times, exclusions and warranty terms. Equipment we supply carries the manufacturer’s warranty. Any warranty covering GS IT’s own installation or workmanship is documented in the same agreement.",
    },
    {
      category: "Pricing, Contracts & Compliance",
      question: "How do you handle security and compliance requirements?",
      answer:
        "We configure systems according to your organization’s security policies and the UAE regulatory requirements that apply to your project, such as the Personal Data Protection Law (PDPL) and SIRA rules for security systems in Dubai. Your team receives documentation of the completed configuration for internal reviews and audits.",
      links: [
        { text: "SIRA rules for security systems in Dubai", href: "/sira-approved-cctv-company-dubai" },
      ],
    },
  ],
};
