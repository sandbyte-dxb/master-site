// Technology partners page: copy and partner directory, from the handoff (gsit-technology-partners-pages-handoff). The SEO is in ./seo.ts

export interface Partner {
  name: string;
  description: string;
  status?: string; // partner status shown in the dialog, e.g. "Gold Partner"
  categories: number[]; // indexes into partnerCategories (first one = main category)
  logo: string;
  square?: boolean; // squarer logo: shown taller
  href?: string; // the brand's page on this site; omitted when there is no page yet
  keywords?: string; // extra search words
}

// index 0 is "All partners"
export const partnerCategories = ["All partners", "Cybersecurity", "Cloud & AI", "IT Infrastructure", "AV & Workplace"];

// what to share when enquiring, by category
export const partnerAsk = [
  "",
  "Tell us how many users, devices and sites you need to protect.",
  "Share your current subscriptions, user count and migration plans.",
  "Share your office locations, device count and existing hardware.",
  "Share your room dimensions, seating capacity and conferencing platform.",
];

// A to Z
export const partners: Partner[] = [
  {
    name: "Absen",
    description: "LED video walls and fine-pitch LED displays.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/absen.webp",
    href: "/absen-partner-dubai",
  },
  {
    name: "Acronis",
    description: "Cloud backup, recovery and endpoint protection.",
    status: "Gold Service Provider",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/acronis.webp",
    href: "/acronis-partner-dubai",
  },
  {
    name: "AVer",
    description: "PTZ cameras, video bars and ceiling speakerphones.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/aver.webp",
    href: "/aver-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Barco",
    description: "ClickShare wireless presentation and conferencing.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/barco.webp",
    href: "/barco-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Biamp",
    description: "Networked audio processing and conferencing.",
    status: "Authorized Dealer",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/biamp.webp",
    href: "/biamp-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Bose Professional",
    description: "Installed loudspeakers and amplifiers.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/bose-professional.webp",
    square: true,
    href: "/bose-professional-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Cisco",
    description: "Switches, routers, Wi-Fi, firewalls, IP phones and video conferencing.",
    categories: [3, 1, 4],
    logo: "/assets/images/technology-partners/logos/cisco.webp",
    href: "/cisco-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Clevertouch",
    description: "Interactive touchscreens for meeting rooms and classrooms.",
    status: "Authorized Partner",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/clevertouch.webp",
    href: "/clevertouch-partner-dubai",
  },
  {
    name: "Crestron",
    description: "Room control, wireless presentation and AV-over-IP.",
    status: "Certified Integrated Partner",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/crestron.webp",
    href: "/crestron-partner-dubai",
    keywords: "audio",
  },
  {
    name: "CrowdStrike",
    description: "Falcon endpoint protection, cloud security and threat detection.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/crowdstrike.webp",
    href: "/crowdstrike-partner-dubai",
  },
  {
    name: "ESET",
    description: "Lightweight endpoint security across different devices.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/eset.webp",
    href: "/eset-partner-dubai",
  },
  {
    name: "Extron",
    description: "AV signal switching, distribution and control.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/extron.webp",
    href: "/extron-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Fortinet",
    description: "FortiGate firewalls, FortiSwitch and FortiAP Wi-Fi.",
    status: "Authorized Partner",
    categories: [1, 3],
    logo: "/assets/images/technology-partners/logos/fortinet.webp",
    href: "/fortinet-partner-in-dubai",
  },
  {
    name: "HP Poly",
    description: "Video bars, room kits and desk phones.",
    categories: [4, 3],
    logo: "/assets/images/technology-partners/logos/hp-poly.webp",
    href: "/poly-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Huawei",
    description: "Firewalls, enterprise networking, storage and meeting room displays.",
    status: "Authorized Enterprise Partner",
    categories: [3, 1, 4],
    logo: "/assets/images/technology-partners/logos/huawei.webp",
    href: "/huawei-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Jabra",
    description: "PanaCast video bars for meeting rooms.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/jabra.webp",
    href: "/jabra-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "JBL",
    description: "Installed speakers, PA and amplification.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/jbl.webp",
    square: true,
    href: "/jbl-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Logitech",
    description: "Room video kits for Microsoft Teams and Zoom.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/logitech.webp",
    href: "/logitech-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "MAXHUB",
    description: "Interactive displays and all-in-one meeting boards.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/maxhub.webp",
    href: "/maxhub-partner-dubai",
  },
  {
    name: "Microsoft",
    description: "Microsoft 365, Teams, Azure, Copilot, Defender, Entra and Intune.",
    status: "Solutions Partner: Modern Work, Security",
    categories: [2, 1, 3, 4],
    logo: "/assets/images/technology-partners/logos/microsoft.webp",
    href: "/microsoft-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Mimecast",
    description: "Email security, continuity and archiving.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/mimecast.webp",
    href: "/mimecast-partner-dubai",
  },
  {
    name: "Neat",
    description: "All-in-one video devices for Teams, Zoom and Google Meet.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/neat.webp",
    href: "/neat-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "OneScreen",
    description: "Interactive displays and LED video walls.",
    categories: [4],
     href: "/onescreen-partner-dubai",
    logo: "/assets/images/technology-partners/logos/onescreen.webp",
  },
  {
    name: "Palo Alto Networks",
    description: "Next-generation firewalls and cloud security.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/palo-alto-networks.webp",
    href: "/palo-alto-networks-partner-dubai",
  },
  {
    name: "QNAP",
    description: "NAS, cloud storage and immutable backups.",
    categories: [3, 2, 1],
    logo: "/assets/images/technology-partners/logos/qnap.webp",
    href: "/qnap-partner-dubai",
  },
  {
    name: "QSC",
    description: "Q-SYS audio, video and control platform.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/qsc.webp",
    href: "/qsc-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Safetica",
    description: "Data loss prevention and insider risk control.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/safetica.webp",
    href: "/safetica-partner-dubai",
  },
  {
    name: "Sennheiser",
    description: "TeamConnect ceiling and wireless microphones.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/sennheiser.webp",
    href: "/sennheiser-partner-dubai",
    keywords: "audio",
  },
  {
    name: "SentinelOne",
    description: "Endpoint and cloud protection with automated response.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/sentinelone.webp",
    href: "/sentinelone-partner-dubai",
  },
  {
    name: "Shure",
    description: "Ceiling array and wireless microphones.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/shure.webp",
    href: "/shure-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Sophos",
    description: "Firewalls, endpoint and email security, Wi-Fi and switches.",
    status: "Gold Partner",
    categories: [1, 3],
    logo: "/assets/images/technology-partners/logos/sophos.webp",
    href: "/sophos-partner-dubai",
  },
  {
    name: "Synology",
    description: "NAS storage, backup and recovery.",
    categories: [3, 1],
    logo: "/assets/images/technology-partners/logos/synology.webp",
    href: "/synology-partner-dubai",
  },
  {
    name: "Ubiquiti",
    description: "UniFi switches, Wi-Fi and gateways with firewall protection.",
    categories: [3, 1],
    logo: "/assets/images/technology-partners/logos/ubiquiti.webp",
    square: true,
    href: "/ubiquiti-partner-dubai",
  },
  {
    name: "Veeam",
    description: "Backup and recovery for servers, cloud workloads and Microsoft 365.",
    categories: [1, 2, 3],
    logo: "/assets/images/technology-partners/logos/veeam.webp",
    href: "/veeam-partner-dubai",
  },
  {
    name: "Yamaha",
    description: "Professional mixers, processors and conferencing audio.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/yamaha.webp",
    href: "/yamaha-audio-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Yealink",
    description: "Video bars, room systems and IP phones.",
    status: "Gold Video Conferencing Partner",
    categories: [4, 3],
    logo: "/assets/images/technology-partners/logos/yealink.webp",
    href: "/yealink-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Yeastar",
    description: "IP phone systems, chat and video meetings.",
    categories: [3, 4],
    logo: "/assets/images/technology-partners/logos/yeastar.webp",
    href: "/yeastar-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
];

const IMG = "/assets/images/technology-partners";

export const technologyPartnersPage = {
  slug: "technology-partners",
  hero: {

    tag: "Brands GS IT Works With",
    heading: "Technology Partners in Dubai",
    highlightLast: 3,
    description:
      "GS IT helps you choose technology that fits your existing systems, with installation and support for businesses across the UAE.",
    image: `${IMG}/cover.webp`,
    mobileImage: `${IMG}/cover-900.webp`,
    imageAlt: "Stacked blue and clear glass cubes on a light blue background",
    buttons: [
      { text: "Explore partners", href: "#directory", hideUrl: true },
      { text: "Talk to an expert", href: "/contact-it-services-dubai", outline: true },
    ],
  },
  directory: {
    head: { tag: "Browse by Brand", heading: "Partner Directory", highlightLast: 1 },
    searchLabel: "Search by brand or product",
    noResults: "No matching partners. Try another brand or product.",
    initial: 8, // cards shown under "All partners" before "View all partners"
  },
  faq: {
    head: {
      tag: "FAQ",
      heading: "Choosing the Right Brand",
      highlightLast: 2,
    },
    items: [
      {
        question: "Can I combine products from different brands?",
        answer:
          "Yes. For example, when planning a meeting room, we check that the camera, microphones and displays work with your conferencing platform and network before recommending a setup.",
        links: [{ text: "a meeting room", href: "/meeting-room-solutions" }],
      },
      {
        question: "Is GS IT an authorized partner for every brand?",
        answer:
          "Not for every brand, as partner status varies by manufacturer. Where we hold a formal status, it is listed on that brand’s page, and we can share current documentation if your tender requires a specific authorization.",
      },
      {
        question: "What should I compare beyond the purchase price?",
        answer:
          "Compare licensing renewals, installation, training, warranty terms and ongoing support over the full period you expect to use the system. A complete breakdown gives a clearer picture than the purchase price alone.",
      },
      {
        question: "Can GS IT support equipment I already own?",
        answer:
          "Yes, in most cases. Share your models, locations and warranty details, and we will confirm the coverage and response times available under our IT maintenance contracts.",
        links: [{ text: "IT maintenance contracts", href: "/it-amc-dubai" }],
      },
      {
        question: "What if the brand I need is not in the directory?",
        answer:
          "Send us the product name and model, and we will check whether we can supply it. If a listed brand meets the same need, our engineers will explain how the two compare.",
      },
      {
        question: "Do products supplied by GS IT include a warranty?",
        answer:
          "Equipment we supply carries the manufacturer’s warranty, and the coverage period varies by brand and model. The terms are written into your agreement, along with any warranty on our installation.",
      },
      {
        question: "Can GS IT manage license and subscription renewals?",
        answer:
          "Yes. We handle renewals for software licenses and security subscriptions from many of the brands we supply. Before a term ends, we can also review your user numbers and features to confirm that the plan still suits your business.",
      },
      {
        question: "Will I need to replace existing equipment to add a new brand?",
        answer:
          "Existing equipment can often stay in place. Our engineers check its compatibility, condition and remaining manufacturer support, and recommend a replacement only where it would limit the new system.",
      },
    ],
  },
  contact: {
    image: `${IMG}/contact.webp`,
    tag: "Get in Touch",
    heading: "Invest in Technology\n That Fits Your Business",
    highlightLast: 4,
    description: "Share your requirements or a shortlist of brands, and our engineers will recommend a suitable setup.",
    button: { text: "Request a consultation", href: "/contact-it-services-dubai" },
  },
};
