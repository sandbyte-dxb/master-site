// Generated word for word from the design handoff (pages/cloud-pbx-dubai.html).
// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
import type { CyberSolutionContent } from "../types";
import { portfolioData } from "@/app/components/common/data";
import {
  CONTACTS,
  ROUTES,
  partnerLogo,
} from "../shared/it-infrastructure-shared";
// TEMP: reuse the IT AMC page's client logos until cloud PBX has its own
import { TrustedbyData as CLIENT_LOGOS } from "@/app/components/ItAmcDubai/data";
const QUOTE = "#cloud-pbx-quote";
// The SEO handoff links this page to the IP telephone page instead of ROUTES.ipPhone
const IP_PHONE = "/ip-telephone-solutions-dubai";
const IMG = "/assets/images/unified-communications";

export const cloudPbxDubai: CyberSolutionContent = {
  slug: "cloud-pbx-dubai",
  pageName: "Cloud PBX", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    tag: "Cloud PBX · Dubai & UAE",
    heading: "Cloud PBX & Cloud Phone\nSystems in Dubai",
    highlightLast: 3,
    description:
      "Move from on-site PBX hardware to a cloud phone system. GS IT sets up, migrates and supports cloud PBX for businesses across the UAE, letting your team answer calls on desk phones, laptops or mobiles.",

    buttons: [
      {
        text: "Compare cloud PBX brands",
        href: "#cloud-pbx-brands",
        outline: false,
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        href: QUOTE,
        outline: true,
        hideUrl: true,
      },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years of experience" },
      { value: "Hosted", desc: "No PBX hardware on site" },
      { value: "Any device", desc: "Desk, laptop & mobile" },
      { value: "UAE numbers", desc: "Moved with your operator" },
    ],
    image: {
      src: `${IMG}/cloud-pbx-dubai-banner.jpg`,
      alt: "Office worker smiling on a desk phone call while colleagues meet at a table behind her",
      width: 3712,
      height: 1530,
    },
    mobbanner: `${IMG}/cloud-pbx-dubai-mob-banner.jpg`,
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS },
    {
      id: "cloud-pbx-services",
      type: "grid",
      head: {
        tag: "Cloud phone system Dubai",
        heading: "Cloud PBX Services\nfrom GS IT",
        highlightLast: 3,
        subhead:
          "GS IT plans the move, sets up the system and supports it after go-live, as part of a wider range of VoIP and business communication solutions in the UAE.",
      },
      columns: 3,
      items: [
        {
          icon: "Layers",
          title: "Platform Recommendation",
          description:
            "Features and itemized costs compared to find the right fit for your size.",
        },
        {
          icon: "ArrowRightLeft",
          title: "SIP Trunk & Numbers",
          description:
            "Your SIP trunk and number move, coordinated with your telecom operator.",
        },
        {
          icon: "Headset",
          title: "Call Flow Design",
          description:
            "IVR menus, ring groups and business hours that guide callers quickly.",
        },
        {
          icon: "MonitorSmartphone",
          title: "Phones & Apps",
          description:
            "Desk phones, headsets and apps set up, tested and ready for your team.",
        },
        {
          icon: "Route",
          title: "Network Readiness",
          description:
            "Internet connection and backup checked at each site to support clear calls.",
        },
        {
          icon: "MonitorCog",
          title: "Cloud PBX Support & AMC",
          description:
            "Continued help with new users, routing changes and faults under an AMC.",
        },
      ],
      after: [
        {
          kind: "band",
          title: "Need IP phones for your office?",
          text: "GS IT supplies and installs IP phones for small offices and large enterprises, supporting both on-premises and cloud-hosted phone systems.",
          buttons: [{ text: "Explore IP phone solutions", href: IP_PHONE }],
        },
      ],
    },
    {
      id: "how-cloud-pbx-works",
      type: "stepTabs",
      head: {
        tag: "How cloud PBX works",
        heading: "How Cloud PBX Handles\na Business Call",
        highlightLast: 3,
        subhead:
          "See how a customer call reaches the right person through the greetings, menus and routing rules that GS IT configures for your business.",
      },
      items: [
        {
          title: "A customer dials your business number",
          text: "Your licensed telecom operator connects the call to your cloud phone system. In most cases, you can keep your existing 04 or 800 number.",
          receive: {
            label: "GS IT sets up",
            text: "SIP trunk connection, number mapping & outbound caller ID",
          },
        },
        {
          title: "The auto-attendant greets the caller",
          text: "Callers hear a greeting in English, Arabic or both and choose from a simple menu, while a separate message covers after-hours calls and public holidays.",
          receive: {
            label: "GS IT sets up",
            text: "IVR menu, greetings, business hours & holiday calendar",
          },
        },
        {
          title: "Routing rules pick the right person or team",
          text: "Calls go to the right person, department or branch based on the menu choice, the time of day or the number dialed.",
          receive: {
            label: "GS IT sets up",
            text: "Ring groups, routing rules & overflow between teams or offices",
          },
        },
        {
          title: "The call rings on desk, desktop & mobile",
          text: "The same extension rings on the desk phone, desktop app and mobile app. Staff can answer on any of them and move the call between devices.",
          receive: {
            label: "GS IT sets up",
            text: "Phone setup, app sign-in & call rules per user",
          },
        },
        {
          title: "Missed calls go to voicemail & email",
          text: "Callers can leave a voicemail that arrives by email, or the call can forward to a colleague. Call logs help your team follow up on missed calls.",
          receive: {
            label: "GS IT sets up",
            text: "Voicemail to email, forwarding rules & call logs or recording",
          },
        },
      ],
      after: [
        {
          kind: "band",
          title: "Need a call flow for your business?",
          text: "GS IT can design greetings, menus and routing rules that direct callers to the right department, during and after working hours.",
          buttons: [
            { text: "Plan your call flow", href: QUOTE, hideUrl: true },
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-features",
      type: "grid",
      head: {
        tag: "Cloud PBX features",
        heading: "Key Features of a\nCloud Business Phone System",
        highlightLast: 4,
        subhead:
          "Most cloud PBX platforms include the core calling features. Some, such as recording or integrations, depend on the plan you choose.",
      },
      columns: 3,
      items: [
        {
          icon: "Headset",
          title: "Auto-Attendant",
          description:
            "Greets callers in English or Arabic and guides them through IVR menus.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "Route",
          title: "Call Routing & Ring Groups",
          description:
            "Calls can ring several team members at once to help reduce wait times.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "PhoneForwarded",
          title: "Call Forwarding & Follow-Me",
          description:
            "Fewer missed calls, as the desk phone and mobile app can ring together.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "Voicemail",
          title: "Voicemail to Email",
          description:
            "Messages reach the user’s inbox as audio files, ready to play or share.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "MonitorSmartphone",
          title: "Mobile & Desktop Apps",
          description:
            "Staff can use the office number for business calls on a laptop or mobile.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "Building2",
          title: "Multi-Location Calling",
          description:
            "UAE sites call each other by extension without operator call charges.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "CircleDot",
          title: "Call Recording",
          description:
            "Recorded calls support staff training and help resolve disputes.",
          badge: { text: "Plan or add-on", tone: "blue" },
        },
        {
          icon: "MonitorCog",
          title: "Web Admin Portal",
          description:
            "Your team can add users and update call routing without an engineer visit.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "Plug",
          title: "CRM & Directory Integration",
          description:
            "Caller details and call logs link to supported CRMs, saving manual entry.",
          badge: { text: "Depends on platform & plan" },
        },
      ],
    },
    {
      id: "cloud-pbx-process",
      type: "steps",
      head: {
        tag: "Deployment process",
        heading: "A Planned Cloud PBX Rollout\nfor Your Business",
        highlightLast: 3,
        subhead:
          "Your current phone system stays in place until the number move is complete, helping your team continue taking calls during the change.",
      },
      items: [
        {
          number: "01",
          title: "Review & Design",
          description:
            "GS IT reviews your users and call flows and recommends a platform with an itemized quote.",
        },
        {
          number: "02",
          title: "Setup & Configuration",
          description:
            "Our engineers prepare your extensions, greetings, routing rules, phones and calling apps.",
        },
        {
          number: "03",
          title: "Testing & Number Migration",
          description:
            "Test calls confirm the setup before your operator moves your numbers at the agreed time.",
        },
        {
          number: "04",
          title: "Training & Handover",
          description:
            "Your staff learn to use the new system, and your administrators can manage everyday changes.",
        },
      ],
    },
    {
      id: "cloud-pbx-benefits",
      type: "overview",
      head: {
        tag: "Business benefits",
        heading: "Why Dubai Businesses Move\nto a Cloud Phone System",
        highlightLast: 5,
        subhead:
          "With most cloud PBX plans, the provider hosts and updates the phone system, which frees your team from maintaining PBX hardware.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image: `${IMG}/cloud-pbx-benefits.webp`,
          alt: "Office desk in Dubai with a cloud PBX admin dashboard on a monitor, a softphone dialer on a laptop and the mobile app on a smartphone, with the Burj Khalifa in the window",
          title: "",
          dim: "",
          text: [],
          noHeading: true, // no empty <h3> on the photo
        },
        {
          variant: "light",
          icon: "Wallet",
          title: "Lower Upfront Cost",
          dim: "",
          text: [
            "Avoid the expense of buying, housing and replacing PBX hardware.",
          ],
          list: [
            "No server room equipment",
            "Predictable monthly or annual platform cost",
            "No operator charges for extension calls between UAE sites",
          ],
        },
        {
          variant: "light",
          icon: "ChartColumnIncreasing",
          title: "Scales with Your Team",
          dim: "",
          text: ["Add users as you hire, and remove them when staff leave."],
          list: [
            "Users added in the portal",
            "Capacity set by your plan, not hardware ports",
            "Extra numbers on the same trunk, subject to your operator",
          ],
        },
        {
          variant: "light",
          icon: "House",
          title: "Any Office, Any Device",
          dim: "",
          text: [
            "Take office calls at home, at a branch or while visiting clients.",
          ],
          list: [
            "Office caller ID on mobile",
            "One directory for every branch",
            "See who is available across the team",
          ],
        },
        {
          variant: "light",
          icon: "ShieldCheck",
          title: "Easier to Run & Recover",
          dim: "",
          text: [
            "Provider updates and simple online controls save time for your IT team.",
          ],
          list: [
            "Greetings & routing changed by your team",
            "Central call logs",
            "Calls rerouted to apps or another site when an office goes offline, if failover rules are set",
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-vs-traditional-pbx",
      type: "blocks",
      head: {
        tag: "Cloud PBX vs traditional PBX",
        heading: "Cloud PBX vs\nOn-Premises IP PBX",
        highlightLast: 3,
        subhead:
          "Both run modern IP phones. The difference is where the PBX runs, who maintains it and how you pay for it.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Factor",
            label: "On-premises IP PBX compared with cloud PBX",
            highlight: 1,
            columns: [
              {
                label: "On-premises IP PBX",
                sub: "Hardware in your office",
                short: "On-premises IP PBX",
              },
              {
                label: "Cloud PBX",
                sub: "Phone system as a service",
                short: "Cloud PBX",
              },
            ],
            rows: [
              {
                label: "Where it runs",
                values: [
                  { text: "A PBX appliance or server on your premises" },
                  { text: "A cloud platform run and updated by the provider" },
                ],
              },
              {
                label: "Upfront cost",
                values: [
                  { text: "Higher: PBX hardware, licenses & installation" },
                  { text: "Lower: setup & any desk phones" },
                ],
              },
              {
                label: "Ongoing cost",
                values: [
                  { text: "Support contract, upgrades & eventual replacement" },
                  {
                    text: "Subscription or annual license, per user or per call capacity",
                  },
                ],
              },
              {
                label: "Maintenance",
                values: [
                  { text: "Your IT team or integrator" },
                  {
                    text: "Platform updates handled by the provider; you manage users",
                  },
                ],
              },
              {
                label: "Scaling",
                values: [
                  { text: "Limited by hardware capacity & licenses" },
                  { text: "Users & sites added from the admin portal" },
                ],
              },
              {
                label: "Remote & mobile users",
                values: [
                  { text: "Possible, with remote access set up" },
                  { text: "Built in, with desktop & mobile apps" },
                ],
              },
              {
                label: "Office outage",
                values: [
                  {
                    text: "Phones stop in a power cut without backup power; an internet outage can stop outside calls",
                  },
                  {
                    text: "The platform stays online; calls can go to apps or another site if failover rules are set",
                  },
                ],
              },
              {
                label: "Often a fit when",
                values: [
                  {
                    text: "You need full on-site control or have a recent PBX investment",
                  },
                  {
                    text: "You want flexibility, remote working & minimal hardware",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "cloud-pbx-brands",
      type: "choices",
      head: {
        tag: "Cloud PBX brands in Dubai",
        heading: "Compare\nCloud PBX Brands",
        highlightLast: 3,
        subhead:
          "Each brand packages cloud calling differently: hosted by the brand, in your own cloud or inside your collaboration app.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("3cx-logo.png", "3CX logo"),
              partner: "Partner",
              title: "3CX Phone System",
              text: {
                text: "A software phone system sold as one annual license for the whole system.",
              },
              rows: [
                {
                  label: "Deployment",
                  text: "Hosted by 3CX, self-hosted on Microsoft Azure, or on-premises",
                },
                {
                  label: "Licensing",
                  text: "Basic, PRO or AI edition, sized by simultaneous calls rather than per user",
                },
                {
                  label: "Often a fit when",
                  text: "You want one annual license for the whole system, sized by call volume",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("yeastar-logo.png", "Yeastar logo"),
              partner: "Partner",
              title: "Yeastar PBX System",
              text: {
                text: "A unified communications phone system offered as a cloud service, as software or as an appliance.",
              },
              rows: [
                {
                  label: "Deployment",
                  text: "Cloud Edition (hosted by Yeastar or in your own cloud), Software Edition or Appliance Edition",
                },
                {
                  label: "Apps",
                  text: "Linkus clients for web, Windows, macOS, iOS & Android",
                },
                {
                  label: "Often a fit when",
                  text: "You want simple administration and the option to mix cloud and on-site systems",
                  blue: true,
                },
              ],
              button: { text: "Yeastar PBX", href: ROUTES.yeastarPbx },
            },
            {
              logo: partnerLogo("microsoft-logo-3.png", "Microsoft logo"),
              partner: "Partner",
              title: "Microsoft Teams Phone",
              text: {
                text: "Adds business calling to Microsoft Teams, so staff call from the app they already use for chat and meetings.",
              },
              rows: [
                {
                  label: "Deployment",
                  text: "Microsoft 365 cloud, connected to your UAE numbers through a licensed operator",
                },
                {
                  label: "Licensing",
                  text: "Microsoft licenses per user, plus connection and operator costs",
                },
                {
                  label: "Often a fit when",
                  text: "Your organization is already standardized on Microsoft 365",
                  blue: true,
                },
              ],
              button: {
                text: "Teams Direct Routing",
                href: "/microsoft-teams-direct-routing-dubai",
              },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which platform fits?",
          text: "Share your number of users and preferred features, and GS IT will suggest the platform that suits your business.",
          buttons: [
            {
              text: "Get a Platform Recommendation",
              shortText: "Platform recommendation",
              href: QUOTE,
              hideUrl: true,
            },
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-use-cases",
      type: "problems",
      head: {
        tag: "Business applications",
        heading: "Cloud PBX for SMEs, Enterprises\n& Distributed Teams",
        highlightLast: 3,
        subhead:
          "Cloud PBX can support a small startup or a company with many branches, with call handling set up to suit each team.",
      },
      problemLabel: "Your situation",
      solutionLabel: "How cloud PBX helps",
      rows: [
        {
          problem: {
            title: "Startup or SME without an IT team",
            text: "You need a professional number and greeting, but no hardware to manage.",
          },
          solution: {
            text: "Go live on apps and a few desk phones, then add users as you hire.",
          },
        },
        {
          problem: {
            title: "Growing company with an office move ahead",
            text: "A PBX tied to one building makes moves and expansion slow and costly.",
          },
          solution: {
            text: "In most cases, your numbers and extensions move with you, and phones reconnect at the new office.",
          },
        },
        {
          problem: {
            title: "Branches across the UAE on separate systems",
            text: "Calls between offices cost money and each site has its own setup.",
          },
          solution: {
            text: "One system for offices in Dubai, Abu Dhabi, Sharjah and other emirates, with extension dialing and a shared reception.",
          },
        },
        {
          problem: {
            title: "Sales & field staff away from their desks",
            text: "Customers call personal mobiles, and calls are lost when staff leave.",
          },
          solution: {
            text: "Staff use the mobile app with the company caller ID, keeping customer calls on company numbers.",
          },
        },
        {
          problem: {
            title: "Enterprise with an aging PBX",
            text: "The PBX is near end of support, and staff already work in a collaboration app.",
          },
          solution: {
            text: "Phased move to cloud PBX or collaboration-app calling, one site or department at a time.",
          },
        },
        {
          problem: {
            title: "Hybrid team split between home & office",
            text: "Callers can’t tell who is in today, and transfers fail outside the office.",
          },
          solution: {
            text: "Presence, transfers and ring groups work the same at home and in the office.",
          },
        },
      ],
      after: [
        {
          kind: "note",
          icon: "ChartColumn",
          text: {
            text: "Cloud PBX suits everyday call queues. Teams that need agent dashboards, call-back or detailed reporting can explore our call center solutions.",
            links: [{ text: "call center solutions", href: ROUTES.callCenter }],
          },
        },
      ],
    },
    {
      id: "cloud-pbx-industries",
      type: "overview",
      head: {
        tag: "Industries served",
        heading: "Cloud Phone Systems\nAcross UAE Industries",
        highlightLast: 3,
        subhead:
          "Call flows differ by industry, and these examples show how a cloud phone system can support each one.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "Building2",
          title: "Real Estate & Brokerage",
          dim: "",
          text: [
            "Agents answer listing calls on mobile using the agency number.",
          ],
        },
        {
          variant: "light",
          icon: "Hotel",
          title: "Hospitality & F&B",
          dim: "",
          text: [
            "One reservation number serves several outlets, with after-hours messages.",
          ],
        },
        {
          variant: "light",
          icon: "SquarePlus",
          title: "Clinics & Healthcare",
          dim: "",
          text: [
            "Bilingual menus direct patients to appointments or the right department.",
          ],
        },
        {
          variant: "light",
          icon: "Briefcase",
          title: "Professional Services",
          dim: "",
          text: [
            "Direct lines for partners and professional call handling for clients.",
          ],
        },
        {
          variant: "dark",
          tall: true,
          label: "More sectors",
          title: "Also Common in These Sectors",
          dim: "",
          text: [],
          list: [
            "Retail & e-commerce: stores and head office on one system",
            "Logistics & trading: warehouse, office and drivers by extension",
            "Education: admissions and departments behind one number",
            "Facilities & construction: site teams on the mobile app",
          ],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT\nfor Your Cloud PBX",
        highlightLast: 4,
        subhead:
          "Clear calls depend on a reliable network and careful setup, and GS IT plans both as part of your cloud PBX project.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "Cloud",
          title: "Brand-Neutral Advice",
          dim: "",
          text: [
            "We compare platforms against your needs and budget and explain the trade-offs clearly.",
          ],
        },
        {
          variant: "light",
          icon: "Route",
          title: "Network-Ready Voice",
          dim: "",
          text: [
            "Our specialists check the switching & routing, Wi-Fi and firewalls your calls depend on.",
          ],
          links: [
            { text: "switching & routing", href: ROUTES.switching },
            { text: "Wi-Fi", href: ROUTES.wifi },
            { text: "firewalls", href: ROUTES.ngfw },
          ],
        },
        {
          variant: "light",
          icon: "FileText",
          title: "Planned Number Migration",
          dim: "",
          text: [
            "Your telecom operator and our engineers agree on a switchover time to limit disruption.",
          ],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "Dubai-Based Delivery Team",
          dim: "",
          text: [
            "Our engineers install your phones and apps and provide on-site training across the UAE.",
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "Cloud PBX Partners",
      logoClass:
        "h-[28px] lg:h-[34px] 3xl:h-[40px] max-w-full object-contain mx-auto", // smaller than the default logo strip (42 / 50 / 58px)
      logos: [
        partnerLogo("3cx-logo.png", "3CX logo"),
        partnerLogo("yeastar-logo.png", "Yeastar logo"),
        partnerLogo("microsoft-logo-3.png", "Microsoft logo"),
      ],
    },
    {
      id: "unified-communications-services",
      type: "blocks",
      head: {
        tag: "Related services",
        heading: "Related Business\nCommunication Solutions",
        highlightLast: 2,
        subhead:
          "Cloud PBX often connects with meeting rooms, contact centers and office networks, and GS IT can coordinate them through one point of contact.",
      },
      after: [
        {
          kind: "links",
          columns: 3,
          items: [
            {
              title: "IP Phone Solutions",
              text: "IP phones, on-premises or cloud PBX",
              href: IP_PHONE,
            },
            {
              title: "Call Center Solutions",
              text: "Agent queues, omnichannel & reporting",
              href: ROUTES.callCenter,
            },
            {
              title: "Video Conferencing",
              text: "Meeting rooms set up for video calls",
              href: ROUTES.videoConferencing,
            },
            {
              title: "Wi-Fi Solutions",
              text: "Wireless coverage for calls on the move",
              href: ROUTES.wifi,
            },
            {
              title: "Switching & Routing",
              text: "PoE switches & voice QoS for your office",
              href: ROUTES.switching,
            },
            {
              title: "IT AMC",
              text: "AMC for phone systems & wider IT",
              href: ROUTES.itAmc,
            },
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Cloud PBX\nQuestions",
        highlightLast: 1,
        subhead: ``,
      },
      left: 7,
      showAllOnMobile: true, // no "See All" button on phones
      items: [
        {
          question: "What is a cloud PBX?",
          answer:
            "A cloud PBX is a business phone system hosted in the cloud and delivered as a service. PBX stands for private branch exchange, the system that connects your internal extensions and outside lines. A cloud PBX gives you extensions, an auto-attendant, call routing, voicemail and calling apps over the internet, without PBX hardware in your office. Your office needs a stable internet connection, a SIP trunk or calling service, and phones or apps. GS IT sets up and supports cloud PBX for businesses in Dubai and across the UAE.",
        },
        {
          question: "How is cloud PBX different from an on-premises IP PBX?",
          answer:
            "An on-premises IP PBX runs on hardware in your building, which you buy, maintain and eventually replace. A cloud PBX runs on a provider’s platform, so updates and capacity are handled for you and you pay a subscription or annual license. Our IP phone solutions cover handsets and installation for either option.",
          links: [{ text: "IP phone solutions", href: IP_PHONE }],
        },
        {
          question: "What is the difference between cloud PBX and hosted PBX?",
          answer:
            "The terms are often used for the same thing. Hosted PBX usually means a PBX instance run for you in a provider’s data center, while cloud PBX usually means a platform delivered as a service with apps and automatic updates. When we quote, we state exactly who hosts and maintains the system.",
        },
        {
          question: "Can we use cloud PBX with UAE phone numbers?",
          answer:
            "Yes. In the UAE, VoIP calls to and from the public phone network run through licensed telecom operators. We connect your cloud PBX to a business SIP trunk or calling service from a licensed operator, so your UAE numbers and external calls run on licensed services.",
        },
        {
          question: "Can we keep our existing business numbers?",
          answer:
            "In most cases, yes. Your numbers are held by your telecom operator, so we coordinate with them to move your number range from your current lines or PRI to the new SIP trunk or service. Timing depends on the operator, and your old system stays in place until the move completes.",
        },
        {
          question: "What internet connection does cloud PBX need?",
          answer:
            "A stable connection matters more than a fast one. Ten calls at once need only about 1 Mbps in each direction, and we recommend a business fiber connection, voice priority (QoS) on your router or firewall and, for important sites, a backup internet link.",
          links: [{ text: "voice priority (QoS)", href: ROUTES.switching }],
        },
        {
          question: "Can we use our existing IP phones?",
          answer:
            "Often, yes. Most standard SIP desk phones can be registered to a cloud PBX if the platform supports the model. Older phones locked to one PBX brand usually cannot be reused. We check your phone models during the review.",
        },
        {
          question: "How much does cloud PBX cost in Dubai?",
          answer:
            "Cost depends on the platform, the number of users or simultaneous calls, the calling plan or SIP trunk charges from your operator, any desk phones and headsets, and the setup work. After reviewing your users, sites and call flows, GS IT sends an itemized quote with each part listed separately. See our brand comparison for how each platform is licensed.",
          links: [
            {
              text: "brand comparison",
              href: "#cloud-pbx-brands",
              hideUrl: true,
            },
          ],
        },
        {
          question:
            "What happens to our calls if the office internet goes down?",
          answer:
            "The cloud PBX is not in your office, so it stays reachable. If failover rules are set, calls can go to mobile apps, another branch or forwarding numbers until the connection is back. A second internet link at the office can keep desk phones working too.",
          links: [
            {
              text: "second internet link",
              href: "/sd-wan-branch-connectivity-dubai",
            },
          ],
        },
        {
          question:
            "3CX, Yeastar or Microsoft Teams Phone: which should we choose?",
          answer:
            "It depends on how you want to license and run the system. 3CX is sold as one annual license sized by simultaneous calls. Yeastar P-Series comes as a cloud, software or appliance edition. Microsoft Teams Phone suits organizations already working in Microsoft 365, connected through Direct Routing. We compare them against your users, sites and budget.",
          links: [
            { text: "Yeastar P-Series", href: ROUTES.yeastarPbx },
            { text: "Microsoft 365", href: ROUTES.microsoft365 },
          ],
        },
        {
          question: "Is cloud PBX suitable for a call center?",
          answer:
            "Cloud PBX handles everyday call queues, ring groups and basic reporting well. Teams that need agent dashboards, call-back, omnichannel messaging, quality monitoring or detailed agent analytics are better served by a dedicated contact center platform. See our call center solutions.",
          links: [{ text: "call center solutions", href: ROUTES.callCenter }],
        },
        {
          question: "How long does it take to move to cloud PBX?",
          answer:
            "It depends on the number of users and sites, how many numbers need to move and the phones involved. A small office can usually be set up faster than a multi-branch rollout. We agree a schedule in the quotation, including the operator’s number migration timing.",
        },
        {
          question: "Can we choose where our cloud PBX is hosted?",
          answer:
            "Yes. Most businesses use a system hosted and updated by the platform provider. If you need more control over where data is stored, or custom integrations, the PBX software can run in your own Microsoft Azure subscription. You can also keep an on-premises PBX at one site and move the others to the cloud in stages.",
        },
      ],
    },
    // Not shown on the page (commented out in Index.tsx); kept as they were
    {
      id: "cloud-pbx-rollout",
      type: "stepList",
      head: {
        tag: "Cloud PBX implementation",
        heading: "How We Move Your Phones\nto the Cloud",
        highlightLast: 3,
        subhead:
          "Calls keep running on your current system until the new one is built, tested and approved by you.",
      },
      items: [
        {
          title: "We Review Your Current Setup",
          text: "Users, sites, numbers, call flows and internet links, plus the phones you already own.",
          part: {
            label: "Your part:",
            text: "Share a recent phone bill and your extension list",
          },
        },
        {
          title: "We Design & Quote",
          text: "Recommended platform, call flows, phones and an itemized quote with each cost listed separately.",
        },
        {
          title: "We Build & Test",
          text: "Users, IVR, routing and apps are configured and test calls are made before any number moves.",
          part: { label: "Your part:", text: "Test the apps with a few users" },
        },
        {
          title: "Numbers Move & Go Live",
          text: "The number move is coordinated with your operator in an agreed window, with your old system kept as a fallback until it completes.",
        },
        {
          title: "We Train & Support",
          text: "User training, an admin handover and support for changes after go-live.",
        },
      ],
      aside: {
        title: "Sample Cloud PBX Setup",
        label: "Illustrative example",
        rows: [
          {
            label: "Sites",
            text: "Dubai head office plus an Abu Dhabi branch",
          },
          {
            label: "Users",
            text: "60 users, 15 of them on mobile & desktop apps only",
          },
          {
            label: "Numbers",
            text: "Main 04 number plus direct lines, moved with the operator",
          },
        ],
        bars: {
          title: "Internet bandwidth reserved for voice",
          items: [
            { label: "Peak today, 20 calls", value: "~2 Mbps", percent: 50 },
            { label: "With growth, 30 calls", value: "~3 Mbps", percent: 75 },
            {
              label: "Reserved with QoS",
              value: "4 Mbps",
              percent: 100,
              ok: true,
            },
          ],
          note: "A G.711 call uses roughly 90 to 100 kbps in each direction including network overhead. Compressed codecs use less, but stable latency matters more than raw speed.",
        },
        chips: [
          { text: "Backup internet failover", active: true },
          { text: "Bilingual auto-attendant" },
          { text: "3 ring groups" },
          { text: "Voicemail to email" },
          { text: "Mobile apps" },
          { text: "Extension dialing between sites" },
        ],
      },
    },
    {
      id: "cloud-pbx-pricing",
      type: "quote",
      head: {
        tag: "Cloud PBX cost factors",
        heading: "Cloud PBX Sizing, Licensing\n& Cost Factors",
        highlightLast: 3,
        subhead:
          "Cloud phone systems are sized and licensed in different ways. Here is what we size against and what a GS IT quote lists, so you can compare like for like.",
      },
      checks: {
        title: "What we size against",
        items: [
          "Number of users & extensions",
          "Peak simultaneous calls",
          "Offices, branches & remote staff",
          "Numbers to keep or add",
          "Local, mobile & international call volume",
          "Desk phones vs app-only users",
          "Recording, integrations & collaboration-app calling",
          "Internet links & backup at each site",
        ],
        tip: {
          label: "Tip:",
          text: "compare quotes on the same basis. Some platforms charge per user and others by simultaneous calls, and call charges from the operator are often listed separately.",
        },
      },
      table: {
        title: "What a cloud PBX quote is made of",
        rows: [
          {
            label: "Platform subscription or license",
            text: "Monthly or annual, per user or per simultaneous call depending on the platform.",
          },
          {
            label: "SIP trunk & calling charges",
            text: "Line rental and call charges billed by your licensed telecom operator for your UAE numbers.",
          },
          {
            label: "Phones & headsets (optional)",
            text: "IP desk phones, conference phones and headsets, bought once. App-only users need none.",
          },
          {
            label: "Setup & number migration",
            text: "Call flow design, configuration, number move, phone setup and training by GS IT.",
          },
          {
            label: "Support (optional)",
            text: "Ongoing changes, user adds and troubleshooting after go-live.",
          },
        ],
      },
      after: [
        {
          kind: "band",
          title:
            "Want a like-for-like comparison with your current phone bills?",
          text: "Share your user count, sites and a recent phone bill. We’ll send an itemized cloud PBX quote with each cost listed separately.",
          buttons: [
            { text: "Request an Itemized Quote", href: QUOTE, hideUrl: true },
          ],
        },
      ],
    },
  ],
  contact: {
    tag: "Cloud PBX consultation",
    heading: "Ready to Move Your Phones\nto the Cloud?",
    highlightLast: 3,
    text: "Tell us how many users and offices you have, your current phone system and how calls should be answered. A GS IT engineer will review it and send a recommended platform, call flow and itemized quote.",

    image: `${IMG}/cloud-pbx-cta.svg`,
    contacts: CONTACTS,
    formId: "cloud-pbx-quote",
    formTitle: "Request a Cloud PBX Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        { label: "New cloud phone system", value: "New cloud PBX" },
        {
          label: "Move our existing PBX to the cloud",
          value: "Move on-premises PBX to cloud",
        },
        {
          label: "Calling in our collaboration app",
          value: "Microsoft Teams calling",
        },
        "Add branches or remote users",
        {
          label: "Support for an existing cloud PBX",
          value: "Cloud PBX support",
        },
        "Other",
      ],
    },
    engineer: "unified communications engineer",
    messageLabel: "Tell us about your phone setup",
    messagePlaceholder:
      "35 users, 2 offices, old on-premises PBX. Want mobile apps and to keep our 04 number.",
    submit: "Submit request",
  },
};
