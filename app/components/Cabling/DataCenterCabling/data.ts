// Shared GS IT phone number; this file has its own local contactData section
import { contactData as siteContact, portfolioData } from "@/app/components/common/data";
import type { ComponentProps } from "react";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type {
  ContactSectionData,
  WhyChooseSectionData,
} from "@/app/components/CablingServicePage/types";
import { testimonials } from "@/app/components/Cabling/CableRearrangement/data";
import type Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import type RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import type FaqSection from "@/app/components/common/Faq/FaqSection";

type PricingData = ComponentProps<typeof Pricing>["data"];
type RelatedServicesData = ComponentProps<typeof RelatedServices>["data"];
type FaqData = ComponentProps<typeof FaqSection>;

const assetRoot = "/assets/images/cabling/data-center";

export const dataCenterAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  overview: `${assetRoot}/data-center-overview.webp`,
  standards: `${assetRoot}/data-center-server-racks.webp`,
  contact: `${assetRoot}/contact.jpg`,
  contactMobile: `${assetRoot}/data-center-contact-mobile.jpg`,
};

const heroData: FeatureItem = {
  tag: "Rack & Fiber Infrastructure · Dubai & UAE",
  heading: "Data Center Cabling in Dubai",
  highlightLast: 0,
  subheading: "Clean, labeled cabling for server rooms and data halls.",
  description:
    "GS IT provides data center cabling for server rooms, data halls and colocation racks across the UAE. We install fiber and copper links and plan work in live rooms around your business hours.",
  backgroundImage: dataCenterAssets.heroDesktop,
  backgroundImageAlt: "Hands plugging patch cords into a network switch in a server rack",
  mobbanner: dataCenterAssets.heroMobile,
  keypoints: [
    "New server rooms",
    "Data hall expansions",
    "Colocation cages",
    "Live room re-cabling",
  ],
  buttons: [
    {
      text: "See what we install",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#what-we-install",
      hideUrl: true,
    },
    {
      text: "Book a site survey",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#request",
      hideUrl: true,
    },
  ],
};

const overviewHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "What GS IT Installs\nin Your Data Room",
  highlightLast: 4,
  subhead:
    "The physical links your servers, storage and network run on, installed so they are easy to trace and expand.",
};

const overviewServices = [
  {
    title: "Rack-to-Rack Links",
    description: "Fiber and copper between server and network racks.",
  },
  {
    title: "Patch Panels & Cable Management",
    description: "Panels, cable managers and patch cords in the right length for each rack.",
  },
  {
    title: "Labels & Port Maps",
    description: "One ID for every port and cable, recorded in drawings.",
  },
  {
    title: "Fiber Backbone",
    description: "Links to other rooms, floors and the building telecom room.",
  },
  {
    title: "Overhead Cable Trays",
    description: "Trays above the racks, clear of the cooling.",
  },
  {
    title: "Changes & Old Cable Removal",
    description: "New links, moves and old cable removed in live rooms.",
  },
];

const planningHeader: SectionHeaderData = {
  tag: "Planning",
  heading: "Which Room\nAre We Cabling?",
  highlightLast: 3,
  subhead:
    "Pick the one closest to yours. Each needs a different amount of cabling, so you only pay for what your room needs.",
};

const roomPlans = [
  {
    name: "Server room",
    size: "1–10 racks",
    location: "in an office building",
    installations: [
      "One network rack with patch panels",
      "Links to each server rack",
      "Connection from the building riser",
    ],
    button: "Plan my server room",
  },
  {
    name: "Data hall",
    size: "Rows of racks",
    location: "in a dedicated room",
    installations: [
      "A network rack for each row",
      "Fiber backbone between rows",
      "Overhead trays along every row",
    ],
    button: "Plan my data hall",
  },
  {
    name: "Colocation cage",
    size: "Your racks",
    location: "in a provider’s facility",
    installations: [
      "Cabling between your racks",
      "Panels ready for the provider’s links",
      "Work under the operator’s rules",
    ],
    button: "Plan my cage",
  },
];

const standardsHeader: SectionHeaderData = {
  tag: "Installation standards",
  heading: "Built for Airflow,\nDensity & Change",
  highlightLast: 3,
  subhead:
    "Data rooms change often and need steady cooling. We plan cable routes that do not block the airflow and leave space for new links.",
};

