// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/access-control-systems.html).
import type { ElvPage } from "../types";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, callbackFields } from "./shared";
import { seo, jsonLd, service, HERO_ALT, IMG } from "./seo/seo-access-control-systems";

const KICKER = "Access & Building Systems";

export const accessControlSystems: ElvPage = {
  slug: "access-control-systems",
  seo,
  hero: {
    tag: "Access Control Systems · Dubai & UAE",
    heading: "Secure, Managed Entry:\nAccess Control Solutions in Dubai",
    highlightLast: 5,
    description:
      "Safeguard your people, assets and restricted areas with access control systems from GS IT, installed and supported for businesses across the UAE.",
    buttons: [
      { text: "View solutions", href: "#solutions", outline: false, hideUrl: true },
      { text: "Book a site survey", href: "#quote", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Securing businesses across the UAE" },
      { value: "One partner", desc: "Network, CCTV and access control" },
      { value: "End-to-end", desc: "Survey, design and installation" },
    ],
    image: { src: `${IMG}/access-control-systems-dubai-hero.webp`, alt: HERO_ALT, width: 1856, height: 765 },
    mobileImage: `${IMG}/access-control-systems-dubai-mob-banner.jpeg`,
    overlay: true,
  },
  sections: [
    {
      id: "overview",
      type: "overview",
      head: { tag: "Access control service overview", heading: "Access Control Systems\nDesigned & Installed by GS IT", highlightLast: 5, subhead: "" },
      paragraphs: [
        "An access control system is a security system that permits or denies entry at doors, gates and lifts based on a credential, and can keep a timestamped record of entry attempts. The credential can be a card, a PIN, a phone, a fingerprint or a face.",
        "GS IT surveys each entry point, designs the reader and lock layout, installs the hardware, and connects it to your network and cameras. We then check the full system, hand over as-built records, and train your admin team to add users, change rights and pull reports.",
      ],
      points: [
        { icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20v-1a6 6 0 0 1 9.5-4.9\"/><path d=\"m15 17 2 2 4-4\"/>", title: "Access Follows the Person", text: "Grant or remove entry rights for one specific user without changing anyone else’s access." },
        { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4M7 9h4M7 12h7\"/>", title: "A Shared Record Across Doors", text: "Each connected door logs activity to one central dashboard, where you can see who entered and when." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Runs Alongside Your Network", text: "Controllers connect over your existing IT network and link door events to your security cameras." },
      ],
      image: { src: `${IMG}/rfid-card-reader-office-entrance.webp`, alt: "Employee holding an RFID card to an access control reader at an office entrance", width: 1400, height: 935 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "What Goes Wrong Without\nProper Access Control",
        highlightLast: 3,
        subhead: "Most entry problems stay invisible until something goes missing or an auditor asks for a log.",
      },
      items: [
        { title: "Unrevoked Staff Access", text: "Former employees with unreturned keys or active cards can re-enter your premises without being noticed." },
        { title: "No Record of Who Entered", text: "Mechanical keys leave no entry record, making it difficult to trace who was present during an incident." },
        { title: "Uncontrolled PIN Sharing", text: "PIN codes shared among staff, cleaners and contractors can reach unauthorized people without your knowledge." },
        { title: "Security Risk of Lost Keys", text: "A missing key can leave the premises open to intrusion until the locks are changed and new keys issued." },
        { title: "Lack of Audit Evidence", text: "Incomplete entry records can lead to failed inspections, delayed approvals and disputed insurance claims." },
        { title: "Server Rooms on a Shared Key", text: "Anyone holding the key could tamper with network equipment, reach company data or cause an outage." },
      ],
    },
    {
      id: "coverage",
      type: "coverage",
      head: {
        tag: "Coverage",
        heading: "From the Gate\nto the Critical Zones",
        highlightLast: 4,
        subhead: "An entry to the building can pass through several checkpoints, from the gate outside to the most restricted door inside.",
      },
      items: [
        {
          image: { src: `${IMG}/vehicle-access-control-system.jpeg`, alt: "Driver presenting an access credential to a vehicle entry reader", width: 263, height: 192 },
          title: "Validates Plates & Tags at the Entry Gate",
          text: "ANPR cameras or RFID tags identify approved vehicles before the gate opens.",
        },
        {
          image: { src: "/assets/images/visitor-management-system/vms-ind-multi-tenant-towers.webp", alt: "Visitor scanning a QR pass at a lobby kiosk beside turnstiles", width: 1000, height: 563 },
          title: "Turnstiles & Flap Barriers Manage Foot Traffic",
          text: "Staff enter with their credentials, while visitors use temporary passes.",
        },
        {
          image: { src: `${IMG}/elevator-access-control-system.jpeg`, alt: "Hand holding an access card next to an elevator control panel", width: 263, height: 192 },
          title: "Elevator Access Limited by Credential",
          text: "Credentials determine which floors each person can select inside the lift.",
        },
        {
          image: { src: `${IMG}/office-access-control-system.jpeg`, alt: "Biometric keypad reader beside a glass office door", width: 263, height: 192 },
          title: "Role-Based Entry for Interior Doors",
          text: "Readers verify access rights at offices, departments and meeting rooms.",
        },
        {
          image: { src: `${IMG}/data-center-access-control-system.jpeg`, alt: "Access card held near a keypad and access control reader", width: 263, height: 192 },
          title: "Strict Controls for Sensitive Rooms",
          text: "Two-factor checks, such as card plus fingerprint, limit entry to approved staff.",
        },
      ],
    },
    {
      id: "solutions",
      type: "solutions",
      head: {
        tag: "Our solutions",
        heading: "Automated Access,\nMobility & Perimeter Control",
        highlightLast: 4,
        subhead: "We design, install and support access control solutions across the UAE, customized to your specific requirements.",
      },
      itemHeading: "h4",
      groups: [
        {
          title: "Building Access Control Solutions",
          count: "6 solutions",
          items: [
            { icon: "<rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\"/><rect x=\"8.5\" y=\"6\" width=\"7\" height=\"4\" rx=\"1\"/><path d=\"M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01\"/>", title: "Door Access Control Systems", text: "Card readers and keypads with electric locks restrict access at main entries, staff suites and shared doors." },
            { icon: "<path d=\"M12 11v4M8.5 7.5A5 5 0 0 1 17 11v2M7 11a5 5 0 0 0 .5 2.2M12 7a4 4 0 0 0-4 4v1c0 2 .6 3.9 1.6 5.5M16 14c0 2.4-.6 4.3-1.4 6\"/><path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/>", title: "Biometric Access Control", text: "Face and fingerprint readers verify each enrolled user before unlocking doors to offices and restricted areas." },
            { icon: "<path d=\"M4 21V8M20 21V8M4 8h5M20 8h-5\"/><path d=\"M9 8l3 3M15 8l-3 3\"/><path d=\"M2 21h20M12 14v7\"/>", title: "Flap Barriers & Turnstiles", text: "Flap barriers and turnstiles pair with badge scanners to control pedestrian entry at lobbies and staff entrances." },
            { icon: "<rect x=\"4\" y=\"2.5\" width=\"16\" height=\"19\" rx=\"2\"/><path d=\"M12 2.5v19M8 9l-1.5 2h3zM16 13l1.5-2h-3z\"/>", title: "Elevator & Floor-Level Control", text: "Lift controls limit floor selection to authorized levels based on badge rights, where the lift system supports it." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>", title: "Visitor Management Systems", text: "Digital kiosks log guests, issue temporary passes, and alert host staff on arrival." },
            { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>", title: "Centralized Access Management", text: "One management platform holds door policies, schedules and user rights for every facility location you run." },
          ],
        },
        {
          title: "Vehicle Access & Parking Management",
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>",
          count: "3 solutions",
          image: { src: `${IMG}/vehicle-access-barrier-gate-car-park.webp`, alt: "Vehicle access control terminal and barrier gate at a car park entrance", width: 1200, height: 689 },
          items: [
            { icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>", title: "Parking Guidance & Occupancy Monitoring", text: "Bay sensors and LED indicators guide drivers to available spaces." },
            { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3M21 14v.01M14 21h.01M17 21h4v-4\"/>", title: "Visitor & Ticketed Parking Systems", text: "Pay kiosks and QR tickets handle guest validation and exit payment." },
            { icon: "<path d=\"M3 21V9h3v12M6 11h15v3H6\"/><path d=\"M9 11l3 3M13 11l3 3M17 11l3 3\"/>", title: "Gate Access Control & Perimeter Security", text: "RFID and ANPR barriers control entry, backed by crash-rated bollards." },
          ],
        },
      ],
    },
    {
      id: "amc",
      type: "amc",
      image: { src: `${IMG}/mobile-access-video-intercom-entrance.webp`, alt: "Employee using mobile access at a video intercom panel by a building entrance", width: 1200, height: 976 },
      heading: "Need Reliable AMC Support\nfor Your Access Control Systems?",
      highlightLast: 5,
      text: "Locks, readers and controllers need scheduled checks, firmware updates and battery tests to stay reliable. Our AMC plans cover preventive visits and fault response across the UAE.",
      button: { text: "Discuss an AMC Plan", href: "#quote", hideUrl: true },
    },
    {
      id: "features",
      type: "features",
      head: {
        tag: "Key features",
        heading: "How Access Control Systems\nSimplify Entry Management",
        highlightLast: 3,
        subhead: "The gate, the lobby, the lifts, and the doors can report into the same centralized system, which keeps control and evidence in one place.",
      },
      items: [
        { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9h4M7 13h10M7 16h6\"/><circle cx=\"16\" cy=\"9\" r=\"1.5\"/>", title: "Role-Based Permissions", text: "Access rights follow job roles and can sync with HR or Active Directory." },
        { icon: "<path d=\"M3 12h4l3-8 4 16 3-8h4\"/>", title: "Real-Time Activity Tracking", text: "Entries, denied attempts and open doors appear live on the dashboard." },
        { icon: "<path d=\"M3 7h11l3 2v4l-3 2H3z\"/><path d=\"M17 11h4M6 15v4\"/>", title: "Connected CCTV & Intercom", text: "Operators can match door events with camera footage and intercom calls." },
        { icon: "<path d=\"M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", title: "Automated Threat Alerts", text: "Security teams are notified when a door is forced or left open for too long." },
        { icon: "<path d=\"M3 21h18M5 21V8l5-3v16M14 21V10l5 2v9\"/>", title: "Centralized Multi-Site Management", text: "One login gives administrators control of doors across all locations." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m5.6 5.6 12.8 12.8\"/>", title: "Behavior-Based Alerts", text: "On supported platforms, unusual entry patterns are flagged for review." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Scheduled Access Windows", text: "Credentials stop working outside the hours assigned to each user or team." },
        { icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M13 11v6M10 14l3 3 3-3\"/>", title: "Exportable Audit Trails", text: "Filter entry records by date, door or person for internal and external audits." },
      ],
    },
    {
      id: "industries",
      type: "sites",
      head: {
        tag: "Where it applies",
        heading: "Matching the System\nto Your Site",
        highlightLast: 3,
        subhead: "Access control solutions suit some premises more than others. Here’s where a dedicated system can be helpful for access management.",
      },
      items: [
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1\"/><path d=\"M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3\"/>", title: "Corporate Offices", text: "Control access to every floor, door, and shared workspace with one card per employee." },
        { icon: "<path d=\"M3 21h18M5 21V5h6v16M13 21V9h6v12M7.5 9h1M7.5 13h1M15.5 13h1M15.5 17h1\"/>", title: "Multi-Tenant Buildings", text: "Each tenant’s staff reach only their own floors, lift stops and shared amenities." },
        { icon: "<circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 20a4 4 0 0 1 8 0M13 20a4 4 0 0 1 8 0\"/>", title: "High-Footfall Premises", text: "Guide guest flow through high-traffic venues with turnstiles and visitor passes that ease pressure on front-desk staff." },
        { icon: "<path d=\"M3 21V9l9-5 9 5v12\"/><path d=\"M7 21v-8h10v8M7 17h10\"/>", title: "Industrial & Storage Sites", text: "Track user movement across warehouses, loading bays and active work zones, including contractor shifts." },
        { icon: "<path d=\"M3 17h18v2H3z\"/><path d=\"M5 17a7 7 0 0 1 14 0\"/><path d=\"M10 10V6h4v4\"/>", title: "Construction & Property Sites", text: "Separate contractors from tenants during construction work with time-limited credentials that expire at handover." },
        { icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", title: "Regulated Facilities", text: "Keep detailed entry logs ready for official authority audits, with retention periods set to your sector’s rules." },
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M8 5v14M3 10h5M3 14h5\"/>", title: "Event & Exhibition Venues", text: "Process large crowd volumes through main check-in gates using QR or RFID badges printed at registration." },
        { icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>", title: "Restricted Zones", text: "Server rooms and executive floors open only for a short list of named employees." },
      ],
    },
    {
      id: "ac-steps",
      type: "steps",
      head: {
        tag: "Deployment procedure",
        heading: "A Clear, Structured Path\nto Access Security",
        highlightLast: 3,
        subhead: "We keep you informed throughout the project to avoid surprises and minimize disruption to daily operations.",
      },
      items: [
        { title: "Assess", text: "On-site evaluations audit every door, gate and lift requiring coverage, including existing cabling and locks." },
        { title: "Design", text: "Engineers specify hardware and software for your scope and check the design against compliance requirements." },
        { title: "Procure", text: "Genuine hardware is sourced through trusted vendor channels and checked before delivery to site." },
        { title: "Install", text: "Our technicians fit readers, locks and controllers, with noisy work scheduled for evenings or weekends where needed." },
        { title: "Integrate & Test", text: "We connect the system to your cameras and network, then test every door before handover." },
        { title: "Manage", text: "AMC plans cover firmware updates, preventive checks and ongoing tuning after handover." },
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
        subhead: "We specify hardware from established vendors and match the brand to your doors, site and budget.",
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
      head: { tag: "The GS IT model", heading: "One Partner.\nConnected Security Coverage.", highlightLast: 3, subhead: "" },
      lead: {
        badge: "The GS IT approach",
        prefix: "Trusted by",
        value: `${portfolioFormatted.clients}+`,
        label: "UAE Businesses",
        text: `GS IT designs, deploys, and maintains your access control, CCTV and network as one coordinated system, backed by ${portfolioData.years}+ years of IT deployment in the UAE.`,
      },
      items: [
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Network & Security Specialists, One Contact", text: "Security and network specialists coordinate door cabling, switches and VLANs through one point of contact." },
        { icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>", title: "Vendor-Neutral Hardware Choice", text: "We recommend the reader and controller brand that fits your site, not the one with the best margin." },
        { icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", title: "Compliance Checked Before Ordering", text: "We check the applicable SIRA requirements before ordering hardware to reduce the risk of noncompliant equipment and rework." },
        { icon: "<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>", title: "Admin Training Before Go-Live", text: "Your team learns to add users, update access rights and run reports before the system goes live." },
        { icon: "<path d=\"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z\"/>", title: "Work Outside Business Hours", text: "Drilling, cabling and lock changes in occupied offices can be planned around your working day to limit interruptions." },
        { icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>", title: "As-Built Records at Handover", text: "You receive door schedules, wiring drawings, configuration backups and test results for every reader and lock." },
      ],
    },
    {
      id: "compliance",
      type: "compliance",
      head: { tag: "Compliance", heading: "Keeps You Prepared\nfor Regulatory Audits", highlightLast: 3, subhead: "" },
      lead: "Access control regulations vary across industries and emirates, making compliant logging essential during authority evaluations. In Dubai, the Security Industry Regulatory Agency (SIRA) sets specifications for access control systems and locks in its Preventive Systems Manual.",
      text: "GS IT designs access control solutions in Dubai against these SIRA requirements and hands over audit-ready documentation for regulatory approvals. Where you store fingerprint or face data, its handling must comply with UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection, or the separate data protection rules of DIFC and ADGM for sites in those zones.",
      button: { text: "Plan a SIRA-Compliant Setup", href: "#quote", hideUrl: true },
      card: {
        logo: { src: `${IMG}/logo-sira.webp`, alt: "SIRA, Security Industry Regulatory Agency logo", width: 80, height: 80 },
        title: "SIRA-Aligned Delivery",
        sub: "Dubai security system standards",
        checks: [
          "SIRA Preventive Systems Manual checked at design",
          "Fire-alarm release where required for access-controlled escape routes",
          "Equipment certificates, configuration records & test results",
        ],
      },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related services",
        heading: "More in\nAccess & Building Systems",
        highlightLast: 3,
        subhead: "Other systems in the same part of our ELV & Surveillance range.",
      },
      items: [
        { kicker: KICKER, title: "Biometric Time & Attendance", text: "Fingerprint and face clock-in linked to payroll.", href: ROUTES.biometric },
        { kicker: KICKER, title: "Intercom Systems", text: "Audio and video door entry for buildings and villas.", href: ROUTES.intercom },
        { kicker: KICKER, title: "Visitor Management", text: "Check-in kiosks, Emirates ID reading and visitor badges.", href: ROUTES.visitor },
        { kicker: KICKER, title: "Queue Management", text: "Ticket kiosks, calling displays and wait-time reports.", href: ROUTES.queue },
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "What Clients Ask\nWhen Exploring Options",
        highlightLast: 3,
        subhead: "Straight answers on cost, compliance, timelines and what happens after handover.",
      },
      items: [
        {
          question: "Do you integrate access control with our existing security stack?",
          answer:
            "Yes, access control can connect to your existing CCTV and intercoms, usually on the same management platform. That’s often where the real value shows up: an unusual door event can trigger a camera to record automatically. Cameras that support ONVIF, or that have a driver for the chosen platform, connect most directly. Older equipment gets assessed case by case. Where it can’t integrate directly, we plan a phased replacement, so the whole system doesn’t need to change at once.",
          links: [{ text: "CCTV", href: "/cctv-solutions" }],
        },
        {
          question: "What are the compliance requirements for access control systems in the UAE?",
          answer:
            "Compliance requirements for access control systems in the UAE vary by emirate and type of premises, and usually include approved equipment, record-keeping and data retention for entry logs. Each design is reviewed against the rules that apply to the site before the equipment is selected. Fingerprint and face data is also subject to the federal data protection law, with separate rules in DIFC and ADGM. Certificates, configuration details and test reports are provided after installation to support inspections.",
        },
        {
          question: "How scalable is the system if my business expands to multiple locations?",
          answer:
            "Access control platforms can scale to multiple locations, because each new site joins the same central platform. Enterprise access control solutions let a business run one site or ten from a single dashboard. Permissions, schedules, and reporting stay consistent across each site you operate. The practical limits are the platform’s door and user licenses and the link between branches, which we size during design.",
        },
        {
          question: "Does access control replace a separate time attendance system?",
          answer:
            "Yes, it can in many workplaces, provided employees scan their credentials on both entry and exit. The access control platform records these times as attendance data and shares them with your HR or payroll system. This works best when the HR system supports an open API or a standard data export such as CSV. We agree with you which doors count as clock-in points before go-live.",
        },
        {
          question: "What happens if the access control system goes offline or there’s a network failure?",
          answer:
            "Most enterprise door controllers keep working on locally stored permissions when the network drops. Each controller holds its own copy of who’s allowed through, so daily access doesn’t depend on constant connectivity. Once the network returns, activity that happened offline syncs back to the central system automatically. A power cut is different: each lock follows its fail-safe or fail-secure setting, and a UPS on the controllers keeps doors working for a limited time. Emergency exit arrangements must still meet applicable fire and life safety requirements. Some cloud-only readers need a live connection, so we check this before choosing hardware.",
        },
        {
          question: "How long does access control installation take for a single site?",
          answer:
            "Most single-site access control installations take two to four weeks, depending on the number of entry points involved. Multi-site or high-security projects take longer because of additional cabling, lift integration and testing. Lead times for biometric readers or rated bollards can add time before work starts. We confirm an exact timeline once the site has been assessed.",
        },
        {
          question: "What happens if an employee loses their access card or phone?",
          answer:
            "Lost access cards and phone credentials can usually be deactivated from the admin dashboard within minutes of being reported. Once the change reaches the door controllers, the lost card or phone stops opening doors, even if someone else finds it. A replacement credential can be issued the same day with the same access rights.",
        },
        {
          question: "Cloud or on-premises access control: which suits my business?",
          answer:
            "Cloud and on-premises access control both work, and the right choice depends on your network, your IT team and your data rules. On-premises keeps the server and logs on your site, which suits businesses that must hold data locally. Cloud management lets you change rights and view reports from anywhere, but it depends on a stable internet link. Many systems also support a hybrid setup, with door controllers on-premises and the dashboard in the cloud. If your sector requires data to stay in the UAE, we confirm the cloud provider’s hosting region before you commit.",
        },
        {
          question: "What determines the cost of an access control system in Dubai?",
          answer:
            "The main cost factors are the number of doors, the credential type and the hosting model. Glass doors, fire-rated doors and lift integration add cost because they need specific locks or interfaces. Projects range from a single-door card reader to a multi-building biometric rollout with visitor management included. GS IT provides a detailed quote after the site assessment, once the actual scope is clear.",
        },
        {
          question: "Do you provide support after the access control system is installed?",
          answer:
            "Yes, GS IT supports access control systems after handover through an Annual Maintenance Contract (AMC). AMC visits cover lock alignment, door closer checks, controller battery tests and firmware updates for readers and controllers. Ongoing management and fault response are included only under an AMC contract, and support outside one is quoted per visit. AMC clients receive a remote response within 10 minutes, and the contract sets out the on-site response time for each priority level. See our AMC support plans.",
          links: [{ text: "AMC support plans", href: ROUTES.itAmc }],
        },
      ],
    },
    {
      id: "quote",
      type: "callback",
      tag: "Get started",
      image: `${IMG}/office-card-reader-access-check.webp`,
      imageRatio: 0.75,
      mobileImage: `${IMG}/office-card-reader-access-check-mob.webp`,
      mobileImageRatio: 765 / 920,
      heading: "Map Out the Right\nAccess Setup for Your Property",
      highlightLast: 5,
      text: "Tell us about your layout, doorways, and vehicle gates. Our team will prepare a clear security proposal customized to your operational needs.",
      ticks: ["No-cost site assessment", "One provider, end to end", "Complete project documentation", "Long-term AMC support"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Share a few details about your site, and an engineer will plan your survey.",
        submitText: "Submit request",
        fields: callbackFields([
          "Door access control",
          "Biometric access control",
          "Flap barriers & turnstiles",
          "Elevator & floor-level control",
          "Visitor management",
          "Vehicle access & parking",
          "Access control AMC",
          "Other",
        ]),
      },
    },
  ],
  jsonLd,
  service,
};
