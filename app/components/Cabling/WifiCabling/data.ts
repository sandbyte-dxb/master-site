import { portfolioFormatted, contactData, portfolioData } from "@/app/components/common/data";
import {
  Building2,
  Cable,
  CircleArrowUp,
  CodeXml,
  LayoutGrid,
  Network,
  ShieldCheck,
  Signal,
  Warehouse,
  Wifi,
} from "lucide-react";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type { ContactSectionData } from "@/app/components/CablingServicePage/types";
import { testimonials } from "../CableRearrangement/data";

// Asset paths only — add the exported images at these locations.
const assetRoot = "/assets/images/cabling/wifi";

export const wifiCablingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.webp`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`, // full photo without the white fade on its left
  intro: `${assetRoot}/wifi-access-point-ceiling.jpeg`,
  introMobile: `${assetRoot}/wifi-access-point-ceiling-mobile-large.jpg`,
  cables: {
    cat6: `${assetRoot}/cat6-copper.jpg`,
    cat6a: `${assetRoot}/cat6a-copper.jpg`,
    fibre: `${assetRoot}/fiber-optic.jpg`,
  },
  relatedServices: `${assetRoot}/related-services-wifi-cabling.png`,
  contact: `${assetRoot}/wifi-cabling-request.webp`,
  contactMobile: `${assetRoot}/wifi-cabling-request-mobile-wide.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

// Confirm these routes before going live.
const links = {
  structuredCabling: "/structured-cabling-company",
  wifiSolutions: "/wifi-solutions",
  officeCabling: "/office-cabling",
  warehouseCabling: "/warehouse-cabling",
  contact: "/contact-it-services-dubai",
  wifiSupport: "/managed-wifi-solutions-dubai",
};

/* ───────────── Hero ───────────── */
const hero: FeatureItem = {
  tag: "Wireless Network Infrastructure · Dubai & UAE",
  heading: "Wi-Fi Cabling in Dubai",
  highlightLast: 2,
  subheading: "Strong Wi-Fi starts with a reliable wired foundation.",
  description:
    "GS IT installs and tests Wi-Fi cabling for offices, warehouses and other business sites across the UAE. We cable each access point for data and power, and add fiber uplinks where the building needs them.",
  backgroundImage: wifiCablingAssets.heroDesktop,
  backgroundImageAlt: "Technician connecting an Ethernet cable to a Wi-Fi access point",
  mobbanner: wifiCablingAssets.heroMobile,
  buttons: [
    {
      text: "See how it works",
      icon: arrowIcon,
      bgButton: "bg-primary",
      dark: true,
      href: "#how-it-works",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: arrowIcon,
      bgButton: "bg-white",
      dark: false,
      href: "#request",
      hideUrl: true,
    },
  ],
  points: [
    { value: "90 m", desc: "Fiber beyond this limit" },
    { value: "Spare Runs", desc: "Ready for new APs" },
    { value: "Labeled", desc: "AP schedule handover" },
  ],
};

/* ───────────── The wired side of wireless ───────────── */
const intro = {
  tag: "The wired side of wireless",
  heading: "Wi-Fi Is Wireless.\nThe Network Behind It Isn't.",
  highlightLast: 5,
  aside:
    "Most business access points need a wired path back to the network, and our engineers plan and install it.",
  image: wifiCablingAssets.intro,
  imageMobile: wifiCablingAssets.introMobile,
  imageAlt: "Ceiling-mounted business Wi-Fi access point",
  paragraphs: [
    {
      text: "A ceiling-mounted access point is only one part of a business Wi-Fi installation. Behind it are cable pathways, terminations, network-room connections and switching that must work together.",
    },
    {
      text: "GS IT’s Wi-Fi cabling service focuses on the physical network layer: agreed access-point outlets, copper cabling, pathways, network-room terminations and required fiber uplinks. It sits within our structured cabling services in Dubai.",
      link: { text: "structured cabling services", href: links.structuredCabling },
    },
    {
      text: "The cabling plan follows the agreed wireless design. Access-point positions should be coordinated with the floor plan, building materials, expected device density and the intended use of each area.",
      boldLead: "The cabling plan follows the agreed wireless design.",
    },
  ],
  callout:
    "A cabling installation provides the connection path to an access point. On its own it does not guarantee Wi-Fi coverage, remove radio interference or set wireless capacity; those also depend on the RF design, access-point capability, configuration and the environment.",
};

/* ───────────── The physical layer GS IT works on ───────────── */
const scope = {
  header: {
    tag: "The physical layer GS IT works on",
    heading: "From the Access Point\n Back to the Network Room",
    highlightLast: 5,
    subhead:
      "A Wi-Fi cabling project is about the connection path behind each wireless device. The exact work is agreed after reviewing the building, existing infrastructure and wireless layout.",
  } satisfies SectionHeaderData,
  items: [
    {
      number: "01",
      icon: Wifi,
      title: "Access-Point Outlets",
      description:
        "Ceiling or wall outlets at the positions in your wireless layout, each cabled to the network room.",
    },
    {
      number: "02",
      icon: CodeXml,
      title: "Copper Links & Pathways",
      description:
        "Ethernet cable installed in trays, conduits and ceiling routes that suit the building.",
    },
    {
      number: "03",
      icon: Network,
      title: "Network-Room Terminations",
      description:
        "Cables connected and organized at the patch panel, with fiber uplinks where the layout needs them.",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "Testing & Identification",
      description:
        "Test results and matching labels, recorded for your IT team.",
    },
  ],
  covers: {
    title: "What this page covers",
    description: "Physical cabling, pathways, terminations and agreed link testing.",
  },
  related: {
    title: "Related wireless work",
    description:
      "RF surveys, AP supply, wireless configuration and optimization are separately scoped through Wi-Fi Solutions.",
    link: { text: "Wi-Fi Solutions", href: links.wifiSolutions },
  },
};

/* ───────────── Where Wi-Fi cabling is needed (interactive zone diagram) ───────────── */
const zones = {
  header: {
    tag: "Where Wi-Fi cabling is needed",
    heading: "Plan the Wired Connection\n Around Each Wireless Zone",
    highlightLast: 4,
    subhead:
      "Different areas place different demands on the wireless network. The access-point plan and cable routes reflect how each space is used.",
  } satisfies SectionHeaderData,
  diagram: {
    ariaLabel:
      "Isometric cut-away of one office floor. Ceiling access points in the open workspace, meeting room and reception each have two Cat6A cables. The cables run through a ceiling cable tray, through a fire-stopped wall opening into the network room, and end at the rack's patch panel and PoE switch. A fiber uplink rises from the rack to the other floors.",
    figureTitle: "Illustrative floor plan",
    figureSubtitle: "AP locations + cable routes",
    allLabel: "All Cabling",
    legend: [
      { key: "ap", label: "Planned access-point position" },
      { key: "route", label: "Illustrative cable route" },
      { key: "rack", label: "Network cabinet" },
      { key: "fibre", label: "Fiber uplink between floors" },
    ],
  },
  areas: [
    {
      id: "1",
      number: "01",
      title: "Workspaces & Meeting Rooms",
      chip: "Workspaces & Meeting Rooms",
      description:
        "Access-point connections coordinated with desk layouts, partitions, ceiling access and AV requirements. The wireless design sets the positions, often on a grid of 18.3 m cells (TIA TSB-162) with spare cabled positions; busy meeting rooms get smaller cells.",
    },
    {
      id: "2",
      number: "02",
      title: "Reception & Shared Spaces",
      chip: "Reception",
      description:
        "Connections for visitor-facing and high-use areas. Guest network separation and wireless capacity are configuration and network-design matters, not outcomes of cabling alone.",
    },
    {
      id: "3",
      number: "03",
      title: "Multi-Floor Sites & Upgrades",
      chip: "Multi-Floor",
      description:
        "Risers, network-room locations and uplinks between floors reviewed. Positions more than 90 m of cable from the rack are served from a second rack linked by fiber, and existing routes are extended when access points move.",
    },
  ],
} as const;

/* ───────────── Understand the connection ───────────── */
const situations = {
  header: {
    tag: "When You Need It",
    heading: "Common Reasons\nfor New Wi-Fi Cabling",
    highlightLast: 4,
    subhead:
      "Most projects start with a move, weak signal or an upgrade to newer access points. We can survey your site and prepare a cabling plan.",
  } satisfies SectionHeaderData,
  actionLabel: "What we do:",
  items: [
    {
      icon: Building2,
      title: "New Office or Fit-Out",
      description: "The ceiling is open, so access-point cabling goes in once, at the lowest cost.",
      action: "We cable every position from the Wi-Fi design, with a spare run for later.",
    },
    {
      icon: CircleArrowUp,
      title: "Upgrading to Wi-Fi 6E or Wi-Fi 7",
      description:
        "New access points use 2.5 or 5 Gb/s ports and often need more PoE power than the old ones.",
      action:
        "We test the existing links and re-cable only the ones that cannot carry the speed or power.",
    },
    {
      icon: Signal,
      title: "Weak Signal or Dead Zones",
      description:
        "Coverage gaps are usually fixed with extra access points, and each new one needs its own cable.",
      action: "We add runs to the new positions found in the Wi-Fi survey.",
    },
    {
      icon: LayoutGrid,
      title: "Office Move, Expansion or New Layout",
      description: "New partitions and meeting rooms change where access points should sit.",
      action: "We extend or move runs and update the labels and access-point schedule.",
    },
    {
      icon: Warehouse,
      title: "Warehouses, Outdoor Areas & Large Sites",
      description:
        "High ceilings, long distances and weather need different cable, mounts and enclosures.",
      action: "We add fiber-linked cabinets wherever a run would pass 90 m.",
    },
    {
      icon: Cable,
      title: "Unlabeled or Undocumented AP Cabling",
      description:
        "Nobody knows which cable feeds which access point, so every fault takes hours to trace.",
      action: "We trace, test and label every run, and hand over a complete schedule.",
    },
  ],
};

/* ───────────── Cable selection (shared reference table) ───────────── */
const cables = {
  header: {
    tag: "Cable selection",
    heading: "Choose the Cable for the\n Access Point & the Route",
    highlightLast: 5,
    subhead:
      "For new installations, specify the AP cabling against the applicable standard and project requirements. Assess existing Cat6 links individually rather than assuming they are suitable for every upgrade.",
  } satisfies SectionHeaderData,
  columns: ["Connection type", "Typical role", "What to check"],
  rows: [
    {
      image: wifiCablingAssets.cables.cat6,
      imageAlt: "Gray Cat6 cable with twisted pairs exposed",
      signal: "Cat6 copper",
      cabling:
        "Often found in existing offices. It can stay in use if it passes a test for the new access point.",
      limits: "Required link speed, channel length, PoE load, cable quality and installation conditions.",
    },
    {
      image: wifiCablingAssets.cables.cat6a,
      imageAlt: "Cat6A cable with twisted pairs exposed",
      signal: "Cat6A copper",
      cabling:
        "Our recommendation for new access points, with capacity for faster models later.",
      limits:
        "Larger cable diameter, bend radius, pathway fill, termination compatibility and project budget.",
    },
    {
      image: wifiCablingAssets.cables.fibre,
      imageAlt: "Fiber optic cable with colored fibers fanned out",
      signal: "Fiber optic",
      cabling:
        "Uplinks between network rooms, floors or buildings, rather than powering a standard access point directly.",
      limits: "Fiber type, optics, connector type, link distance, bandwidth and termination method.",
    },
  ],
  note: {
    title: "What about coaxial cable?",
    description:
      "Some older or specialist systems still use coaxial cable. Business access points connect over twisted-pair copper, such as Cat6 or Cat6A.",
  },
};

/* ───────────── PoE & installation planning ───────────── */
const poe = {
  header: {
    tag: "PoE & installation planning",
    heading: "Plan Power & Cable Pathways\n Before Installation",
    highlightLast: 2,
    subhead:
      "Power over Ethernet (PoE) sends data and power through the same cable. The access point and the switch must support compatible PoE standards, and the switch needs enough power for all connected devices.",
  } satisfies SectionHeaderData,
  steps: [
    {
      chip: "01  End device",
      title: "Access-Point Power",
      description:
        "The access-point model, required PoE standard, maximum power draw and any additional powered interfaces.",
    },
    {
      chip: "02  Switching",
      title: "Switch Power Budget",
      description:
        "The power available on each port and in total, checked against the number and type of access points. We include switches in the quote only when you ask for them.",
    },
    {
      chip: "03  Cabling",
      title: "Cable & Pathway",
      description:
        "Cable category, channel length, route conditions, containment and termination compatibility.",
    },
  ],
  before: {
    label: "Before installation :",
    text: "Access-point quantities and models, switch port availability, spare power capacity, cable routes, ceiling access and any fire-stopping or building approvals confirmed.",
  },
};

/* ───────────── Project delivery ───────────── */
const delivery = {
  header: {
    tag: "Project delivery",
    heading: "From Access-Point Plan\n to Tested Cabling Handover",
    highlightLast: 4,
    subhead:
      "The installation sequence turns the agreed AP layout into labeled, testable physical network links.",
  } satisfies SectionHeaderData,
  steps: [
    {
      number: "01",
      title: "Review the Site",
      description:
        "Floor plan, existing network rooms, ceiling access, building constraints and the intended wireless zones.",
    },
    {
      number: "02",
      title: "Coordinate AP locations",
      description:
        "Cable outlets, routes, containment and terminations planned from the wireless design or agreed positions.",
    },
    {
      number: "03",
      title: "Install & Terminate",
      description:
        "The specified copper or fiber cabling routed, terminated and organized at the network cabinet.",
    },
    {
      number: "04",
      title: "Test & Hand Over",
      description:
        "Complete the agreed cable tests and prepare the connection schedule for handover.",
    },
  ],
};

/* ───────────── Testing & documentation ───────────── */
const handover = {
  tag: "Testing & documentation",
  heading: "Know Which Cable Serves\nWhich Access Point",
  highlightLast: 3,
  paragraphs: [
    "We label each cable at the outlet and at the patch panel, and test it with a cable certifier before handover.",
    "The connection schedule shows which cable and which patch-panel port belong to each access point. Switch ports are added when the network equipment is part of the work.",
  ],
  callout: {
    lead: "Two Different Checks:",
    text: "Cable testing proves the link itself. A Wi-Fi survey after configuration checks signal, roaming and interference.",
  },
  schedule: {
    ariaLabel: "Example access point connection schedule",
    title: "Example · AP connection schedule",
    label: "Handover record",
    columns: ["Location", "Cable ID", "Patch panel", "Switch port", "Status"],
    rows: [
      ["Open office AP", "AP-01-A", "PP-01 / 01", "SW-01 / 01", "Tested"],
      ["Open office AP", "AP-01-B", "PP-01 / 02", "Spare", "Tested"],
      ["Meeting AP", "AP-02-A", "PP-01 / 03", "SW-01 / 02", "Tested"],
      ["Meeting AP", "AP-02-B", "PP-01 / 04", "Spare", "Tested"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT project test report or a record of installed links.",
  },
};

/* ───────────── Related network services ───────────── */
// Order: [left top, left bottom, centre, right top, right bottom]
const relatedServices = {
  header: {
    tag: "Related network services",
    heading: "Connect Wi-Fi Cabling\n to the Wider Network Plan",
    highlightLast: 5,
  },
  intro:
    "Access-point cabling is one part of the infrastructure. These related services may be relevant, depending on the project scope.",
  nodes: [
    {
      category: "Workplace edge",
      title: "Office Cabling",
      description: "Network outlets for desks, rooms and shared devices.",
      href: links.officeCabling,
    },
    {
      category: "Workplace edge",
      title: "Structured Cabling",
      description: "Wider copper and fiber infrastructure.",
      href: links.structuredCabling,
    },
    {
      category: "Wi-Fi cabling",
      title: "Wi-Fi Cabling",
      description: "Wired connections from access-point positions back to the LAN",
      image: wifiCablingAssets.relatedServices,
      href: "/wifi-cabling",
    },
    {
      category: "Wireless layer",
      title: "Wi-Fi Solutions",
      description: "Wireless design, deployment and optimization.",
      href: links.wifiSolutions,
    },
    {
      category: "Operations",
      title: "Wi-Fi Support & Maintenance",
      description: "Support for operational wireless environments.",
      href: links.wifiSupport,
    },
  ],
};

/* ───────────── Client reviews (shared testimonials) ───────────── */
const reviews = {
  header: {
    tag: "Client Reviews",
    heading: `Trusted by\n ${portfolioFormatted.clients}+ Dubai Businesses`,
    highlightLast: 3,
    subhead:
      "Here is how UAE businesses reflect on their experience working with GS IT on their network and cabling projects.",
  } satisfies SectionHeaderData,
 
  testimonials,
};

/* ───────────── FAQs ───────────── */
const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Frequently Asked Questions\non Wi-Fi Cabling Services",
    highlightLast: 4,
  },
  variant: "default" as const,
  numberOfListLeft: 10,
  faqData: [
    {
      question: "What is Wi-Fi cabling?",
      answer:
        "Wi-Fi cabling is the wired infrastructure that connects wireless access points to network switches and the wider business network. It commonly includes structured copper cabling, suitable pathways, patch panels and, where needed, fiber uplinks between network rooms.",
    },
    {
      question: "Does every Wi-Fi access point need a cable?",
      answer:
        "Most business-grade access points use a wired Ethernet connection for network access and often receive power through Power over Ethernet (PoE). Some mesh or wireless-bridge designs use wireless backhaul, but the right approach depends on the building, performance requirements and network design.",
    },
    {
      question: "When does a business need new Wi-Fi cabling?",
      answer:
        "The most common reasons are a new office fit-out, upgrading to Wi-Fi 6E or Wi-Fi 7, adding access points to fix weak signal, a change in office layout, and large sites such as warehouses. Existing cabling is tested first, so only links that cannot support the new access points are replaced.",
    },
    {
      question: "How many cables does each access point need?",
      answer:
        "Plan two Cat6A cables for each access point. The current TIA standard for commercial buildings, ANSI/TIA-568.1-E-1, requires at least two. Access points with two Ethernet ports can use both, and otherwise the second cable is ready for a newer model. Adding it during installation costs far less than adding it later.",
    },
    {
      question: "Which cable is suitable for Wi-Fi access points?",
      answer:
        "Cat6A is the better choice for new access points. Existing Cat6 can be reused where a test shows that it supports the speed and power of the new model. Fiber is used for longer links between network rooms.",
    },
    {
      question: "Is Cat6 enough for Wi-Fi 6E and Wi-Fi 7?",
      answer:
        "Wi-Fi 6E and Wi-Fi 7 access points usually have 2.5 or 5 Gb/s ports, which IEEE 802.3bz supports over Cat5e or better up to 100 m. Tested Cat6 often works for these speeds. For new runs Cat6A is recommended: it supports 10 Gb/s to 100 m and handles the heat from high-power PoE better.",
    },
    {
      question: "What is the maximum cable length to an access point?",
      answer:
        "A twisted-pair channel can be up to 100 m: a fixed run of up to 90 m from patch panel to outlet, plus cords at both ends. If an access point is further than that from the rack, a second rack is added closer to it and linked back by fiber.",
    },
    {
      question: "Can one cable provide both data and power to an access point?",
      answer:
        "Yes. With a compatible access point and PoE switch or injector, one Ethernet cable carries both network data and electrical power. The required PoE standard and the switch's power budget are checked against the access-point specifications.",
    },
    {
      question: "How much PoE power do Wi-Fi 7 access points need?",
      answer:
        "It depends on the model. Some Wi-Fi 7 access points need 802.3bt PoE (up to 60 W at the switch port) for every feature to work, and run with reduced features on 30 W PoE+. We check the datasheet of the chosen model and size the switch's total power budget for every access point at full draw.",
    },
    {
      question: "How are Wi-Fi access point locations decided?",
      answer:
        "Placement is based on the floor plan, building materials, user density, applications, interference sources and the required coverage. A predictive design or on-site wireless survey sets the locations; cabling routes are then planned to reach those positions.",
    },
    {
      question: "Can existing cabling be reused for a Wi-Fi upgrade?",
      answer:
        "Often, yes. Each existing link is tested to see whether it meets the speed and power the new access points need. We also check cable category, run length and how tightly PoE cables are bundled. Links that fail are re-terminated or replaced, and new access-point positions get new runs.",
    },
    {
      question: "Can Wi-Fi cabling be installed in an occupied office?",
      answer:
        "Often, yes. Work can be phased by floor or area and coordinated around business hours. The approach depends on ceiling access, cable routes, building permissions and whether existing network services must stay available.",
    },
    {
      question: "Do you cable outdoor and warehouse access points?",
      answer:
        "Yes. Outdoor positions use cable and enclosures rated for sun and weather, with sealed entries. Warehouses often need high-level mounting and longer distances, so a fiber-linked rack is placed closer to the access points. See our warehouse cabling page for more.",
      links: [{ text: "warehouse cabling page", href: links.warehouseCabling }],
    },
    {
      question: "Is fire-stopping needed where cables pass through walls?",
      answer:
        "Yes, where cables pass through a fire-rated wall or floor. The opening is sealed with an approved fire-stop product so the wall keeps its fire rating. Building management or authority approvals may also be needed before work starts, and we confirm these during the site review.",
    },
    {
      question: "Will better cabling make my Wi-Fi faster?",
      answer:
        "It can, if the cable is what limits the speed today. An access point cannot run at full speed on a slow link or without enough power. Coverage, roaming and interference are a different matter, and the Wi-Fi design deals with those.",
    },
    {
      question: "Do you install or configure Wi-Fi access points as well?",
      answer:
        "Yes, as a separate service. Our Wi-Fi solutions team supplies, installs and configures the access points, and managed Wi-Fi support is available after go-live. You can also ask us for the cabling only.",
      links: [{ text: "managed Wi-Fi support", href: links.wifiSupport }],
    },
    {
      question: "What testing and documentation do we receive?",
      answer:
        "Each installed link is tested with a cable certifier and labeled at both ends. The handover pack includes the test results and a schedule that matches each access point to its cable ID and patch-panel port, plus switch ports where the network equipment is in scope.",
    },
    {
      question: "How much does Wi-Fi cabling cost in Dubai?",
      answer:
        "It depends mainly on the number of access-point positions, the cable type, distance to the network room, ceiling conditions and how much network-room work is included. Most projects are priced per access-point position after a site survey, and GS IT provides an itemized quote so each cost is visible.",
    },
    {
      question: "What information is needed for a Wi-Fi cabling estimate?",
      answer:
        "A useful starting point is a floor plan, number of floors, approximate access-point count, preferred access-point locations if known, network-room locations, ceiling access details and the project timeline. A site assessment may be needed to confirm routes and conditions.",
    },
  ],
};

/* ───────────── Plan the wired foundation (enquiry form) ───────────── */
// Shared ContactSection (id="request", the hero's "Book a consultation" target). No steps on this page.
// No message placeholder or line under the form title was supplied, so both are left out.
const contact: ContactSectionData = {
  image: wifiCablingAssets.contact,
  mobileImage: wifiCablingAssets.contactMobile,
  imageAlt: "Ethernet patch cable beside the network ports of a Wi-Fi access point",
  tag: "Plan the wired foundation",
  heading: "Adding Wi-Fi Access Points\nor Upgrading Your Wireless Network?",
  // ContactSection colors exactly the last N words: 5 keeps the second line blue, as on the live page.
  highlightLast: 5,
  description:
    "Tell us whether this is a new installation, an upgrade or additional AP cabling. Add any of the details below that you have.",
  points: [
    "Floor area and number of floors",
    "Network-room locations",
    "Approximate access-point count",
    "Ceiling access and project timeline",
  ],
  steps: [],
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
  formTitle: "Request a Consultation",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  messageLabel: "Tell us more",
  messagePlaceholder: "",
  submitText: "Submit request",
};

export const wifiCablingData = {
  hero,
  intro,
  scope,
  zones,
  situations,
  cables,
  poe,
  delivery,
  handover,
  relatedServices,
  reviews,
  faq,
  contact,
};

export type WifiCablingData = typeof wifiCablingData;
