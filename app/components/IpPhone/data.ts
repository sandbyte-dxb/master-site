// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "IP Telephony · Dubai & UAE",
  heading: "IP Phone Solutions in Dubai \n for Connected Business Teams",
  highlightLast: 4,
  description: "GS IT supplies and installs business phone systems across the UAE. Our IP telephony solutions link office locations and remote staff through one system that is easier to manage and expand.",
  backgroundImage: "/assets/images/ip-phone/banner.jpeg", 
  backgroundImageAlt: "Black IP desk phone with a touchscreen and handset on an office desk",
  mobbanner: "/assets/images/ip-phone/ip-phone-mob-v2.jpg", 
  points:[
   { value: `${portfolioData.years}+`, desc:"Years of experience"},
   { value: `Unified`, desc:"Business communication"},
   { value: `Intelligent`, desc:"Call routing"},
   { value: `Scalable`, desc:"Phone systems"}
  ],
  buttons: [
    {
      text: "Explore phone system options",
      shortText: "Phone systems",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#ip-phone-systems", // the Overview section (id set in Index.tsx)
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};   
 
 export const checklistData = {
  tag: "Core Benefits",
  heading: "Easier Call Handling, \n Lower Communication Costs",
  highlightLast: 3,
  subhead:
    "Here is what changes for your team once calls run over your IP network.",
  checklistItems: [
    {
      id: "image-1",
      type: "image",
      image: "/assets/images/ip-phone/case1.jpeg",
    },
    {
      id: "",
      type: "text",
      icon: "Handshake",
      title: "Enhanced Collaboration",
      description:
        "Improve teamwork with conferencing, extensions and quick call transfers.",
    }, 
    {
      id: "",
      type: "text",
      icon: "Unplug",
      title: "Flexible Work Connectivity",
      description:
        "Stay connected across offices, branches, and remote work locations.",
    }, 
    {
      id: "",
      type: "text",
      icon: "HandHeart",
      title: "Better Customer Service",
      description:
        "Handle customer calls efficiently with smart routing and faster response times.",
    }, 
    {
      id: "",
      type: "text",
      icon: "ChartNoAxesCombined",
      title: "Improved Business Continuity",
      description:
        "Cloud-hosted calls can move to mobile apps or another branch in an outage.",
    }, 
    {
      id: "",
      type: "text",
      icon: "MessagesSquare",
      title: "Scalable Communication Setup",
      description:
        "Add extensions and calling features for new teams as your business grows.",
    }, 
    {
      id: "",
      type: "text",
      icon: "BanknoteArrowUp",
      title: "Cost Efficiency",
      description:
        "Pay for fewer phone lines and avoid call charges between your UAE offices.",
    }, 
    {
      id: "image-2",
      type: "image",
      image: "/assets/images/ip-phone/case2.jpeg",
    },
  ],
};
export const installationData = {
  tag: "IP Phone Deployment Process ",
  heading: "How GS IT Deploys \n Your IP Phone System ",
  highlightLast: 4, 
  
 data: [
  {
    "number": "01",
    "title": "Consultation",
    "description": "We review how your teams handle calls, the locations involved and the existing setup to identify what the new phone system needs."
  }, 
   {
    "number": "02",
    "title": "Solution Design",
    "description": "Our engineers recommend an on-premises or cloud-hosted IP telephone system and confirm handsets, call routing and PoE needs."
  }, 
   {
    "number": "03",
    "title": "Installation & Configuration",
    "description": "GS IT installs the phones and PBX, connects them to your network and sets up extensions, voicemail, auto-attendant and call rules."
  }, 
   {
    "number": "04",
    "title": "System Testing",
    "description": "Before the changeover, our engineers check call quality, routing and IVR menus on the new system and correct any issues found."
  }, 
   {
    "number": "05",
    "title": "Number Porting & Handover",
    "description": "GS IT coordinates the transfer of your existing phone numbers with your operator and shows your staff how to use the system."
  }
], 
};
 
export const makingswichData = {
  tag: "About this service",
  heading: "Upgrade to IP Telephony \n with a Managed Transition",
  highlightLast: 4,  
  subhead: "GS IT manages IP phone deployment for businesses in Dubai, with a planned changeover that limits disruption to daily calls. Our engineers review your existing infrastructure, design the system for your team size and call volumes, and test it before handover. You can also choose an AMC plan for ongoing support.",
  headers : {
    scenario: "What GS IT Provides ", 
    with: "What It Does  ",
  },
   table: [ 
  {
    scenario: "IP Phone Installation ", 
    with: "Gets handsets, extensions and the PBX ready for daily calls"
  }, 
  {
    scenario: "Call Routing & IVR", 
    with: "Greets callers and directs them to the department they need"
  }, 
  {
    scenario: "PoE Support ", 
    with: "Powers each phone through the same cable that carries its data"
  }, 
  {
    scenario: "Secure Communication", 
    with: "Encrypts calls using TLS and SRTP, where your system supports it"
  }, 
  {
    scenario: "Consultation & Support", 
    with: "Helps you plan a suitable setup and resolves issues remotely"
  },  
]
};
export const ipTelephoneData = {
  tag: "Overview",
  heading: "IP Telephone Systems \n for Offices Across the UAE",
  highlightLast: 5,
  subhead:
    "Businesses moving to IP phones in Dubai can manage calls, meetings and messaging in one place. GS IT combines handsets, call management and collaboration apps in a phone system suited to small teams and large offices.",
  items: [
    {
      id: "ip-phones",
      component: "IP Phones",
      description:
        "Desk phones for clear daily calls, available as basic desktop models or multi-line touch-screen phones with video for reception areas, offices and meeting rooms.",
      image: "/assets/images/ip-phone/overview1.jpeg",
    },
    {
      id: "ip-pbx",
      component: "IP PBX",
      description:
        "The IP PBX handles calls, voicemail and conferencing for the whole phone system. It runs on your premises or in the cloud, and more users and features can be added later.",
      image: "/assets/images/ip-phone/overview2.jpeg"    },
    {
      id: "uc-clients",
      component: "UC Clients",
      description:
        "Unified Communications apps let staff call, join video meetings and share files from a computer or mobile. Licensing depends on the phone system you choose.",
      image: "/assets/images/ip-phone/overview3.jpeg",
    },
  ],
};
export const partnersHeaderData = {
  tag: "Technology Partnership",
  heading: "Trusted Brands.  \n Proven Technology ",
  highlightLast: 2 , 
};
  export const logoData= [
  { src: "/assets/images/ip-phone/partner1.svg", alt: "Yeastar" }, 
  { src: "/assets/images/ip-phone/partner3-yealink.png", alt: "Yealink" },
  { src: "/assets/images/ip-phone/partner4.svg", alt: "3CX" },
  { src: "/assets/images/ip-phone/partner5.svg", alt: "Cisco" },
  { src: "/assets/images/ip-phone/partner6.svg", alt: "Mitel" }, 
]  ; 

export const whygsData = {
  tag: "Why Choose Us",
  heading: "IP Telephony Solutions in Dubai, \n Planned & Supported by GS IT",
  highlightLast: 6,  
  subhead: "A business phone system needs to work reliably each day and support future growth. For companies choosing an IP telephone system in Dubai, GS IT manages selection, installation and testing, with maintenance available under an AMC.",
  whygs:[
  {
    "title": "Solutions Designed Around Your Business",
    "description": "The recommended setup reflects your team size, office layout and call flow, along with any plans for new branches.",
    "url":""
  },   
  {
    "title": "Complete Installation & Configuration",
    "description": "Our engineers set up phones, extensions, IVR and call routing, and keep disruption low during the changeover.",
    "url":""
  }, 
  {
    "title": "Cloud & On-Premises IP PBX Expertise",
    "description": "Compare cloud and on-premises systems on features, budget and long-term needs before you commit to one.",
    "url":""
  }, 
  {
    "title": "Room for Future Expansion",
    "description": "Add users, departments and locations when needed. Early capacity and license planning makes later changes easier.",
    "url":""
  }, 
  {
    "title": "Advanced Calling Features for Better Communication",
    "description": "Auto-attendant, voicemail and call forwarding help callers get a response when staff are away from the office.",
    "url":""
  }, 
  {
    "title": "Annual Maintenance Contract (AMC) ",
    "description": "Optional IT AMC plans add maintenance, troubleshooting and upgrades to keep your phone system dependable.",
    "url":"/it-amc-dubai"
  }, 
]
};  
 

export const relatedServicesData = {
  tag: "Related Services",
  heading: "The Infrastructure Behind \n Reliable Business Calls",
  highlightLast: 3,
  subhead: "Call quality depends on the platform, cabling and network in place, and on regular maintenance after installation. GS IT can plan them together with your phone system through one point of contact.",
  data: [
    {
      title: "Cloud PBX",
      description: "Host your phone system in the cloud and remove PBX hardware from the office.",
      href: "/cloud-pbx-dubai",
    },
    {
      title: "Structured Cabling",
      description: "Connect desk phones and computers over cabling tested to ANSI/TIA standards.",
      href: "/structured-cabling-company",
    },
    {
      title: "Switching & Routing",
      description: "Power desk phones over PoE and give voice traffic priority on your network.",
      href: "/switching-and-routing-solutions",
    },
    {
      title: "IT AMC",
      description: "Keep IT systems maintained through an annual contract with remote support.",
      href: "/it-amc-dubai",
    },
  ],
};

export const recomData = {
    backgroundImage: "/assets/images/ip-phone/cta.jpeg", 
  mobbanner: "/assets/images/ip-phone/mobcta-v2.jpg", 
  tag: "Get Started",
  heading: "Plan Your New Office Phone System",
    highlightLast: 6,
  description: "Ready to upgrade to a reliable IP phone system in Dubai? Whether you need IP phone solutions for small business or an enterprise IP telephone system, contact GS IT to discuss your requirements and get a free consultation.",

  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
 
}; 

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on \n IP Phone Solutions",
  highlightLast: 3,
 faqData : [
  {
    question: "What are IP telephony solutions?",
    answer: "IP telephony solutions carry business calls over a data network in place of traditional telephone lines. A typical setup combines IP handsets with a cloud-based or on-premises IP PBX system, which manages extensions and call routing. Unified communications apps add video meetings, messaging and file sharing on the same platform.",
    links: [{ text: "cloud-based or on-premises IP PBX system", href: "/cloud-pbx-dubai" }],
  },
  {
    question: "How does IP PBX enhance communication systems?",
    answer: "IP PBX provides advanced call management capabilities including conference calls, call routing, voicemail and auto-attendant. It is a versatile and scalable system hosted on-site or in the cloud, allowing businesses to expand services and users as needed. It connects with unified communications systems, enabling teams to access different communication tools from a single interface.",
  },
  {
    question: "Can we keep existing phone numbers?",
    answer: "In most cases, yes. Your telecom operator holds the numbers, and GS IT coordinates porting them to the new IP phone system. Timing depends on the operator, and your current system stays in service until the transfer is complete. Call routing, queuing and call logs can be set up during the same move.",
  },
  {
    question: "What is SIP and why is it important for IP phones?",
    answer: "Session Initiation Protocol (SIP) is a core technology that controls communication sessions across IP networks, initiating, maintaining, and ending phone, video, and message sessions. SIP allows the IP phone system to integrate with various communication platforms and services. Where the phones and system support it, GS IT adds TLS for call setup and SRTP for call audio, which helps protect business conversations from unauthorized access.",
  },
  {
    question: "What are the business benefits of IP telephony?",
    answer: "IP phones for business cut the number of phone lines you pay for, and calls between your UAE offices over your own network carry no extra call charge. IVR sends customers to the right person, and call logs show managers how calls are handled. Staff also get group calling, call forwarding and voicemail-to-email. You can add users as you grow, whether you run a corporate IP phone system or IP phones for a small business. Your UAE telecom operator charges for calls to outside numbers.",
  },
  {
    question: "What is the difference between IP phones and traditional landlines?",
    answer: "Traditional landlines are designed mainly for voice calls over a dedicated line. IP phones use your office network and can add video conferencing, instant messaging and links to business applications. Staff can also answer calls remotely through mobile apps. Users and features are easier to add, which makes an IP-based phone system a practical long-term investment.",
  },
  {
    question: "Do I need special hardware for IP phone solutions?",
    answer: "Most offices need IP handsets, a suitable network and an IP PBX, which can be on-premises or cloud-hosted. Outside calls also need a SIP trunk or phone line from a licensed UAE telecom operator. PoE switches let each phone use a single Ethernet cable for both power and data. A cloud-hosted system removes the PBX hardware but still needs a stable internet connection. The price of an IP phone in Dubai varies by model and features, and GS IT advises on suitable handsets during the consultation.",
    links: [{ text: "single Ethernet cable for both power and data", href: "/structured-cabling-company" }],
  },
  {
    question: "How secure are GS IT's IP phone solutions?",
    answer: "GS IT sets up encrypted calling on phones and systems that support it, which helps keep your business conversations private. During the consultation, we confirm which handsets and phone systems support encryption.",
  },
  {
    question: "What kind of support does GS IT provide?",
    answer: "As part of its IP telephony services in Dubai, GS IT offers remote support, maintenance and troubleshooting under an optional IT AMC plan. Before deployment, the team reviews your communication requirements and recommends a suitable setup.",
    links: [{ text: "remote support, maintenance and troubleshooting", href: "/it-amc-dubai" }],
  },
  {
    question: "How do I choose the right IP telephone system for my business?",
    answer: "Start with your business size, number of users, call volume, remote work needs and expansion plans. These points help decide whether a cloud-based or on-premises system is the better fit. GS IT reviews them with businesses in Dubai before recommending an IP telephony solution.",
  },
  {
    question: "How much does an IP phone system cost in Dubai?",
    answer: "The cost of a business IP phone system depends on the number of users, the handset models, whether the IP PBX is cloud-hosted or on-premises, and the support plan. PoE handsets need only one cable for power and data, which reduces wiring. UC clients may be included with the phone system or licensed separately. Your UAE telecom operator bills line rental and outside calls separately. GS IT confirms handset options and pricing after a free consultation.",
  },
  {
    question: "Does GS IT offer IP phone systems for small businesses?",
    answer: "Yes. GS IT sets up IP phone systems for small offices as well as large enterprises. An IP phone system for a small business typically combines a few IP handsets with a cloud-hosted or compact on-premises PBX, simple extension management, and the same call routing, voicemail and IVR features as larger systems, with room to add users as the business grows.",
  },
]
};
