// Shared GS IT phone number; this file has its own local contactData section
import { contactData as siteContact } from "@/app/components/common/data";
import type { FeatureItem as HeroData } from "@/app/components/common/Banner/BannerMain";
import type { TestimonialItem } from "@/app/components/CablingServicePage/types";

export const heroData: HeroData = {
  tag: "Network Cabling Support · Dubai & UAE",
  heading: "Cable Rearrangement,\nRepair & Maintenance in Dubai",
  highlightLast: 5,
  description:
    "GS IT provides cable rearrangement, repair and maintenance for offices and server rooms across the UAE. We work on copper and fiber cabling, including systems installed by other companies.",
  bannercta: "Untidy racks organized, faulty links fixed, and records you can trust.",
  backgroundImage: "/assets/images/cabling/cable-rearrangement-banner.webp", // WebP of banner-desk.jpg (2 MB), full size
  backgroundImageAlt: "Network rack with bundled data cables",
  // Phones: the right side of the desktop banner (past its white fade), also the share image (og:image) and schema image
  mobbanner: "/assets/images/cabling/cable-rearrangement-mob-banner.jpg",
  mobbannerAlt: "Network racks in a data center",
  keypoints: [
    "Rack clean-ups",
    "Fault finding and repair",
    "Relabeling and records",
    "Maintenance visits",
  ],
  buttons: [
    {
      text: "See our services",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#our-services",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#request",
      hideUrl: true,
    },
  ],
};

export const servicesHeader = {
  tag: "Our services",
  heading: "Cable Rearrangement, Repair\n& Maintenance Services",
  highlightLast: 3,
  subhead:
    "Three services for existing cabling, each booked the way the work needs: a planned job, a call-out or regular visits.",
};

export const services = [
  {
    image: "/assets/images/structured-cabling/Cable-rearrangement.webp",
    imageAlt: "Organized data center cabling",
    kind: "Planned job",
    title: "Cable Rearrangement",
    description:
      "Racks and comms rooms re-dressed, traced and relabeled while your office keeps working.",
    list: [
      "Every cable traced and identified",
      "Correct-length patch cords and managers",
      "Dead and unused cables removed",
      "Labels and port map updated",
    ],
    cta: "Plan a rearrangement",
  },
  {
    image: "/assets/images/structured-cabling/Cabling-repair.jpg",
    imageAlt: "Technician in a hard hat working on wiring in an electrical cabinet",
    kind: "Call-out",
    title: "Cabling Repair",
    description:
      "Copper and fiber faults located with test equipment and fixed at the source.",
    list: [
      "Damaged outlets and jacks re-terminated",
      "Cut or crushed cables replaced",
      "Fiber connectors cleaned or re-terminated",
      "Damaged fiber re-spliced",
    ],
    cta: "Report a fault",
  },
  {
    image: "/assets/images/structured-cabling/Cabling-maintenance.jpg",
    imageAlt: "Technician checking cabling in a wall cabinet with a tablet",
    kind: "Scheduled",
    title: "Cabling Maintenance",
    description:
      "Regular visits that keep racks tidy, records current and problem links in check.",
    list: [
      "Racks, trays and patch cords inspected",
      "Problem links retested",
      "Moves, adds and changes",
      "Records updated after each visit",
    ],
    cta: "Book maintenance",
  },
];

export const attentionHeader = {
  tag: "When to call us",
  heading: "Does Your Cabling\nNeed Attention?",
  highlightLast: 2,
  subhead:
    "If any of these sound familiar, we can help. The tag shows the service that usually fixes it.",
};

export const attentionItems = [
  ["Nobody knows which cable goes where", "Rearrangement"],
  ["Cables block equipment, vents or doors", "Rearrangement"],
  ["New equipment or an office move is coming", "Rearrangement"],
  ["A desk, camera or access point has no connection", "Repair"],
  ["A link drops when someone works nearby", "Repair"],
  ["Cables damaged during building or fit-out work", "Repair"],
  ["Labels and records are out of date", "Maintenance"],
  ["Frequent small changes with no one to manage them", "Maintenance"],
];

export const rackHeader = {
  tag: "Rack clean-up",
  heading: "What a Cable Rearrangement\nChanges in Your Rack",
  highlightLast: 4,
  subhead:
    "The same equipment and the same links, but faster to work on, easier to fix and simpler to expand.",
};