const standardsItems = [
  {
    icon: "Wind",
    title: "Airflow",
    description:
      "Cable runs overhead and in rack managers, never across vents or the back of servers.",
  },
  {
    icon: "Layers3",
    title: "High-Density Racks",
    description:
      "Slim patch cords and cable managers keep ports easy to reach in busy racks.",
  },
  {
    icon: "Cable",
    title: "Separate Power & Data",
    description: "Power and data cables use separate routes. This lowers the risk of interference and makes changes safer.",
  },
  {
    icon: "ChartNoAxesColumnIncreasing",
    title: "Spare Capacity",
    description:
      "We leave free ports, spare fibers and tray space in the design.",
  },
];

const deliveryHeader: SectionHeaderData = {
  tag: "How we deliver",
  heading: "Installation Planned\nAround Your Uptime",
  highlightLast: 3,
  subhead:
    "New rooms are cabled before equipment arrives. Live rooms are changed step by step, with your team in control of every window.",
};

const deliverySteps = [
  {
    title: "Survey",
    description: "We check racks, live ports, cooling and existing labels.",
  },
  {
    title: "Design & Quote",
    description: "Links, routes and lengths planned, with an itemized quote.",
  },
  {
    title: "Change Plan",
    description: "Time windows and method agreed with your team.",
  },
  {
    title: "Install",
    description: "Links installed or moved in the agreed windows.",
  },
  {
    title: "Test & Document",
    description: "Every link tested, labeled and added to the port map.",
  },
];

const liveRoomRules = [
  "Work only in agreed change windows",
  "Never both sides of a redundant link at once",
  "Abandoned cable removed, not left in trays",
  "Port map updated before each window closes",
];

const handoverHeader: SectionHeaderData = {
  tag: "Testing & handover",
  heading: "Every Port Named,\nEvery Link Mapped",
  highlightLast: 3,
  subhead:
    "Your team can trace any connection on paper before touching a rack, which makes changes faster and outages shorter.",
};

const handoverChecklist = [
  "Test results for every copper and fiber link",
  "One ID on each rack, panel, port and cable",
  "Port map from end to end of every link",
  "Rack drawings showing panels, managers and spare space",
  "Records updated after every change we make",
];

const pricingData: PricingData = {
  header: {
    tag: "Pricing",
    heading: "What Affects the Price\nof Data Center Cabling?",
    highlightLast: 3,
    subhead:
      "We price after a survey. The quotation lists racks, links, pathways and labor separately, so each line can be checked and compared.",
  },
  factors: [
    [
      "01",
      "Racks & Links",
      "The number of racks, ports and links between them.",
    ],
    [
      "02",
      "Fiber & Copper",
      "The mix of media, and pre-terminated or spliced fiber.",
    ],
    ["03", "Pathways", "Overhead trays, raceways and rack cable management."],
    [
      "04",
      "Work in Live Rooms",
      "Change windows at night or weekends, and facility access rules.",
    ],
  ],
  button: { text: "Request a quote", href: "#request", hideUrl: true },
};

const whyChooseData: WhyChooseSectionData = {
  header: {
    tag: "Why GS IT",
    heading: "Why IT Teams\nChoose GS IT",
    highlightLast: 3,
    subhead:
      "Businesses across Dubai use GS IT for cabling, servers, networks and ongoing IT support.",
  },
  reasons: [
    {
      icon: "Network",
      title: "Cabling, servers and network",
      description:
        "The same company can supply and support your servers, switching and cabling.",
      link: { text: "servers, switching and cabling", href: "/server-and-storage" },
    },
    {
      icon: "Workflow",
      title: "Work in your change windows",
      description:
        "Changes planned with your team and the facility, step by step.",
    },
    {
      icon: "FileText",
      title: "Itemized quotes",
      description: "Racks, links, pathways and labor priced separately.",
    },
    {
      icon: "Headphones",
      title: "Support after handover",
      description: "New links, moves and clean-ups, with records kept current.",
    },
  ],
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "10-minute", label: "critical remote response under AMC" },
  ],
  testimonials,
};

