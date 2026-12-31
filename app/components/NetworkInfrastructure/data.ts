import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { RoomSystemsData } from "@/app/components/common/AvSections/RoomSystems";
import type { RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";
import type { PartnerItem } from "@/app/components/common/LogoSlider";
import type { Choice, Head } from "@/app/components/common/Sections/Solution/types";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { CompareGridProps } from "@/app/components/common/Sections/Solution/HighlightCompare";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { ServiceMatchData } from "./Sections/ServiceMatch";

// Visible content of /network-solutions, from the approved page design (network-solutions.html).
// Head tags and JSON-LD are in ./seo.ts. {years}, {clients_formatted} and the other tokens are filled by fillPortfolio.
// The site's shared Trusted By and client reviews stand in for the design's own versions of them.

const IMG = "/assets/images/network-solutions";

// Every "#enquiry" button opens the enquiry form at the end of the page (no address shows on hover)
const FORM = enquiryHref("consultation");

const bannerData: BannerData = {
  tag: "Network solutions · Dubai & UAE ",
  heading: "Business & Enterprise \n Network Solutions in Dubai",
  highlightLast: 4,
  description:
    "As a network solutions provider in Dubai, GS IT designs, installs and supports business and enterprise networks across the UAE, bringing switching, routing, Wi-Fi, SD-WAN and VPN together for offices, branches and remote staff.",
  backgroundImage: `${IMG}/network-solutions-dubai-hero.jpeg`,
  // One alt for every screen size (the mobile banner is a crop of the same photo); also the share image alt
  backgroundImageAlt: "Engineer in a hard hat checking an equipment cabinet",
  mobbanner: `${IMG}/network-solutions-dubai-hero-mobile.jpeg`,
  buttons: [
    {
      text: "See our network solutions",
      shortText: "Network solutions",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a network assessment",
      shortText: "Book an assessment",
      icon: "ArrowRight",
      bgButton: "bg-white",
      dark: false,
      href: FORM,
      hideUrl: true,
    },
  ],
  points: [
    { value: "{years}+", desc: "Years in the UAE" },
    { value: "{clients_formatted}+", desc: "UAE businesses served" },
    { value: "Right fit", desc: "Platforms matched to your sites" },
    { value: "End-to-end", desc: "Design to support" },
  ],
};

const issuesData = {
  title: "Are These Network Issues \n Affecting Your Business?",
  highlightLast: 3,
  cta: "Request a network review",
  href: FORM,
  hideUrl: true,
  items: [
    { id: "video-calls", text: "Video calls freeze when the office gets busy" },
    { id: "wifi-drops", text: "Wi-Fi drops as people move between rooms and floors" },
    { id: "single-line", text: "One failed internet line takes a whole branch offline" },
    { id: "shared-network", text: "Guests, staff and cameras share the same network" },
    { id: "slow-vpn", text: "Remote staff wait on a slow or unreliable VPN" },
    { id: "no-diagram", text: "Nobody has an up-to-date diagram of the network" },
  ],
};

// "What we do": photo beside one panel, the same pattern as Room Systems on /crisis-room-av-solutions (one room, no tabs).
// The panel's four cells use the room spec keys: wall = Wired, vc = Wireless, ctl = Site links, int = Monitoring.
const overviewData: RoomSystemsData = {
  tag: "What we do",
  heading: "We Turn Patchwork \n into a Planned Network",
  highlightLast: 4,
  subhead:
    "Business networks often grow in stages, with switches, access points and internet lines added as teams and sites expand. GS IT brings them into one design that is easier to manage and secure.",
  specLabels: { wall: "Wired", vc: "Wireless", ctl: "Site links", int: "Monitoring" },
  button: { text: "Discuss your network", href: FORM, enquiry: "consultation" },
  rooms: [
    {
      tab: "One network design",
      image: `${IMG}/network-switch-cabling.jpeg`,
      alt: "Engineer connecting a blue network cable to a switch port in a rack",
      who: "One network design",
      title: "Every Part Working Together",
      lead: "GS IT assesses what you have, keeps what still does its job and replaces what does not.",
      wall: "Switches and routers that move traffic",
      vc: "Wi-Fi your people and guests connect to",
      ctl: "Connections between offices, branches and remote staff",
      int: "Alerts on faults and performance issues",
    },
  ],
  note: {
    text: "Planning servers, storage or telephony as well? See our",
    link: { text: "IT infrastructure services", href: "/it-infrastructure" },
  },
};

const solutionsHead: Head = {
  tag: "Our network solutions",
  heading: "Networking Services \n Planned as One System",
  highlightLast: 4,
  subhead:
    "Our networking services suit a single office or several sites. Choose the full design or one service, and we review its effect on the wider network before making changes.",
};

const solutions: Choice[] = [
  {
    image: { src: `${IMG}/switching-and-routing.jpeg`, alt: "Network engineer working on a switch rack with patch cables", width: 426, height: 284 },
    title: "Switching & Routing",
    text: {
      text: "Managed switches and routers sized for your users, devices and floors.",
    },
    link: { text: "Switching and routing solutions", href: "/switching-and-routing-solutions" },
  },
  {
    image: { src: `${IMG}/business-wifi.jpeg`, alt: "Man using a phone and laptop on office Wi-Fi", width: 426, height: 284 },
    title: "Business Wi-Fi",
    text: {
      text: "Access points planned from a site survey for indoor and outdoor coverage.",
    },
    link: { text: "Wi-Fi solutions", href: "/wifi-solutions" },
    chips: [
      { text: "Managed Wi-Fi", href: "/managed-wifi-solutions-dubai" },
      { text: "Enterprise & campus", href: "/enterprise-wifi-solutions" },
      { text: "Hospitality", href: "/hospitality-wifi-solutions" },
    ],
  },
  {
    image: {
      src: `${IMG}/sd-wan-branch-connectivity.jpeg`,
      alt: "Network engineer monitoring UAE branch sites on an SD-WAN console",
      width: 951,
      height: 489,
    },
    title: "SD-WAN & Branch Connectivity",
    text: {
      text: "Multiple links managed as one, with traffic moved automatically if one fails.",
    },
    link: { text: "SD-WAN and branch connectivity", href: "/sd-wan-branch-connectivity-dubai" },
  },
  {
    image: { src: `${IMG}/vpn-remote-access.jpeg`, alt: "Employee working remotely on a laptop", width: 810, height: 553 },
    title: "VPN & Remote Access",
    text: {
      text: "Zero trust and VPN access for remote staff, plus encrypted site-to-site links.",
    },
    link: { text: "Secure remote access", href: "/secure-remote-access-dubai" },
  },
  {
    image: {
      src: `${IMG}/network-security-firewalls.jpeg`,
      alt: "Stack of Fortinet, Palo Alto Networks, Sophos and Cisco firewall appliances",
      width: 653,
      height: 435,
    },
    title: "Network Security",
    text: {
      text: "Firewalls and network segmentation that limit how far a threat can spread.",
    },
    link: { text: "Next-generation firewalls", href: "/next-generation-firewall" },
  },
  {
    image: { src: `${IMG}/network-monitoring.jpeg`, alt: "Engineer checking network equipment with a laptop", width: 426, height: 284 },
    title: "Monitoring & Optimization",
    text: {
      text: "Faults are flagged early, and priority goes to calls and key applications.",
    },
    link: { text: "24/7 IT monitoring and NOC", href: "/24-7-it-monitoring-noc-dubai" },
  },
];

// Band under the solution cards
const cablingBand: CtaBandData = {
  title: "Does your network cabling need an upgrade?",
  text: "Old or untested cabling can limit even new switches and access points. We check it during the assessment and can handle it as its own scope.",
  buttons: [{ text: "Structured cabling", href: "/structured-cabling-company", outline: true }],
};

const matchData: ServiceMatchData = {
  tag: "Where to start",
  heading: "Match the Problem \n to the Right Service",
  highlightLast: 4,
  rows: [
    {
      problem: "The office is slow, but the internet line tests fine",
      link: { text: "Switching and routing", href: "/switching-and-routing-solutions" },
      note: "The cause can be an overloaded switch or uplink, or one large network with no separation.",
    },
    {
      problem: "Coverage is patchy in meeting rooms, corners or outdoor areas",
      link: { text: "Wi-Fi solutions", href: "/wifi-solutions" },
      note: "Start with a survey. Adding access points without one can increase interference.",
    },
    {
      problem: "You run several branches, stores or warehouses",
      link: { text: "SD-WAN and branch connectivity", href: "/sd-wan-branch-connectivity-dubai" },
      note: "One policy covers all sites, with a backup link if the main line goes down.",
    },
    {
      problem: "You have one office and a growing remote team",
      link: { text: "VPN and remote access", href: "/secure-remote-access-dubai" },
      note: "A well-configured VPN suits this setup, and we can plan for SD-WAN as you open branches.",
    },
    {
      problem: "Your servers, storage or phone system need work too",
      link: { text: "IT infrastructure services", href: "/it-infrastructure" },
      note: "Plan them with the network, so everything is sized for the same users and sites.",
    },
  ],
};

// Gaps table: the "How GS IT fixes it" column sits on the raised navy panel (highlight: 1)
const gapsData: Omit<CompareGridProps, "className"> & { head: Head } = {
  head: {
    tag: "What your network needs",
    heading: "Common Network Gaps \n & How We Close Them",
    highlightLast: 5,
    subhead: "",
  },
  caption: "Area",
  label: "Common network gaps and how we close them",
  columns: [{ label: "What we often find" }, { label: "How GS IT fixes it" }],
  highlight: 1,
  rows: [
    {
      label: "Visibility",
      values: [{ text: "IT learns about a fault when users call" }, { text: "Central monitoring with alerts for links, switches and access points" }],
    },
    {
      label: "Segmentation",
      values: [{ text: "Departments and devices on one flat network" }, { text: "Separate VLANs, with access rules between them" }],
    },
    {
      label: "Resilience",
      values: [{ text: "One internet line and one core switch" }, { text: "Backup links and core switches where downtime costs the most, tested before handover" }],
    },
    {
      label: "Wi-Fi coverage",
      values: [{ text: "Access points added after complaints" }, { text: "Placement planned from a survey and coverage heatmap" }],
    },
    {
      label: "Traffic priority",
      values: [
        { text: "Calls compete with downloads and backups" },
        { text: "Quality of service rules that put voice, video and key applications first" },
      ],
    },
    {
      label: "Capacity",
      values: [{ text: "Ports and PoE capacity already used up" }, { text: "Switches sized for today's devices, with room for planned growth" }],
    },
    {
      label: "Documentation",
      values: [{ text: "Settings known only to a former supplier" }, { text: "Network diagram, IP plan and configuration backups handed to you" }],
    },
  ],
};

const processData: ProcedureDataType = {
  tag: "How we work",
  heading: "From Network Assessment \n to Ongoing Support",
  highlightLast: 3,
  subhead: "",
  data: [
    { title: "Assess", text: "We map your sites, equipment, links and problem areas, and list what can stay." },
    { title: "Design", text: "You get a topology, equipment list and written scope to approve." },
    { title: "Prepare", text: "We supply the hardware, then configure and test it before it reaches your live network." },
    { title: "Switch Over", text: "Critical changes happen in agreed maintenance windows, with a rollback plan." },
    { title: "Support", text: "We hand over the documents and can support you under an AMC or managed service." },
  ],
};

const brandsHead: Head = {
  tag: "Technology partners",
  heading: "Network Brands \n We Work With",
  highlightLast: 3,
  subhead: "We recommend a platform after the assessment, based on your sites, your existing equipment and who will manage it.",
};

// Logo files from the design, shown like the Trusted By strip (LogoSlider in Index.tsx). href: the brand's partner page
const brands: PartnerItem[] = [
  { src: `${IMG}/brands/logo-cisco.jpeg`, alt: "Cisco", href: "/cisco-partner-dubai" },
  { src: `${IMG}/brands/logo-fortinet.jpeg`, alt: "Fortinet", href: "/fortinet-partner-in-dubai" },
  { src: `${IMG}/brands/logo-hpe-aruba-networking.jpeg`, alt: "HPE Aruba Networking" },
  { src: `${IMG}/brands/logo-huawei.jpeg`, alt: "Huawei", href: "/huawei-partner-dubai" },
  { src: `${IMG}/brands/logo-omada-tp-link.jpeg`, alt: "Omada by TP-Link" },
  { src: `${IMG}/brands/logo-palo-alto-networks.jpeg`, alt: "Palo Alto Networks", href: "/palo-alto-networks-partner-dubai" },
  { src: `${IMG}/brands/logo-sophos.jpeg`, alt: "Sophos", href: "/sophos-partner-dubai" },
  { src: `${IMG}/brands/logo-ubiquiti-unifi.jpeg`, alt: "Ubiquiti UniFi", href: "/ubiquiti-partner-dubai" },
];

const whyData: ServicesDataType = {
  tag: "Why GS IT",
  heading: "A Network Solutions Provider, \n Accountable Throughout",
  highlightLast: 2,
  subhead: "",
  data: [
    {
      title: "One Partner Across Your Network",
      description: "Switching, Wi-Fi, WAN and firewall specialists work through one point of contact, keeping responsibility clear.",
    },
    {
      title: "The Right Platform for the Job",
      description: "We compare suitable vendors and explain the trade-offs, so you can make an informed choice.",
    },
    {
      title: "Complete Handover Records",
      description: "Diagrams, configurations and test results are yours to keep, whichever provider supports the network next.",
    },
    {
      title: "Remote Support After Go-Live",
      description: "Under an IT AMC, remote response begins within 0–10 minutes on all priorities, during plan coverage hours.",
      links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
    },
  ],
};

const reviewsHeader = {
  tag: "Client reviews",
  heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
  highlightLast: 3,
};

const relatedServicesData: RelatedServicesData = {
  tag: "Related services",
  heading: "More Ways to Strengthen \n Your IT Environment",
  highlightLast: 3,
  subhead: "Extend your network project with services that keep wider business systems reliable and well managed.",
  data: [
    {
      title: "Server & Storage",
      description: "Keep business data available to users across the network.",
      href: "/server-and-storage",
    },
    {
      title: "IP Phone Solutions",
      description: "Bring office and branch calls onto the same network.",
      href: "/ip-telephone-solutions-dubai",
    },
    {
      title: "Managed IT Services",
      description: "Hand over daily IT operations for one fixed monthly fee.",
      href: "/managed-it-services-dubai",
    },
    {
      title: "IT AMC Services",
      description: "Get planned maintenance and remote support under an SLA.",
      href: "/it-amc-dubai",
    },
  ],
};

const faqHeader = {
  tag: "FAQs",
  heading: "Common Queries \n on Network Solutions",
  highlightLast: 3,
};

// Also the FAQPage schema (seo.ts builds it from this list)
const faqData = [
  {
    question: "What do network solutions include?",
    answer:
      "Network solutions cover the equipment and services that connect your people, devices and sites: switching, routing, Wi-Fi, SD-WAN, VPN, network security and monitoring. GS IT can deliver the complete network or a single service.",
  },
  {
    question: "Do you handle enterprise networking?",
    answer:
      "Yes. For larger organizations, enterprise networking covers several floors, campuses or branches, with core and access switching, segmentation, backup links and central management. We assess first, then design, as we do for a single office.",
  },
  {
    question: "How is this different from IT infrastructure services?",
    answer:
      "Network solutions deal with connectivity. IT infrastructure is wider and also includes cabling, servers, storage and business telephony. If you are also replacing servers, storage or phones, start with our IT infrastructure services.",
    links: [{ text: "IT infrastructure services", href: "/it-infrastructure" }],
  },
  {
    question: "Can you upgrade our network without taking us offline?",
    answer:
      "In most cases, disruption can be kept to planned times that suit your business. New equipment is configured and tested first, then connected outside your busy hours. If a short outage is unavoidable, you will know when and for how long before we start.",
  },
  {
    question: "How long does a network project take?",
    answer:
      "It depends on the number of sites, the equipment lead time and whether cabling is needed. You receive a schedule with milestones and testing dates before work begins.",
  },
  {
    question: "What affects the cost of a business network?",
    answer:
      "The main factors are the number of users, floors and sites, the level of redundancy you need, the platform and its licenses, and how much existing equipment can stay. We quote against a written scope after the assessment.",
  },
  {
    question: "Does a single Dubai office need SD-WAN?",
    answer:
      "Often not. SD-WAN earns its cost when you have several sites or depend heavily on cloud applications over more than one link. For a single office with remote staff, a good firewall and VPN may be enough.",
  },
  {
    question: "How do you size switches for a growing team?",
    answer:
      "We count current devices, then plan for the growth you expect. Port numbers are only part of it. Uplink speed and PoE (Power over Ethernet) capacity for phones, cameras and access points also need room to grow.",
  },
  {
    question: "Can you work with our existing network equipment?",
    answer:
      "Yes, where it is still supported by the manufacturer and suits the new design. The assessment identifies equipment to keep, reconfigure or replace.",
  },
  {
    question: "Do you support the network after installation?",
    answer:
      "Yes. You can add an IT AMC for scheduled checks and fault response, or a managed service if you want GS IT to run the network day to day. Response times are set out in the SLA.",
  },
  {
    question: "How do I choose a network solution provider in Dubai?",
    answer:
      "Ask who will do the work, which vendors they support, what response times the SLA sets and which documents you keep at handover. A good provider assesses your current network before quoting for new hardware.",
  },
];

// Closing enquiry: same layout, fields and handler as the form on /switching-and-routing-solutions (photo layout,
// one form type). Without contact buttons the shared "Prefer to talk first? Call … or email …" line shows, as in the design.
const ctaData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Find Out What \n Your Network Needs",
  highlightLast: 3,
  intro:
    "Tell us about your sites and what is slowing you down. We will assess the network and recommend what to keep, fix or replace.",
  steps: [
    { title: "We review your network", text: "An engineer looks at your sites, equipment and links." },
    { title: "We set the priorities", text: "You see which fixes come first and where new equipment is needed." },
    { title: "You get a written scope", text: "The work and the quote are clear before anything starts." },
  ],
  note: "",
  image: `${IMG}/network-assessment-background.jpeg`,
  legend: "",
  tabs: [
    {
      value: "consultation",
      label: "Request a Network Assessment",
      title: "Request a Network Assessment",
      pickName: "Request a Network Assessment",
      doneName: "consultation",
    },
  ],
  fields: [
    {
      name: "service",
      label: "What do you need?",
      type: "select",
      show: ["consultation"],
      full: true,
      empty: "Select an option",
      options: [
        "Full network design",
        "Switching or routing",
        "Business Wi-Fi",
        "SD-WAN or branch links",
        "VPN or remote access",
        "Network security",
        "Monitoring or support",
        "Not sure yet",
      ],
    },
  ],
  formSub: "Fields marked * are required.",
  detailsTitle: "Your details",
  messageLabel: "Tell us about your network",
  messagePlaceholder: "One office and two warehouses, about 80 users. Wi-Fi drops in the warehouses.",
  page: "network-solutions",
  formKey: "cyber_service_enquiry",
  hidden: { product_page: "Network Solutions" },
  endpoint: "/api/lets-talk",
  submitText: "Submit request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thanks for your request.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const data = fillPortfolio({
  bannerData,
  issuesData,
  overviewData,
  solutionsHead,
  solutions,
  cablingBand,
  matchData,
  gapsData,
  processData,
  brandsHead,
  brands,
  whyData,
  reviewsHeader,
  relatedServicesData,
  faqHeader,
  faqData,
  ctaData,
});