export const rackBefore = [
  "Cords of random length looped across the rack",
  "Cables nobody dares to unplug",
  "Labels missing, faded or wrong",
  "Vents and fans blocked by cable bundles",
  "Tight plastic ties pressing into cables",
  "No records of what connects where",
];

export const rackAfter = [
  "Correct-length cords routed through cable managers",
  "Every cable traced, and dead cables removed",
  "One label at each end, matching the port map",
  "Airflow paths kept clear",
  "Hook-and-loop wraps that don’t crush cables",
  "An updated port map and rack record",
];

export const liveHeader = {
  tag: "Live networks",
  heading: "Rearranged Around\nYour Office Hours",
  highlightLast: 3,
  subhead:
    "Most cabling we work on is in daily use. We follow these rules to keep interruptions short.",
};

export const liveWorkRules = [
  "Every cable traced before anything is moved",
  "Work in agreed windows, such as evenings or weekends",
  "One rack or section changed at a time",
  "Critical links checked after each change",
  "Nothing removed without your approval",
  "A report of what was found, changed and tested",
];

export const repairHeader = {
  tag: "Cabling repair",
  heading: "How We Find & Repair\nCabling Faults",
  highlightLast: 2,
  subhead:
    "We test before we touch anything, so the repair targets the actual fault, not a guess.",
};

export const repairSteps = [
  ["Report", "You tell us what stopped working and where."],
  ["Test", "The link is tested to find the fault and its location."],
  ["Fix", "Re-terminated, replaced or re-spliced at the source."],
  ["Retest", "The repaired link is tested before handover."],
  ["Record", "What we found and fixed, with updated labels."],
];

export const copperFaults = [
  ["Damaged outlet or jack", "Re-terminated, then retested."],
  ["Faulty patch panel port", "Re-terminated at the panel."],
  ["Cable cut or crushed in a wall or ceiling", "Cable run replaced, not joined."],
  ["Failed or wrong patch cord", "Replaced with a tested cord."],
];

export const fiberFaults = [
  ["Dirty connector end face", "Inspected and cleaned, the most common fix."],
  ["Damaged connector", "Re-terminated, then loss tested."],
  ["Cut or crushed fiber cable", "Located by OTDR and re-spliced."],
  ["Tight bend in a tray or panel", "Rerouted to remove the bend."],
];

// Short block between the repair section and the price section: title and text only (no eyebrow, button or image).
export const maintenanceVisitsHeader = {
  tag: "",
  heading: "Cabling Maintenance Visits",
  highlightLast: 2,
  subhead:
    "We recommend a visit every 6 to 12 months. Our engineer inspects racks, patch cords and labels, repeats the test on weak links and handles small moves and changes. You receive updated records after the visit.",
};

export const priceHeader = {
  tag: "Pricing",
  heading: "What Affects the Price\nof Cabling Work?",
  highlightLast: 3,
  subhead:
    "We price after a site visit, or from photos of the rack. The quotation lists labor, parts and testing separately.",
};

export const priceFactors = [
  ["01", "Racks & Ports", "How many racks, patch panels and ports are involved."],
  ["02", "Unknown Cables", "How much cabling has to be traced and identified."],
  ["03", "Condition & Parts", "Damaged cables, cords, managers or panels to replace."],
  ["04", "Working Hours", "Business hours, evenings, weekends or an urgent call-out."],
];

export const whyHeader = {
  tag: "Why GS IT",
  heading: "Why Businesses Choose\nGS IT for Cabling Support",
  highlightLast: 5,
  subhead:
    "Businesses across Dubai use GS IT for cabling, networks and ongoing IT support.",
};