const relatedServicesData: RelatedServicesData = {
  header: {
    tag: "Related services",
    heading: "More Services for\nYour Data Room",
    highlightLast: 3,
  },
  intro: {
    beforeLink: "Data center cabling is part of our",
    linkText: "structured cabling services",
    linkHref: "/structured-cabling-company",
    afterLink: ". These services are often planned alongside it.",
  },
  // [category, title, description, page link]. A card without a link goes to
  // /structured-cabling.
  services: [
    [
      "Hardware",
      "Server Solutions",
      "Servers and storage, supplied and supported.",
      "/server-and-storage",
    ],
    [
      "Backbone",
      "Fiber Optic Splicing",
      "Fiber links spliced and tested between rooms.",
      "/optic-fiber-splicing",
    ],
    [
      "Moves",
      "Data Center Relocation",
      "Racks and systems moved with minimal downtime.",
      "/it-relocation",
    ],
    [
      "Clean-ups",
      "Cable Rearrangement",
      "Untidy racks re-dressed, labeled and documented.",
      "/cable-rearrangement-issue-fixing-and-maintenance",
    ],
  ],
};

const faqData: FaqData = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Frequently Asked Questions\non Data Center Cabling Services",
    highlightLast: 5,
  },
  variant: "default",
  numberOfListLeft: 5,
  faqData: [
    {
      question: "What does data center cabling include?",
      answer:
        "GS IT installs the fiber and copper links between racks and rows, the patch panels and rack cable management, overhead pathways, and the link from the building or operator into the room. Every cable and port is labeled to one scheme, tested and recorded in a port map and rack drawings.",
    },
    {
      question:
        "Does a small server room need the same cabling as a data center?",
      answer:
        "No. A small server room usually needs one network rack with patch panels and switches, linked to a few server racks, plus the line from the building riser. Larger data halls add distribution racks for each row and a fiber backbone. We scale the design to your room instead of applying a full data center layout.",
    },
    {
      question: "Should we use fiber or copper in a data center?",
      answer:
        "Usually both. Fiber links the core network to each row and to other rooms, because it carries high speeds over longer distances. Short links inside a rack or to the next rack often use copper or direct-attach cables. The choice follows your switches, servers and planned speeds, which we confirm before ordering.",
    },
    {
      question:
        "Where should network switches sit: in each rack or at the end of the row?",
      answer:
        "Switches in every rack keep cables short and suit high-density rooms, but mean more switches to manage. Switches at the end of each row need longer cables but fewer switches. Many rooms mix both. We plan the cabling around the layout your network team chooses.",
    },
    {
      question: "What is pre-terminated fiber and when is it used?",
      answer:
        "Pre-terminated fiber arrives with connectors fitted and tested in the factory, so it installs quickly and cleanly in racks. It suits data halls and moves with tight deadlines. Lengths must be measured exactly before ordering, because factory cables cannot be shortened. Fiber can also be spliced on site where routes are uncertain.",
      links: [{ text: "spliced on site", href: "/optic-fiber-splicing" }],
    },
    {
      question: "Can you re-cable a live server room without downtime?",
      answer:
        "In most cases, yes. We agree change windows with your team, work on one side of a redundant link at a time and test each change before the window closes. A link without a second path needs a short planned outage. Abandoned cable is removed, and the port map is updated as we go, so the room stays documented throughout.",
      links: [
        {
          text: "Abandoned cable is removed",
          href: "/cable-rearrangement-issue-fixing-and-maintenance",
        },
      ],
    },
    {
      question: "How do you label data center cabling?",
      answer:
        "Every rack, panel, port and cable gets a unique ID based on its position, following the TIA-606 labeling framework. The same IDs appear on the labels, port map, rack drawings and test results.",
    },
    {
      question: "Do you work in colocation data centers?",
      answer:
        "Yes. We cable inside your cage or racks under the operator's rules, including access permits, notice periods and working hours. Connections between your cage and the operator or carriers are usually made by the colocation provider, so we coordinate those with them.",
    },
    {
      question: "How long does data center cabling take?",
      answer:
        "It depends on the number of racks and links, whether fiber is spliced or pre-terminated, and whether the room is live. A new server room is often cabled in days, while data halls and live migrations are phased over agreed change windows. We give you a program after the survey.",
    },
    {
      question: "How much does data center cabling cost in Dubai?",
      answer:
        "The main factors are the number of racks and ports, the mix of fiber and copper, pre-terminated or spliced fiber, pathways and cable management, and whether work happens in a live room at night or weekends. We price after a survey and send an itemized quotation.",
    },
  ],
};

