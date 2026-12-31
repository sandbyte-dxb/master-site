// Generated word for word from the design handoff (pages/call-center-solutions.html).
// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
// Served at /call-center-solutions; the old slug /integrated-call-center-solutions redirects there (next.config.ts), and the older design is kept at /backup/integrated-call-center-solutions.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";
import {
  CLIENT_LOGOS,
  CONTACTS,
  ROUTES,
  partnerLogo,
} from "../shared/it-infrastructure-shared";
import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
const QUOTE = "#call-center-quote";
// The SEO handoff links this page to the IP telephone page instead of ROUTES.ipPhone
const IP_PHONE = "/ip-telephone-solutions-dubai";

export const callCenterSolutions: CyberSolutionContent = {
  slug: "call-center-solutions",
  pageName: "Call Center Solutions", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    tag: "Contact Center Solutions Dubai",
    heading: "Integrated Call Center Solutions\nin Dubai, UAE",
    highlightLast: 3,
    description:
      "Give every customer a faster route to the right person. GS IT designs, supplies, installs, integrates and supports call center solutions in Dubai and across the UAE, from a ten-seat support desk to a multi-site contact center handling voice, chat and messaging.",
    keypoints: [
      "Platform, licenses, headsets & setup from one accountable team",
      "Voice, chat & messaging in one agent workspace, linked to your CRM",
      "Itemized quote, with every cost listed separately",
    ],
    buttons: [
      {
        text: "Request a Call Center Consultation",
        href: QUOTE,
        outline: false,
      },
      {
        text: `Call ${contactData.phone}`,
        href: contactData.phoneHref,
        outline: true,
        icon: "Phone",
      },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Smart Routing", desc: "Calls reach the right agent" },
      { value: "Omnichannel", desc: "Voice, chat & messaging" },
      { value: "Live Insight", desc: "Dashboards for supervisors" },
    ],
    image: {
      src: "/assets/images/unified-communications/call-center-solutions-hero.webp",
      alt: "Call center agent wearing a headset at his desk in a Dubai office, with colleagues on calls behind him",
      width: 1800,
      height: 1197,
    },
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "call-center-services",
      type: "grid",
      head: {
        tag: "What GS IT delivers",
        heading: "Call Center Services,\nDesign to Support",
        highlightLast: 3,
        subhead:
          "GS IT matches the platform to your call volume, connects it with the systems you already use and supports your team as it grows.",
      },
      columns: 3,
      items: [
        {
          icon: "Layers",
          title: "Platform & Licensing",
          description:
            "The right platform and licenses for your agents, channels and budget.",
        },
        {
          icon: "Route",
          title: "Routing & Queue Design",
          description:
            "Queues, menus and opening hours planned to help shorten waiting times.",
        },
        {
          icon: "Plug",
          title: "CRM & Helpdesk Integration",
          description:
            "Customer details appear on screen, giving agents context for better service.",
        },
        {
          icon: "ArrowRightLeft",
          title: "Phone Lines & Network Readiness",
          description:
            "Phone lines, internet and backup checked to support clear calls at peak times.",
        },
        {
          icon: "Headset",
          title: "Agent Headsets & Desks",
          description:
            "Headsets, IP phones and calling apps set up, tested and ready for agents.",
        },
        {
          icon: "MonitorCog",
          title: "Call Center Support & AMC",
          description:
            "Continued help with updates, queue changes and faults under an AMC.",
        },
      ],
      after: [
        {
          kind: "note",
          icon: "Phone",
          title: "Need an office phone system instead?",
          text: {
            text: "For a cloud-hosted business phone system, see Cloud PBX. For IP phones with an on-premises or cloud-hosted phone system, see IP phone solutions.",
            links: [
              { text: "Cloud PBX", href: ROUTES.cloudPbx },
              { text: "IP phone solutions", href: IP_PHONE },
            ],
          },
        },
      ],
    },
    {
      id: "how-call-center-works",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "From First Ring\nto the Right Agent",
        highlightLast: 4,
        subhead:
          "See how calls and messages reach the right agent through the menus, queues and routing rules that GS IT configures for your team.",
      },
      items: [
        {
          title: "The customer calls or sends a message",
          text: "Customers can reach you by phone, chat or messaging, and all contacts follow the same routing rules. Your licensed telecom operator provides the phone line.",
          receive: {
            label: "GS IT sets up",
            text: "SIP trunk, number mapping & messaging channel connections",
          },
        },
        {
          title: "Self-service handles simple requests",
          text: "A voice menu or licensed AI agent answers common questions and can offer a callback, while requests that need more help pass to an agent.",
          receive: {
            label: "GS IT sets up",
            text: "Menus, languages, self-service flows & callback options",
          },
        },
        {
          title: "Routing picks the right agent",
          text: "Customers join a queue and are connected to a suitable agent based on skill, language or priority.",
          receive: {
            label: "GS IT sets up",
            text: "Queues, agent skills, priorities & overflow between teams",
          },
        },
        {
          title: "The agent sees the full history",
          text: "With CRM integration, the customer’s record opens on screen with earlier calls and messages, which saves customers from repeating themselves.",
          receive: {
            label: "GS IT sets up",
            text: "Agent workspace, CRM screen pop & interaction logging",
          },
        },
        {
          title: "Supervisors watch, coach & report",
          text: "Supervisors can follow queues live, support agents during calls and use scheduled reports to improve service.",
          receive: {
            label: "GS IT sets up",
            text: "Wallboard, recording rules & scheduled reports",
          },
        },
      ],
      after: [
        {
          kind: "band",
          title: "Planning a new contact center or replacing an old one?",
          text: "GS IT can plan the queues, channels and routing rules that suit your team size and working hours.",
          buttons: [{ text: "Discuss Your Contact Center", shortText: "Discuss your center", href: QUOTE, hideUrl: true }],
          fitButtons: true, // phones: the button swaps to its short label instead of wrapping
        },
      ],
    },
    {
      id: "call-center-features",
      type: "grid",
      head: {
        tag: "Core capabilities",
        heading: "Call Center Features\nYour Team Can Rely On",
        highlightLast: 5,
        subhead:
          "Most contact center platforms include the core routing and reporting tools. Others depend on the edition, plan or add-on you choose.",
      },
      columns: 3,
      items: [
        {
          icon: "Route",
          title: "Smart Call Routing",
          description:
            "Customers reach an agent with the right language or product knowledge.",
          badge: { text: "Depends on platform & edition" },
        },
        {
          icon: "Grid3x3",
          title: "Voice Menus & Self-Service",
          description:
            "Bilingual menus answer routine questions and direct callers to the right team.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "PhoneOutgoing",
          title: "Queue Callback",
          description:
            "Customers can request a return call and avoid waiting on hold.",
          badge: { text: "Depends on platform & edition" },
        },
        {
          icon: "MessageSquareText",
          title: "Omnichannel Messaging",
          description:
            "WhatsApp, SMS, website chat and email managed alongside calls in one place.",
          badge: { text: "Plan or add-on", tone: "blue" },
        },
        {
          icon: "MonitorCog",
          title: "Agent Workspace & CRM",
          description:
            "Customer details, call controls and past interactions appear on one screen.",
          badge: { text: "Depends on platform & edition" },
        },
        {
          icon: "CircleDot",
          title: "Call Recording",
          description:
            "Recorded calls support agent training and help settle customer disputes.",
          badge: { text: "Plan or add-on", tone: "blue" },
        },
        {
          icon: "ChartColumn",
          title: "Live Monitoring & Coaching",
          description:
            "Supervisors follow queues live and can support agents during calls.",
          badge: { text: "Depends on platform & edition" },
        },
        {
          icon: "FileText",
          title: "Reports & Analytics",
          description:
            "Clear figures on wait times and missed calls help managers plan changes.",
          badge: { text: "Usually included", tone: "green" },
        },
        {
          icon: "Phone",
          title: "Outbound & Click-to-Call",
          description:
            "Agents can dial from the CRM for follow-ups, renewals and campaigns.",
          badge: { text: "Depends on platform & edition" },
        },
      ],
    },
    {
      id: "call-center-ai-features",
      type: "overview",
      head: {
        tag: "AI contact center features",
        heading: "AI That Supports\nYour Agents",
        highlightLast: 2,
        subhead:
          "AI features come from specific platforms and add-on licenses. We confirm what your chosen platform supports before it goes into a quote.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image:
            "/assets/images/unified-communications/call-center-ai-features.webp",
          alt: "Smiling contact center agent with a headset working at a laptop in a bright office",
          title: "",
          dim: "",
          text: [],
          noHeading: true, // no empty <h3> on the photo
        },
        {
          variant: "light",
          icon: "Sparkles",
          title: "AI Voice Agents",
          dim: "",
          text: [
            "AI answers common requests at any hour and passes others to your team.",
          ],
          list: [
            "Order status, bookings & FAQs",
            "After-hours answering",
            "Handover to an agent with context",
          ],
        },
        {
          variant: "light",
          icon: "Headset",
          title: "Live Agent Copilot",
          dim: "",
          text: [
            "On-screen suggestions and transcripts help agents respond with confidence.",
          ],
          list: [
            "Live transcription",
            "Sentiment flags for supervisors",
            "Call summaries after each call",
          ],
        },
        {
          variant: "light",
          icon: "Fingerprint",
          title: "Fraud & Identity Verification",
          dim: "",
          text: [
            "Voice checks help flag suspicious callers before they reach an agent.",
          ],
          list: [
            "Voiceprint checks for enrolled callers",
            "Alerts on unusual caller behavior",
            "Works alongside your existing verification steps",
          ],
        },
        {
          variant: "light",
          icon: "ChartColumn",
          title: "Quality & Workforce Planning",
          dim: "",
          text: [
            "Quality scores and forecasts help managers coach agents and plan shifts.",
          ],
          list: [
            "QA scoring beyond manual sampling",
            "Forecasts by hour & channel",
            "Coaching points for team leaders",
          ],
        },
      ],
    },
    {
      id: "call-center-rollout",
      type: "steps",
      head: {
        tag: "How we deliver it",
        heading: "From Discovery\nto Go-Live",
        highlightLast: 2,
        subhead:
          "Your current system stays in use until the new platform is built, tested with real calls and approved by you.",
      },
      items: [
        {
          number: "01",
          title: "Review & Planning",
          description:
            "GS IT reviews your call volumes, channels and existing systems, along with recent call reports.",
        },
        {
          number: "02",
          title: "Design & Quotation",
          description:
            "You receive a routing plan, a platform recommendation and an itemized quote to approve.",
        },
        {
          number: "03",
          title: "Setup & Integration",
          description:
            "Our engineers configure queues, menus and channels, and connect your CRM or helpdesk.",
        },
        {
          number: "04",
          title: "Pilot & Training",
          description:
            "A small group of agents tests the system with real calls, and your team receives training.",
        },
      ],
    },
    {
      id: "call-center-benefits",
      type: "blocks",
      head: {
        tag: "Benefits",
        heading: "Faster Service,\nClearer Oversight",
        highlightLast: 2,
        subhead:
          "The right platform helps keep service quick and consistent, and gives supervisors a clear view of each queue.",
      },
      after: [
        {
          kind: "cards",
          columns: 4,
          items: [
            {
              kicker: "What changes",
              icon: "Clock",
              dark: true,
              title: "Lower Handle Time",
              description:
                "Customer information on screen reduces the time agents spend searching during each call.",
            },
            {
              title: "Higher First-Contact Resolution",
              description:
                "Customers reach a skilled agent sooner, helping reduce transfers and repeat calls for your team.",
            },
            {
              title: "Fewer Lost Customers",
              description:
                "Callback and overflow options help customers get through at busy times without a long wait.",
            },
            {
              title: "Room to Grow",
              description:
                "Add agents and channels as your business grows, within the limits of your platform and license.",
            },
          ],
        },
      ],
    },
    {
      id: "call-center-vs-pbx",
      type: "blocks",
      head: {
        tag: "Contact center vs phone system",
        heading: "Business Phone System\nvs Contact Center Platform",
        highlightLast: 4,
        subhead:
          "A phone system shares calls between colleagues, while a contact center platform also manages queues, agents and service performance.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Factor",
            label:
              "Business phone system compared with a contact center platform",
            highlight: 1,
            columns: [
              { label: "Business phone system", sub: "PBX ring groups" },
              {
                label: "Contact center platform",
                sub: "Queues, agents & channels",
              },
            ],
            rows: [
              {
                label: "How calls are shared",
                values: [
                  { text: "Rings a group at once or in order" },
                  { text: "Queues with ACD, skills & priorities" },
                ],
              },
              {
                label: "While customers wait",
                values: [
                  { text: "Simple queues or voicemail" },
                  {
                    text: "Announcements, queue position & callback where supported",
                  },
                ],
              },
              {
                label: "Channels",
                values: [
                  { text: "Voice" },
                  {
                    text: "Voice plus chat, messaging & email, depending on plan",
                  },
                ],
              },
              {
                label: "What the agent sees",
                values: [
                  { text: "Caller ID" },
                  { text: "Customer record & history from your CRM" },
                ],
              },
              {
                label: "Supervisor tools",
                values: [
                  { text: "Call logs" },
                  { text: "Wallboard, listen, whisper, barge & recording" },
                ],
              },
              {
                label: "Reporting",
                values: [
                  { text: "Call history & basic reports" },
                  {
                    text: "Service levels, abandoned calls & agent performance",
                  },
                ],
              },
              {
                label: "AI features",
                values: [
                  { text: "Available on some systems" },
                  {
                    text: "AI agents, agent assist & QA scoring on supported platforms",
                  },
                ],
              },
              {
                label: "Often a fit when",
                values: [
                  { text: "A few people share incoming calls" },
                  { text: "A team’s main job is handling customer contacts" },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "call-center-brands",
      type: "choices",
      head: {
        tag: "Contact center brands in Dubai",
        heading: "Compare\nContact Center Brands",
        highlightLast: 3,
        subhead:
          "Each brand supports contact centers in a different way, through a phone system, a cloud platform or agent headsets.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("yeastar-logo.png", "Yeastar logo"),
              partner: "Partner",
              title: "Yeastar P-Series Contact Center",
              text: {
                text: "Call center and omnichannel features built into the Yeastar P-Series phone system.",
              },
              rows: [
                {
                  label: "Agent tools",
                  text: "Wallboard, queue panel and web workspace for agents and supervisors",
                },
                {
                  label: "Channels",
                  text: "Voice plus omnichannel messaging, such as WhatsApp and SMS",
                },
                {
                  label: "Licensing",
                  text: "Enterprise or Ultimate plan on the P-Series system",
                },
                {
                  label: "Often a fit when",
                  text: "You want contact center features in the same system as your office phones",
                  blue: true,
                },
              ],
              button: {
                text: "Yeastar solutions",
                href: ROUTES.yeastarPartner,
              },
            },
            {
              logo: partnerLogo("3cx-logo.png", "3CX logo"),
              partner: "Partner",
              title: "3CX PRO & AI Editions",
              text: {
                text: "Queue, wallboard and reporting features included in the 3CX PRO and AI editions.",
              },
              rows: [
                {
                  label: "Editions",
                  text: "PRO for call center features; the AI edition adds an AI receptionist, transcription and AI analytics",
                },
                {
                  label: "Channels",
                  text: "Voice, website live chat and messaging channels",
                },
                {
                  label: "Licensing",
                  text: "One annual license per system, sized by simultaneous calls, with no per-agent fee",
                },
                {
                  label: "Often a fit when",
                  text: "You want contact center features without paying per agent",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Partner",
              title: "Cisco Webex Contact Center",
              text: {
                text: "A cloud contact center from Cisco with omnichannel routing and AI options.",
              },
              rows: [
                { label: "Deployment", text: "Cloud service run by Cisco" },
                {
                  label: "Agent tools",
                  text: "Unified agent desktop, visual flow design and cross-channel customer history",
                },
                {
                  label: "AI",
                  text: "Webex AI Agent and Cisco AI Assistant, licensed as add-ons",
                },
                {
                  label: "Often a fit when",
                  text: "You run a large or multi-site operation that needs enterprise-scale routing",
                  blue: true,
                },
              ],
              button: { text: "Cisco solutions", href: ROUTES.ciscoPartner },
            },
            {
              logo: partnerLogo("yealink-logo.png", "Yealink logo"),
              partner: "Partner",
              title: "Yealink Contact Center Headsets",
              text: {
                text: "Corded and wireless headsets for agents on softphones and desk phones.",
              },
              rows: [
                {
                  label: "Range",
                  text: "UH USB headsets for softphones, YHS headsets for Yealink desk phones, plus DECT and Bluetooth models",
                },
                {
                  label: "Versions",
                  text: "Microsoft Teams and UC versions, mono or dual ear",
                },
                {
                  label: "Often a fit when",
                  text: "You want agent headsets matched to your platform and phones",
                  blue: true,
                },
              ],
              button: {
                text: "Yealink solutions",
                href: ROUTES.yealinkPartner,
              },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which platform fits?",
          text: "Share your number of agents and the channels you use, and GS IT will suggest a platform that suits your team.",
          buttons: [{ text: "Get a platform recommendation", shortText: "Platform recommendation", href: QUOTE, hideUrl: true }],
        },
      ],
    },
    {
      id: "call-center-industries",
      type: "overview",
      head: {
        tag: "Use cases",
        heading: "Call Center Solutions\nfor Your Industry",
        highlightLast: 3,
        subhead:
          "Customer service needs differ by industry, and these examples show how a call center platform can support each one.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "Wallet",
          title: "Banks & Financial Services",
          dim: "",
          text: [
            "Caller verification and recording help support your security policies.",
          ],
        },
        {
          variant: "light",
          icon: "Landmark",
          title: "Government Services",
          dim: "",
          text: [
            "Multilingual menus help public service lines manage high call volumes.",
          ],
        },
        {
          variant: "light",
          icon: "ShoppingCart",
          title: "Retail & E-Commerce",
          dim: "",
          text: [
            "Order updates and returns handled by phone, WhatsApp and website chat.",
          ],
        },
        {
          variant: "light",
          icon: "SquarePlus",
          title: "Healthcare & Clinics",
          dim: "",
          text: [
            "Automated booking, where licensed, eases the load on front-desk teams.",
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
            "Real estate: leads routed by project, language & location",
            "Hospitality & travel: multilingual reservations around the clock",
            "Telecom & utilities: billing queries through self-service, with handoff to agents",
            "Education: admissions & inquiries behind one number",
          ],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "A Dependable Partner\nfor Your Call Center",
        highlightLast: 4,
        subhead: `With ${portfolioData.years}+ years of UAE experience, GS IT provides call center technology that fits your team and continues to support it after launch.`,
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "Layers",
          title: "One Accountable Partner",
          dim: "",
          text: [
            "One point of contact covers your platform, headsets, network and ongoing support needs.",
          ],
        },
        {
          variant: "light",
          icon: "Plug",
          title: "Business System Integration",
          dim: "",
          text: [
            "Customer records from your CRM, ERP or helpdesk connect to the platform, reducing manual entry.",
          ],
        },
        {
          variant: "light",
          icon: "Search",
          title: "Brand-Neutral Advice",
          dim: "",
          text: [
            "We compare platforms against your needs and budget and explain the trade-offs clearly.",
          ],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "UAE-Based Support",
          dim: "",
          text: [
            "Remote support up to 24/7, depending on plan, with a 0–10 minute response for AMC clients.",
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "Call Center Partners",
      logoClass:
        "h-[28px] lg:h-[34px] 3xl:h-[40px] max-w-full object-contain mx-auto", // smaller than the default logo strip (42 / 50 / 58px)
      logos: [
        partnerLogo("yeastar-logo.png", "Yeastar logo"),
        partnerLogo("3cx-logo.png", "3CX logo"),
        partnerLogo("cisco-logo.svg", "Cisco logo"),
        partnerLogo("yealink-logo.png", "Yealink logo"),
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
          "Call centers rely on phone systems, office networks and ongoing support, and GS IT can coordinate them through one point of contact.",
      },
      after: [
        {
          kind: "links",
          columns: 3,
          items: [
            {
              title: "Cloud PBX",
              text: "Cloud phone systems for offices",
              href: ROUTES.cloudPbx,
            },
            {
              title: "IP Phone Solutions",
              text: "IP phones, on-premises or cloud PBX",
              href: IP_PHONE,
            },
            {
              title: "Switching & Routing",
              text: "PoE switches & voice QoS for agent floors",
              href: ROUTES.switching,
            },
            {
              title: "Structured Cabling",
              text: "Data and voice cabling for new floors",
              href: ROUTES.cabling,
            },
            {
              title: "Next-Generation Firewall",
              text: "Firewall protection & voice priority",
              href: ROUTES.ngfw,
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
      id: "call-center-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Call Center\nQuestions",
        highlightLast: 1,
        subhead: "",
      },
      left: 7,
      showAllOnMobile: true, // no "See All" button on phones
      items: [
        {
          question: "What are call center solutions?",
          answer:
            "Call center solutions are the software and services that manage inbound and outbound customer calls: queues, routing, voice menus, recording, reporting and agent tools. A contact center adds chat, messaging and email to the same platform. GS IT designs, installs and supports both for businesses in Dubai and across the UAE.",
        },
        {
          question: "How can call center solutions improve customer service?",
          answer:
            "They connect customers with the right agent sooner and show that agent the customer’s history on screen. Queue callback can cut time on hold, and live dashboards let supervisors move agents to busy queues. Reports on service levels and abandoned calls show where to improve next.",
        },
        {
          question: "What is an IVR system in a call center?",
          answer:
            "Interactive voice response (IVR) is the voice menu that answers a call, offers options such as “press 1 for sales” and routes the caller. It can also give routine information, collect an account number and offer a callback. AI voice agents, where licensed, can replace fixed menus with natural conversation.",
        },
        {
          question: "Can call center solutions automate customer interactions?",
          answer:
            "Yes, within limits you set. Voice menus and AI voice agents can handle routine requests such as order status, bookings and opening hours, and messaging bots can answer simple chats. Anything they cannot resolve passes to an agent with the conversation so far. Availability depends on the platform and license.",
        },
        {
          question: "Can call center solutions support remote agents?",
          answer:
            "Yes. Agents sign in from a browser or desktop app with a headset and take calls with your business number from home or another site. Supervisors see them on the same wallboard and can listen or coach as they would in the office. A stable internet connection is essential.",
        },
        {
          question: "Can call center solutions integrate with CRM systems?",
          answer:
            "Most platforms integrate with common CRM and helpdesk systems, depending on the edition. Typical features are a screen pop of the caller’s record, click-to-call and automatic logging of calls and notes. We check your CRM against the platform’s supported integrations during the review and planning stage.",
        },
        {
          question: "Can businesses monitor and record customer calls?",
          answer:
            "Yes. Supervisors can listen to live calls, whisper to an agent or join the call, depending on the platform. Calls can be recorded for training and dispute checks. You set which queues are recorded, how long recordings are kept and how callers are informed, in line with your own policies and applicable UAE regulations.",
        },
        {
          question:
            "Are call center solutions suitable for businesses of all sizes?",
          answer:
            "Yes. A small team can start with contact center features built into its phone system and a few agents, then add seats, channels or AI as it grows. Larger operations use dedicated platforms with skills-based routing, multiple sites and workforce tools. We size the platform to your volumes.",
        },
        {
          question: "What security features do call center platforms offer?",
          answer:
            "Common features include role-based access for agents and supervisors, encrypted connections where the platform and phones support them, and controlled access to recordings. Some platforms add voice biometrics and fraud alerts as licensed options. Security also depends on your network, so we review firewalls, access and updates as part of the design. Your own policies set how recordings and voice data are stored.",
          links: [{ text: "firewalls", href: ROUTES.ngfw }],
        },
        {
          question: "How much does a call center solution cost in Dubai?",
          answer:
            "Your team size, number of sites and call volume at busy times have the biggest effect on cost, including remote agents and callers waiting in the queue. Extra channels, AI features, longer recording storage and integration with your existing systems can add to the price. GS IT lists each of these in an itemized quote, along with any licenses, add-ons, headsets, setup, training and optional support. Line rental and call charges come separately from your telecom operator. When comparing quotes, check whether the platform charges per agent, per system or by simultaneous calls.",
        },
        {
          question:
            "Do we need a contact center platform, or is a cloud PBX enough?",
          answer:
            "A cloud PBX handles ring groups, simple queues and basic reporting well. If agents mainly handle customer contacts and you need wallboards, callback, omnichannel messaging or agent reporting, a contact center platform is the better fit. See Cloud PBX for office phone systems.",
          links: [{ text: "Cloud PBX", href: ROUTES.cloudPbx }],
        },
        {
          question: "Can a call center run in the cloud or on our premises?",
          answer:
            "Both are possible. A cloud platform is hosted and updated by the provider, which suits remote agents and changing team sizes. An on-premises system suits companies that must keep recordings and data in their own building. You can also keep your current phone system and add cloud channels in stages.",
        },
      ],
    },
  ],
  contact: {
    tag: "Call center consultation",
    heading: "Plan Your Call Center\nProject with GS IT",
    highlightLast: 4,
    text: "Tell us how many agents you have, the channels your customers use and the systems your team works in. A GS IT engineer will review it and send a recommended platform, design and itemized quote.",
    steps: [
      { title: "Send your details", text: "Use the form, call or email us." },
      {
        title: "We review & design",
        text: "We check your volumes, channels and systems.",
      },
      {
        title: "You receive options",
        text: "Recommended platform, licenses & itemized cost.",
      },
    ],
    image:
      "/assets/images/unified-communications/call-center-solutions-cta-v2.webp",
    imageAlt: "Contact center team members wearing headsets at their computers",
    contacts: CONTACTS,
    formId: "call-center-quote",
    formTitle: "Request a Call Center Consultation",
    formSub: "Fields marked * are required.",
    engineer: "unified communications engineer",
    submit: "Submit request",
  },
};

// Banner (BannerMain): copied from /call-center-solutions (CallCenterSolutions/data.json bannerData).
// Buttons point to this page's features grid and enquiry form; same-page targets, so hideUrl.
export const callCenterBanner: BannerData = {
  tag: "Contact Center Services · Dubai & UAE",
  heading:
    "Call Center Solutions in Dubai \n for Better Customer Service",
  highlightLast: 4,
  description:
    "Connect customers with the right agent and give your team the tools to deliver better service. GS IT designs, installs and supports call center solutions for businesses across the UAE.",
  // Figma photo (1222px) on the right of the 1856×765 banner, white behind the copy
  backgroundImage: "/assets/images/call-center-solutions/hero-banner.webp",
  backgroundImageAlt: "Contact center agent wearing a headset at a computer in an office",
  // Phones: the photo alone, no white part (JPEG, like the other mobile banners)
  mobbanner: "/assets/images/call-center-solutions/mob-banner-v2.jpg",
  buttons: [
    {
      text: "Explore call center features",
      shortText: "Explore features",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: "#call-center-features",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-white",
      dark: false,
      href: QUOTE,
      hideUrl: true,
    },
  ],
  points: [
    { value: `${portfolioData.years}+`, desc: "Years of experience" },
    { value: "Right agent", desc: "Skills-based call routing" },
    { value: "AI-ready", desc: "Agent support & insights" },
    { value: "Omnichannel", desc: "Calls, chat & messaging" },
  ],
};