export const reasons = [
  {
    icon: "PackagePlus",
    title: "Any installer’s cabling",
    description: "We trace, test and record what is there, whoever put it in.",
  },
  {
    icon: "Cable",
    title: "Copper and fiber",
    description: "One team for data cabling, fiber links and racks.",
  },
  {
    icon: "CalendarClock",
    title: "Planned around you",
    description: "Agreed work windows and changes one section at a time.",
  },
  {
    icon: "Network",
    title: "Cabling and network together",
    description: "Our structured cabling and network teams work as one.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Alissar Nasrallah",
    role: "Regional Marcomms Manager - Gulf Cryo",
    image: "/assets/images/home/alissar.jpg",
    companyLogo: "/assets/images/home/gulf-cryo.svg",
    companyName: "Gulf Cryo",
    logoWidth: 70,
    quote:
      "“Caring team, looks out for what you want and makes sure to give you the outcome you want, quick, you’ll find them next to you in critical moments.”",
  },
  {
    name: "Karim El Shennawy",
    role: "Business Development Director",
    image: "/assets/images/home/karim.jpg",
    companyLogo: "/assets/images/home/asgc.svg",
    companyName: "ASGC",
    logoWidth: 68,
    quote:
      "“Global Surf proved to be talented group that delivered their project in excellent manner. They are responsive, and we trusted them day by day with more tasks and they continue to prove their capabilities.”",
  },
  {
    name: "Omar Mohammad Bin Dhaher Almheiri",
    role: "President - Prestige",
    companyLogo: "/assets/images/home/prestige.svg",
    companyName: "Prestige",
    logoWidth: 82,
    quote:
      "“We have a very good experience and relationship with your company that is highly professional. We would also like to mention the extra care we got from your team. We look forward to continuing this relationship for our combined success in the future.”",
  },
];

export const relatedHeader = {
  tag: "Related services",
  heading: "When the Job Needs\nNew Cabling",
  highlightLast: 2,
  subhead:
    "Sometimes the best fix is new cabling. These services are part of our structured cabling services.",
};

export const relatedServices = [
  // [category, title, description, page link]
  ["Fiber", "Fiber Optic Splicing", "New fiber spliced, terminated and tested.", "/optic-fiber-splicing"],
  ["Offices", "Office Cabling", "New data points for desks, rooms and floors.", "/office-cabling"],
  ["Racks", "Data Center Cabling", "New links between racks and rows.", "/data-center-cabling"],
  ["Wireless", "Wi-Fi Cabling", "Cabling for new access points.", "/wifi-cabling"],
];

export const faqHeader = {
  tag: "FAQs",
  heading: "Frequently Asked Questions\non Cable Rearrangement Services",
  highlightLast: 4,
};

export const faqs = [
  {
    question: "When does cabling need rearranging?",
    answer:
      "Common signs are cables that block equipment or vents, cables without labels, and small changes that take hours because the cables must be traced first. New equipment or an office move is also a good time to rearrange.",
    links: [{ text: "an office move", href: "/it-relocation" }],
  },
  {
    question: "Can you rearrange cabling without stopping our business?",
    answer:
      "Yes, in most cases. We trace every cable before anything is moved, agree work windows such as evenings or weekends, and change one rack or section at a time. Critical links are checked after each change. If a short outage is unavoidable, it is planned and agreed with you in advance.",
  },
  {
    question: "Do you work on cabling installed by another company?",
    answer:
      "Yes. Most rearrangement and repair jobs are on cabling installed by others. We start by tracing and testing what is there, then label and record it, so you end up with one set of records for the whole system.",
  },
  {
    question: "How do you find a cabling fault?",
    answer:
      "We test the link instead of guessing. For copper, a cable tester shows wiring faults, opens, shorts and the distance to the problem. For fiber, we inspect and clean the connectors first, then measure loss and use an OTDR to find a break or high-loss point along the cable.",
  },
  {
    question: "Can a damaged network cable be repaired, or does it need replacing?",
    answer:
      "It depends on where the damage is. A faulty jack, outlet or patch panel port is re-terminated. A copper data cable that is cut or crushed inside a wall or ceiling is replaced, because joints in horizontal cabling reduce performance and are not allowed by cabling standards. Damaged fiber can be re-spliced.",
  },
  {
    question: "Do you repair fiber optic cables?",
    answer:
      "Yes. Many fiber faults are dirty or damaged connectors, which we inspect, clean or re-terminate. If the cable itself is cut or crushed, we locate the damage with an OTDR, re-splice the fibers or replace the damaged section, and retest the link before it goes back into service.",
    links: [{ text: "re-splice the fibers", href: "/optic-fiber-splicing" }],
  },
  {
    question: "What if the cable is not the problem?",
    answer:
      "We share the test results with you. If the cabling is fine, the fault is usually a switch port, power over Ethernet, a device or its settings. We hand our test results to your IT team, or GS IT network engineers can take it from there.",
    links: [{ text: "GS IT network engineers", href: "/network-solutions" }],
  },
  {
    question: "Do you provide emergency cable repair?",
    answer:
      "Yes. Our team can attend on demand for urgent cabling faults, such as a link that has gone down or cables damaged during building work. Call us with the location and what has stopped working, and we will advise on the fastest next step.",
  },
  {
    question: "How often should cabling be maintained?",
    answer:
      "We recommend an inspection every 6 to 12 months, depending on how busy the network is and how often equipment changes. A visit covers racks, patch cords, labels and records, and retests any problem links.",
  },
  {
    question: "How much does cable rearrangement or repair cost?",
    answer:
      "It depends on the number of racks and ports, how many cables are unidentified, the condition of the cabling, the work window and any parts needed. We price after a site visit or from rack photos, and the quotation lists labor, parts and testing separately.",
  },
];

