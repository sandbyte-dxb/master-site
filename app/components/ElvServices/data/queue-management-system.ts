// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/queue-management-system.html).
import type { ElvPage } from "../types";
import { portfolioData } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, callbackFields } from "./shared";
import { seo, jsonLd, service, HERO_ALT, IMG } from "./seo/seo-queue-management-system";

const KICKER = "Access & Building Systems";

export const queueManagementSystem: ElvPage = {
  slug: "queue-management-system",
  seo,
  hero: {
    tag: "Digital Queue Management · Dubai & UAE",
    heading: "Queue Management Systems in Dubai\nfor Busy Service Counters",
    highlightLast: 4,
    description: "GS IT deploys queue management systems that issue tickets, call customers and measure waiting times for businesses across the UAE.",
    buttons: [
      { text: "View solutions", href: "#solutions", outline: false, hideUrl: true },
      { text: "Book a site survey", href: "#quote", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years in UAE IT Deployment" },
      { value: "One Partner", desc: "Network & Queue System Setup" },
      { value: "End-to-End", desc: "Survey, Design & Installation" },
    ],
    image: { src: `${IMG}/qms-hero.webp`, alt: HERO_ALT, width: 1673, height: 940 },
  },
  sections: [
    {
      id: "overview",
      type: "overview",
      head: { tag: "Overview", heading: "Clear Direction for Customers,\nBetter Insight for Managers", highlightLast: 4, subhead: "" },
      paragraphs: [
        "A queue management system combines software with ticket kiosks, counter displays and calling screens to give each customer a number and route them to the right counter. It also records wait and service times for every ticket, which helps managers identify where delays occur.",
        "GS IT delivers a complete queue management system that suits your waiting area, services and counters, including the kiosks, displays and speakers. It can connect to supported appointment and feedback tools, helping counter staff manage busy periods and giving supervisors clear reporting to plan staffing.",
      ],
      image: { src: `${IMG}/qms-overview.webp`, alt: "Customers waiting at service counters with ticket numbers on calling screens", width: 1400, height: 788 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "The Business Impact\nof Poor Queue Management",
        highlightLast: 4,
        subhead: "Long waits often start when customers, counters and staffing levels are not matched to demand.",
      },
      items: [
        { title: "Queues at the Wrong Counter", text: "Without guidance on arrival, customers may queue twice for a single service." },
        { title: "No Record of Waiting Times", text: "Managers learn about long delays only through complaints and poor ratings." },
        { title: "Appointments Delayed by Walk-Ins", text: "Customers who booked ahead lose the benefit of reserving a specific time." },
        { title: "Uneven Workload Across Counters", text: "Some staff remain idle while others handle long queues for popular services." },
        { title: "Customers Leaving Before Service", text: "Uncertainty about queue position and wait time can lead to abandoned visits." },
        { title: "Staffing Based on Assumptions", text: "Peak hours are often understaffed when visitor numbers are not tracked." },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "The difference",
        heading: "A Standing Line\nvs a Queue Management System",
        highlightLast: 5,
        subhead: "A ticket changes where customers wait, who serves them and what you can measure afterward.",
      },
      columns: ["", "Standing line", "Queue management system"],
      rows: [
        { label: "Order", values: ["Order managed manually or by arrival time.", "Ticket number, with priority rules you set"] },
        { label: "Routing", values: ["Customer picks a counter", "System sends each ticket to the right service and staff"] },
        { label: "Waiting area", values: ["Customers stand in line", "Customers sit, or wait outside with a phone ticket"] },
        { label: "Wait data", values: ["None", "Timestamps recorded for every ticket"] },
        { label: "Appointments", values: ["Handled at the counter", "Booked customers checked in and slotted into the queue"] },
        { label: "Feedback", values: ["Comment cards", "Rating linked to the ticket, counter and staff member"] },
      ],
    },
    {
      id: "solutions",
      type: "solutions",
      head: {
        tag: "Our solutions",
        heading: "Queue Management Solutions\nfor UAE Service Centers",
        highlightLast: 4,
        subhead: "We size kiosks, screens and software to your services, counters and daily footfall.",
      },
      groups: [
        {
          items: [
            { icon: "<path d=\"M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4v0a2 2 0 0 0 0-4V6H3z\"/><path d=\"M14 6v12\"/>", title: "Ticket Dispensing Kiosks", text: "Touchscreen kiosks print or send a ticket once the customer picks a service in Arabic or English." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>", title: "Emirates ID Ticket Issuance", text: "Supported kiosks read the Emirates ID when verification is required, and personal details stay off public displays." },
            { icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", title: "Virtual Queuing by QR & SMS", text: "Visitors scan a code to take a ticket on their phone and receive an SMS when they are close to being served." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4M8 14h3\"/>", title: "Appointment Check-In", text: "Booked customers check in on arrival with their reference and are placed in the queue near their reserved time." },
            { icon: "<rect x=\"2\" y=\"4\" width=\"20\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4M6 8h5M6 11h3M15 8h3v3h-3z\"/>", title: "Calling Displays & Counter Screens", text: "Main screens and counter displays show the ticket and counter number, with Arabic and English voice calls." },
            { icon: "<circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8\"/>", title: "Service-Based Routing", text: "Tickets go to staff trained for that service, so complex cases don’t hold up quick ones." },
            { icon: "<path d=\"M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z\"/>", title: "Customer Feedback Units", text: "Rating pads at the counter collect a score straight after service and save it with the ticket details." },
            { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4M7 9h4M7 12h7\"/>", title: "Central Monitoring Dashboard", text: "Managers see live waiting counts and service times for every branch on one control room screen." },
            { icon: "<path d=\"M4 20h16\"/><path d=\"M6 16l9-9 3 3-9 9H6z\"/>", title: "Waiting-Area Signage", text: "Screens show queue status next to announcements, service requirements and document checklists." },
          ],
        },
      ],
    },
    {
      id: "features",
      type: "features",
      head: {
        tag: "Core capabilities",
        heading: "How the System\nControls the Flow",
        highlightLast: 3,
        subhead: "These capabilities help managers guide customers, keep counters running and act on accurate queue data.",
      },
      items: [
        { icon: "<circle cx=\"12\" cy=\"4.5\" r=\"1.8\"/><path d=\"M8 9h8M12 9v5l-3 6M12 14l3 6\"/>", title: "Priority Ticketing by Customer Group", text: "Tickets for People of Determination, senior citizens or premium services move ahead under rules you set." },
        { icon: "<path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", title: "Service-Level Alerts", text: "Supervisors get an alert when any ticket waits longer than the target time for its service." },
        { icon: "<path d=\"M4 20V10M10 20V4M16 20v-8M3 20h18\"/>", title: "Wait & Service Time Reports", text: "Every ticket logs issue, call and close times, giving real averages by hour, service and staff member." },
        { icon: "<path d=\"M4 8h14l-3-3M20 16H6l3 3\"/>", title: "Ticket Transfer Between Counters", text: "Staff pass a ticket to another counter or department without the customer taking a new number." },
        { icon: "<path d=\"M3 21h18M5 21V8l5-3v16M14 21V10l5 2v9\"/>", title: "Central Rules, Local Queues", text: "Services and rules are managed centrally, while each branch runs its own queue and counters." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"14\" width=\"16\" height=\"7\" rx=\"1.5\"/><path d=\"M8 6.5h.01M8 17.5h.01\"/>", title: "Local Buffering During Outages", text: "On supported platforms, kiosks continue to print tickets while the central server is unreachable." },
        { icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M13 11v6M10 14l3 3 3-3\"/>", title: "Data Export & API", text: "Queue data exports to Excel or feeds your BI tools through an API, depending on the license." },
      ],
      cta: { icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>", title: "See where your queue loses time", link: { text: "Book a waiting-area survey", href: "#quote", hideUrl: true } },
    },
    {
      id: "industries",
      type: "industries",
      head: {
        tag: "Industries we serve",
        heading: "Where Queue\nManagement Fits",
        highlightLast: 2,
        subhead: "Any site where customers wait for a counter, a consultant or a clinician can use a ticketed queue.",
      },
      items: [
        {
          image: { src: `${IMG}/qms-ind-government-service-centers.webp`, alt: "Customers lining up at a service center desk with a waiting area behind", width: 1000, height: 667 },
          icon: "<path d=\"M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z\"/>",
          title: "Government Service Centers",
          text: "Emirates ID tickets, priority rules and feedback units suit high-footfall customer happiness centers.",
        },
        {
          image: { src: `${IMG}/qms-ind-banks-exchange-houses.webp`, alt: "Customers in business wear queuing behind a stanchion in a bright lobby", width: 1000, height: 667 },
          icon: "<path d=\"M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z\"/>",
          title: "Banks & Exchange Houses",
          text: "Teller, customer service and remittance counters each get their own queue and service targets.",
        },
        {
          image: { src: `${IMG}/qms-ind-hospitals-clinics.webp`, alt: "Patients and a wheelchair user waiting at a hospital registration desk", width: 1000, height: 563 },
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"17\" rx=\"1\"/><path d=\"M12 8v6M9 11h6M10 21v-3h4v3\"/>",
          title: "Hospitals & Clinics",
          text: "Registration, pharmacy and consultation rooms call patients by ticket instead of reading names aloud.",
        },
        {
          image: { src: `${IMG}/qms-ind-telecom-utility-service-centers.webp`, alt: "Business people standing and walking through an office lobby", width: 1000, height: 704 },
          icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
          title: "Telecom & Utility Service Centers",
          text: "Bill payment, new connections and complaints are routed to different counters from one kiosk.",
        },
        {
          image: { src: `${IMG}/qms-ind-driving-schools-training-centers.webp`, alt: "People waiting in line behind queue barriers outside a building", width: 1000, height: 562 },
          icon: "<path d=\"M5 16l1.5-5h11L19 16\"/><rect x=\"3\" y=\"16\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M7 20v1M17 20v1\"/>",
          title: "Driving Schools & Training Centers",
          text: "Registration, payments and test bookings run through one ticket flow during peak intake periods.",
        },
        {
          image: { src: `${IMG}/qms-ind-retail-after-sales-centers.webp`, alt: "Shoppers with baskets waiting in line at a supermarket", width: 1000, height: 563 },
          icon: "<path d=\"M5 8h14l-1 13H6z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/>",
          title: "Retail & After-Sales Centers",
          text: "Collections, returns and service desks call customers in order without a crowd at the desk.",
        },
      ],
    },
    {
      id: "ac-steps",
      type: "steps",
      head: {
        tag: "How we deploy",
        heading: "From Waiting-Area Survey\nto First Ticket",
        highlightLast: 3,
        subhead: "GS IT studies how customers move and maps every service before any kiosk or screen is ordered.",
      },
      items: [
        { title: "Assess", text: "We observe your peak hours, list services and counters, and measure the waiting area before selecting hardware." },
        { title: "Design", text: "We map each service to counters and staff, then place kiosks, screens and speakers on your floor plan." },
        { title: "Install", text: "Our technicians handle the full installation, including cabling, kiosks, displays and server or cloud setup." },
        { title: "Configure & Test", text: "We load services, priority rules and announcements, then run a full mock queue with the people who will use it." },
        { title: "Handover", text: "Supervisors get training on dashboards, reports and rule changes, along with admin access." },
        { title: "Support", text: "AMC plans cover printer mechanisms, screen faults, software updates and rule changes after go-live." },
      ],
    },
    {
      id: "ac-partners",
      type: "partners",
      layout: "slider",
      head: {
        tag: "Our partners",
        heading: "Trusted Technology\nAlliances",
        highlightLast: 1,
        subhead: "We specify hardware from established vendors and match the brand to your service hall, counters and budget.",
      },
      logos: [
        { src: `${IMG}/logo-bosch.webp`, alt: "Bosch logo", width: 160, height: 40 },
        { src: `${IMG}/logo-honeywell.webp`, alt: "Honeywell logo", width: 214, height: 40 },
        { src: `${IMG}/logo-watchnet.webp`, alt: "WatchNET Access logo", width: 179, height: 40 },
        { src: `${IMG}/logo-bft.webp`, alt: "BFT logo", width: 55, height: 40 },
        { src: `${IMG}/logo-fermax.webp`, alt: "Fermax logo", width: 213, height: 40 },
      ],
    },
    {
      id: "why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "How GS IT Runs\na Queue Management Project",
        highlightLast: 4,
        subhead: "Each point below is part of how we deliver, and you can check it during the project.",
      },
      items: [
        { icon: "<path d=\"M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>", title: "Floor Plan Before Hardware", text: "You sign off every device position before we order any kiosk, display or speaker." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Rules Built From Your Peak Hours", text: "We propose routing and priority rules from your real queue, and you approve them." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Network Ready Before Testing", text: "Our network specialists configure the switches and VLANs that connect your queue devices." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>", title: "Mock Queue Before Go-Live", text: "Counter staff rehearse a full run of tickets before customers ever see the system." },
        { icon: "<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/>", title: "Installs Outside Opening Hours", text: "Cabling and mounting in live service halls can run after closing time or at weekends." },
      ],
      highlight: {
        value: `${portfolioData.years}+`,
        title: "Experience Across UAE Sites",
        text: "Our team has extensive experience deploying networks, displays and security systems for UAE businesses.",
      },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related services",
        heading: "More in\nAccess & Building Systems",
        highlightLast: 3,
        subhead: "GS IT also provides ELV and physical security systems for controlling entry, recording attendance and registering visitors.",
      },
      items: [
        { kicker: KICKER, title: "Access Control", text: "Card, biometric and vehicle access for every entry point.", href: ROUTES.accessControl },
        { kicker: KICKER, title: "Biometric Time & Attendance", text: "Fingerprint and face clock-in linked to payroll.", href: ROUTES.biometric },
        { kicker: KICKER, title: "Intercom Systems", text: "Audio and video door entry for buildings and villas.", href: ROUTES.intercom },
        { kicker: KICKER, title: "Visitor Management", text: "Check-in kiosks, Emirates ID reading and visitor badges.", href: ROUTES.visitor },
      ],
    },
    {
      id: "quote",
      type: "callback",
      tag: "Get Started",
      image: `${IMG}/qms-cta.webp`,
      imageRatio: 0.563,
      tabletOverlay: true, // copy and form stay readable where they stack over the photo
      heading: "Discuss Your Queue\nManagement Requirements",
      highlightLast: 2,
      text: "Tell us about your services and busiest hours, and we’ll map the queue before you buy anything.",
      ticks: ["Waiting-area survey before any quote", "Routing planned around your services", "Full trial run before launch", "AMC support after handover"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Share a few details about your service hall, and an engineer will plan your waiting-area survey.",
        submitText: "Submit request",
        fields: callbackFields([
          "Ticket kiosks",
          "Virtual queuing (QR & SMS)",
          "Calling displays & counter screens",
          "Appointment check-in",
          "Customer feedback units",
          "Multi-branch dashboard",
          "Queue management AMC",
          "Other",
        ]),
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Queue Management Questions\nWe Hear Most",
        highlightLast: 3,
        subhead: "Answers on cost, phone tickets, outages and what happens after go-live.",
      },
      items: [
        {
          question: "How much does a queue management system cost in Dubai?",
          answer: "Most of the cost of a queue management system comes from the number of kiosks, counters and display screens, plus the software license. Integrations with appointment booking, Emirates ID readers or a feedback platform add to it. Cabling in a live service hall can also cost more when the work must run after hours. GS IT quotes after a waiting-area survey, once services and counters are mapped.",
        },
        {
          question: "How long does a queue management installation take?",
          answer: "The timeline for a queue management installation depends on kiosk lead times and the number of services to configure, and we confirm it at design approval. Multi-branch rollouts usually start with one pilot branch, then move branch by branch.",
        },
        {
          question: "Can customers join the queue from their phone?",
          answer: "Yes, most queue management systems let customers take a ticket by scanning a QR code or opening a web link, then send an SMS as their turn approaches. SMS alerts need a registered sender ID through a UAE SMS provider. Phone tickets work best when the system shows an estimated wait, so customers return on time.",
        },
        {
          question: "Can a queue management system connect to the government Happiness Meter?",
          answer: "Yes, where the selected queue management platform supports integration with the relevant government customer feedback system, such as Dubai’s Happiness Meter.",
        },
        {
          question: "Does a queue management system replace our appointment booking system?",
          answer: "No, a queue management system usually works alongside your appointment booking system rather than replacing it. Customers with a booking confirm their arrival at the kiosk and join the queue close to their slot. If you have no booking tool, many queue platforms include a basic appointment module.",
        },
        {
          question: "Can we reuse our existing TVs and screens?",
          answer: "Most existing TVs can serve as calling displays if they have an HDMI input and the queue platform supports a media player or browser display. Counter displays and ticket printers usually need to be the vendor’s own models. We check each screen’s size against viewing distance during the survey.",
          links: [{ text: "calling displays", href: "/digital-signage-solutions" }],
        },
        {
          question: "What happens if the server or internet goes down?",
          answer: "Most on-premise queue systems keep running during an internet outage, because kiosks, displays and counters talk to a local server. Cloud-based systems need local buffering or an on-site controller to keep issuing tickets when the link drops. We plan for this during design and put the server and network switches on a UPS. If the local queue server itself fails, continued operation depends on whether the system has a supported failover controller, redundant server or offline operating mode.",
          links: [{ text: "network switches", href: "/switching-and-routing-solutions" }],
        },
        {
          question: "Cloud or on-premise queue management: which suits my business?",
          answer: "On-premise queue management suits single large sites and entities that must keep data on their own servers. Cloud suits multi-branch networks that want one dashboard without a server at every site, but each branch then needs a stable internet link. If tickets carry Emirates ID details, we check the provider’s hosting region against your data rules.",
        },
        {
          question: "Are there accessibility or compliance requirements for queue systems in the UAE?",
          answer: "Yes, the requirements vary with the type of site and the data collected. Government service centers in the UAE commonly offer priority service for People of Determination, supported by priority tickets, accessible kiosks and bilingual voice calls. Customer happiness centers in Dubai must also follow SIRA’s Preventive Systems Manual, and queue systems that read Emirates IDs must comply with the applicable data protection law, such as UAE Federal Decree-Law No. 45 of 2021.",
        },
        {
          question: "Do you support the queue management system after installation?",
          answer: "Yes, GS IT supports queue management systems after handover under an Annual Maintenance Contract (AMC). The AMC covers ticket printer servicing, display and kiosk faults, software updates and changes to services or rules. Thermal paper rolls are consumables and sit outside the AMC unless agreed. Response times are set in the contract.",
          links: [{ text: "Annual Maintenance Contract (AMC)", href: ROUTES.itAmc }],
        },
      ],
    },
  ],
  jsonLd,
  service,
};