const contactData: ContactSectionData = {
  image: dataCenterAssets.contact,
  mobileImage: dataCenterAssets.contactMobile,
  imageAlt: "Engineer checking a tablet beside a server rack with blue patch cords",
  tag: "Request a survey",
  heading: "Tell Us About Your Data Room.\nWe Will Plan Every Link.",
  description:
    "A rack layout helps, but it is not required. A few details are enough to get started.",
  steps: [
    [
      "We Review Your Requirement",
      "An engineer looks at your details, rack layout and any drawings.",
    ],
    [
      "Site Survey",
      "We check racks, pathways, cooling paths and existing labels.",
    ],
    [
      "Itemized Quotation",
      "You receive a quote, a change plan and a proposed program.",
    ],
  ],
  callLabel: "",
  phone: siteContact.phone,
  phoneHref: siteContact.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your data center cabling needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "Timeline, rack count, room type",
  uploadLabel: "Rack layout",
  submitText: "Submit request",
  submitHref: "mailto:hello@gs-it.ae?subject=Data%20center%20cabling%20survey",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company*", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  emptyFileText: "No file chosen",
  uploadButtonText: "Upload file",
};

export const dataCenterCablingData = {
  hero: {
    bannerData: heroData,
    contentWidthLg: "60",
    contentWidth3xl: "60",
    descstyle: "",
    desktopOverlay: true,
    tabletOverlay: true, // the photo is dark, so the copy needs the tablet fade
    contentClass: "md:max-lg:w-[65%]",
    keypointsAfterButtons: true,
    keypointsStyle: "bullet" as const,
    keypointsColumns: 4 as const,
    keypointTextClassName:
      "!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium",
  },
  overview: {
    header: overviewHeader,
    image: dataCenterAssets.overview,
    imageAlt: "Technician in a hard hat and hi-vis vest checking server cabinets in a data room",
    imageCaption: "Checking cabinets before a cabling change.",
    services: overviewServices,
    outcomesLabel: "What this means for you",
    outcomes: [
      {
        title: "Faster Fault Finding",
        description: "The port map shows where a link starts and ends.",
      },
      {
        title: "Clear Airflow",
        description: "Cables stay out of the paths your cooling depends on.",
      },
      {
        title: "Space for Growth",
        description:
          "New racks can be added without replacing the main cabling.",
      },
    ],
  },
  planning: { header: planningHeader, plans: roomPlans },
  standards: {
    header: standardsHeader,
    image: dataCenterAssets.standards,
    imageAlt: "Row of server racks with mesh doors and green-lit cabling, and yellow fiber patch cords in an open rack",
    caption: "Labeled fiber patch cords, routed through managers.",
    items: standardsItems,
  },
  delivery: {
    header: deliveryHeader,
    steps: deliverySteps,
    workLabel: "In a live data room",
    liveRules: liveRoomRules,
  },
  handover: {
    header: handoverHeader,
    checklist: handoverChecklist,
    schedule: {
      title: "Example · Port map",
      label: "Handover record",
      columns: ["From", "Location", "To", "Type", "Test"],
      rows: [
        [
          "A03-P42:01",
          "Rack A03, panel U42",
          "B07-P40:01",
          "Fiber · LC",
          "Pass",
        ],
        [
          "A03-P42:02",
          "Rack A03, panel U42",
          "B07-P40:02",
          "Fiber · LC",
          "Pass",
        ],
        ["B07-P38:12", "Rack B07, panel U38", "B07 server 12", "Cat6A", "Pass"],
        ["MDF-F1:04", "Building MDF", "A01-P44:04", "Fiber · OS2", "Pass"],
      ],
      disclaimer:
        "*Illustrative format only, not a GS IT test report or a record of an installed room.",
    },
  },
  pricing: pricingData,
  whyChoose: whyChooseData,
  relatedServices: relatedServicesData,
  faq: faqData,
  contact: contactData,
};