export const contactData = {
  tag: "Request cabling support",
  heading: "Send Us a Photo of the Rack.\nWe Will Tell You What It Needs.",
  description: "For a fault, tell us what stopped working, where, and when it started.",
  steps: [
    ["We Review Your Details", "An engineer looks at your description and any rack photos."],
    ["Site Visit or First Test", "We check the racks, or test the link to find the fault."],
    ["Quotation & Schedule", "You receive an itemized quote and a time to do the work."],
  ],
};

export const cableRearrangementData = {
  hero: heroData,
  services: { header: servicesHeader, services, hideUrl: true },
  attention: {
    header: attentionHeader,
    items: attentionItems,
    button: { text: "Ask an engineer", href: "#request", hideUrl: true },
  },
  rackComparison: { header: rackHeader, before: rackBefore, after: rackAfter },
  liveWork: { header: liveHeader, rules: liveWorkRules },
  repairProcess: {
    header: repairHeader,
    steps: repairSteps,
    tables: [
      {
        title: "Copper Cabling",
        subtitle: "Data points, patch panels and cable runs",
        rows: copperFaults,
      },
      {
        title: "Fiber Cabling",
        subtitle: "Backbones, links between floors and buildings",
        rows: fiberFaults,
        widenFirstFix: true,
      },
    ],
    closing: {
      title: "When the Cable Is Not the Problem",
      description:
        "Sometimes the cable passes the test. Our network engineers can then check the switch and the connected device.",
      buttonText: "Report a fault",
      buttonHref: "#request",
      buttonHideUrl: true,
    },
  },
  maintenanceVisits: { header: maintenanceVisitsHeader },
  pricing: {
    header: priceHeader,
    factors: priceFactors,
    button: { text: "Request a quote", href: "#request", hideUrl: true },
  },
  whyChoose: { header: whyHeader, reasons, testimonials, nameTag: "p" as const },
  relatedServices: {
    header: relatedHeader,
    services: relatedServices,
    intro: {
      beforeLink: "Sometimes the best fix is new cabling. These services are part of our",
      linkText: "structured cabling services",
      linkHref: "/structured-cabling-company",
      afterLink: ".",
    },
  },
  faq: {
    faqHeaderData: faqHeader,
    faqData: faqs,
    variant: "default" as const,
    numberOfListLeft: 5,
  },
  contact: {
    image: "/assets/images/cabling/rearrange-cable-footer.webp",
    mobileImage: "/assets/images/cabling/rearrange-cable-footer-mobile.jpg", // phones: the right side of the desktop photo (past its white fade)
    imageAlt: "Wires with ferrules fitted into terminal blocks in a control panel",
    ...contactData,
    phone: siteContact.phone,
    phoneHref: siteContact.phoneHref,
    formTitle: "What do you need?",
    formSubtitle: "Let's discuss your cabling needs",
    messageLabel: "Tell us more",
    messagePlaceholder: "What stopped working, where, and when it started",
    uploadLabel: "Rack photo",
    submitText: "Submit request",
    submitHref: "mailto:hello@gs-it.ae?subject=Cabling%20support%20request",
  },
};
