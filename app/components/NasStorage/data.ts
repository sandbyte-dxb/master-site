import { portfolioFormatted } from "@/app/components/common/data";
 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "NAS Storage Solutions · Dubai & UAE · Since 2013",
  heading: "High-Speed, Secure \n Data Access via NAS in Dubai",
  highlightLast: 6,
  description: "Store, share and back up business files on your own network with NAS storage solutions configured and supported by GS IT across the UAE.",
  backgroundImage: "/assets/images/nas-storage/banner.jpeg",
  backgroundImageAlt: "Rows of server racks in a bright, clean data center aisle", // one alt for every screen, also on the share image
  mobbanner: "/assets/images/nas-storage/mobbanner-v2.jpeg", 
  points:[
   { value: `${portfolioData.years}+`, desc:"Years deploying tech in the UAE"},
   { value:`${portfolioFormatted.clients}+`, desc:"Clients from SMEs to enterprises"},
   { value:'24/7', desc:"Monitoring option for NAS systems"},
   { value:"Multi-brand", desc:"Synology, QNAP and other NAS systems"}
  ],
  buttons: [
    {
      text: "See NAS storage solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#storage-systems", // the "Storage Systems We Supply & Deploy" section (id set in Index.tsx)
      hideUrl: true,
    } ,
    {
      text: "Get your NAS consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    } 
  ],
};   
export const overviewData = {
    backgroundImage: "/assets/images/nas-storage/main.jpeg", 
  mobbanner: "/assets/images/nas-storage/mobmain.jpeg", 
  tag: "Overview",
  heading: "Enterprise NAS Solutions for \n Critical Data Storage ",
  highlightLast: 3,
  description: [`As NAS storage providers in Dubai, GS IT supplies and deploys NAS (Network Attached Storage) solutions for businesses that need a reliable central location to store, access, and protect their data. We size and configure every system to match the actual usage requirements, providing NAS solutions for small businesses to enterprises.`,
   `From RAID configuration and network integration to user access controls and scheduled backups, our team handles every layer of the NAS storage installation and stays available for support once you are live. We supply and support Synology and QNAP NAS systems, along with other leading brands.`]
 
};  
export const servicesData = {
  tag: "Our NAS Storage Solutions ",
  heading: "Storage Systems \n We Supply & Deploy",
  highlightLast: 4,
  subhead: "GS IT supplies NAS systems for single offices and multi-site organizations, matched to capacity, performance and backup needs.",
 servicesData: [
  {
    icon: "Building2",
    title: "Enterprise NAS",
    description: "High-capacity storage with built-in redundancy for large teams and departments.",
    href: "#",
    featured: true,
  },
  {
    icon: "Building",
    title: "SMB & Midmarket NAS",
    description: "Compact systems that give smaller teams shared file access with simple administration.",
    href: "#",
    featured: true,
  },
  {
    icon: '<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M13 6.500 9 12.500h6L11 18.500M7 5.500h.01M17 5.500h.01"/>',
    title: "All-Flash NAS",
    description: "SSD-based storage that gives virtual machines and databases faster response times.",
    href: "#",
    featured: true,
  },
  {
    icon: "Cloudy",
    title: "Cloud NAS (Hybrid)",
    description: "Fast local file access combined with automated cloud backups for off-site recovery.",
    href: "#",
    featured: true,
  },
  {
    icon: "Server",
    title: "NAS Backup Solutions",
    description: "Scheduled backups copy data from workstations, servers and cloud apps to your NAS.",
    href: "#",
    featured: true,
  },
  {
    icon: "SquareSquare",
    title: "NAS for Virtualization",
    description: "Central storage for virtual machines, connected to your existing servers over iSCSI or NFS.",
    href: "#",
    featured: true,
  },
  {
    icon: "ArchiveRestore",
    title: "Data Archiving Storage",
    description: "Retain searchable compliance records long-term without cluttering daily production systems.",
    href: "#",
    featured: true,
  },
  {
    icon: "MonitorPlay",
    title: "Surveillance NAS",
    description: "A NAS sized for your camera count handles multiple incoming security video streams reliably.",
    href: "#",
    featured: true,
  },
  {
    icon: "ShieldCheck",
    title: "Managed NAS Support",
    description: "Proactive monitoring, firmware maintenance, and on-site assistance via an expert AMC plan.",
    href: "#",
    featured: true,
  },
],
}; 
 
 
export const makingswichData = {
  tag: "STORAGE COMPARISON  ",
  heading: "NAS or Cloud Storage: \n Key Differences to Consider",
  highlightLast: 4,  
  subhead: "NAS suits fast local access, while cloud storage suits remote teams. Many businesses combine both in a hybrid setup.",
  headers: {
  scenario: "Factor",
  without: "Cloud Storage Only",
  with: "On-Premises NAS",
},
table: [
  {
    scenario: "Primary Use",
    without: "Off-site storage and remote access via internet",
    with: "File sharing across users and departments",
  },
  {
    scenario: "Setup Complexity",
    without: "Low. No on-premises hardware required",
    with: "Low to moderate. Connects directly to existing LAN",
  },
  {
    scenario: "Ongoing Cost",
    without: "Monthly subscription that grows with data volume. Some platforms also charge for data downloads",
    with: "Hardware is purchased upfront. Ongoing costs include power, drive replacements and any AMC you choose",
  },
  {
    scenario: "Scalability",
    without: "Virtually unlimited. Scale immediately with no hardware lead time",
    with: "Add drives or expansion shelves. Physical limits apply and require planning ahead",
  },
  {
    scenario: "Offline Access",
    without: "Limited to files already synced to a device",
    with: "Fully accessible on your local network even if the internet is down",
  },
  {
    scenario: "Performance",
    without: "Dependent on internet bandwidth and latency",
    with: "Good for file access. All-SSD NAS handles high throughput",
  },
  {
    scenario: "Data Sovereignty",
    without: "Data resides in provider data centers. Region varies by service and plan",
    with: "Data stays on your premises unless you add cloud backup. You control where it is physically stored",
  },
  {
    scenario: "Best For",
    without: "Distributed teams requiring remote access, off-site backup copies, and long-term archiving of rarely retrieved data",
    with: "SMBs and enterprise teams requiring fast, shared access to high-volume data for their daily workflows",
  },
],
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Our Technology \n Partners",
  highlightLast: 1, 
}
  export const partnerslogoData= [
  { src: "/assets/images/nas-storage/partner1.svg", alt: "QNAP" },
  { src: "/assets/images/nas-storage/partner2.svg", alt: "Synology" },
  { src: "/assets/images/nas-storage/partner4.svg", alt: "NetApp" },
  { src: "/assets/images/nas-storage/partner5.svg", alt: "Hewlett Packard Enterprise" },
  { src: "/assets/images/nas-storage/partner6.svg", alt: "Dell Technologies" },  
]  ; 
 
 export const RaidLevelsData = {
  tag: "Storage Architecture",
  heading: "Choosing the Right \n RAID Level for Your Business",
  highlightLast: 5,
  subhead:
    "RAID configuration determines how your NAS balances storage capacity against data redundancy. GS IT selects the right level for each deployment.",
  items: [
    {
      badge: "RAID 0",
      title: "Maximum Speed Storage",
      description: "Fast access, but one drive failure loses all data. Avoid for critical files.",
    },
    {
      badge: "RAID 1",
      title: "Twin-Drive Mirror",
      description: "Every file mirrors onto a secondary drive, cutting your total capacity in half.",
    },
    {
      badge: "RAID 5",
      title: "Balanced Capacity & Protection",
      description: "Spreads parity data across drives, which keeps files available if one drive fails.",
    },
    {
      badge: "RAID 6",
      title: "Double-Failure Protection",
      description: "Keeps data available after two drive failures, which suits larger storage pools.",
    },
  ],
};
 
 

export const relatedServicesData = {
  tag: "Related Services",
  heading: "Strengthen the Systems \n Around Your NAS Storage",
  highlightLast: 4,
  subhead: "Other GS IT services can support your storage setup as business needs change.",
  data: [
    {
      title: "Server & Storage Solutions",
      description: "Servers and storage sized to workload.",
      href: "/server-and-storage",
    },
    {
      title: "Backup as a Service",
      description: "Managed off-site copies of your data.",
      href: "/backup-as-a-service",
    },
    {
      title: "Switching & Routing",
      description: "Reliable network access to shared files.",
      href: "/switching-and-routing-solutions",
    },
  ],
};

export const recomData = {
    backgroundImage: "/assets/images/nas-storage/ctabanner.jpeg",
    backgroundImageAlt: "IT engineer holding a tablet in a data center with server racks",
  mobbanner: "/assets/images/nas-storage/mobcta-v2.jpeg", 
  tag: "Get Started",
  heading: "Centralize Business Files \n Securely with NAS in Dubai",
  highlightLast: 8,
  description: "Connect with us to assess your current environment and recommend a storage configuration that fits your team's size and workload.",

  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
}; 
export const whychooseData = {
 tag: "Why Choose Us",
  heading: "The NAS Storage \n Expertise Your Business Needs",
  highlightLast: 4,
  subhead:`With ${portfolioData.years}+ years of experience in the UAE, GS IT brings certified engineers, authorized sourcing and ongoing maintenance to your NAS storage.`,
items: [
  {
    type: "01",
    image: "",
    icon: "",
    title: "Authorized UAE \n Procurement",
    description: "Hardware is sourced through official distribution channels and backed by vendor warranties.",
    href: "",
  },
  {
    type: "02",
    image: "",
    icon: "",
    title: "Certified NAS Experts",
    description: "Engineers with brand-specific training configure your NAS for performance and data protection.",
    href: "",
  },
  {
    type: "03",
    image: "",
    icon: "",
    title: "Customized \n Performance Profiles",
    description: "RAID levels and disk types are customized around your team's real operational workloads.",
    href: "",
  },
  {
    type: "04",
    image: "",
    icon: "",
    title: "Complete As-Built \n Handovers",
    description: "Your IT staff receives documentation on network settings, permissions and backups.",
    href: "",
  },
  {
    type: "05",
    image: "",
    icon: "",
    title: "Simplified Storage \n Control",
    description: "Manage storage, users and alerts through a central web dashboard or a mobile app.",
    href: "",
  },
  {
    type: "06",
    image: "",
    icon: "",
    title: "Security-First NAS \n Deployment",
    description: "Data encryption, firewalls, and strict user access privileges are integrated from the start.",
    href: "",
  },
],
}; 
export const grayboxData = {
 tag: "What NAS Delivers",
  heading: "Why Businesses \n Deploy NAS Solutions",
  highlightLast: 3,
  subhead:"Companies that use dedicated NAS in Dubai can bring files from scattered drives into one shared system that is easier to access, manage and back up.",
items: [
  {
    type: "01",
    image: "",
    icon: "",
    title: "Unified \n Business Storage",
    description: "Teams work from one central file location, which reduces duplicate and outdated copies.",
    href: "",
  },
  {
    type: "02",
    image: "",
    icon: "",
    title: "No Monthly \n Storage Fees",
    description: "Own your storage, with running costs for power, replacement drives and an optional AMC.",
    href: "",
  }, 
  {
    type: "03",
    image: "",
    icon: "",
    title: "On-Premises \n Data Privacy",
    description: "Keep sensitive files on your premises to support your data-protection obligations.",
    href: "",
  },
  {
    type: "04",
    image: "",
    icon: "",
    title: "Scalable \n Storage Space",
    description: "Add drives or an expansion unit as data grows, within the limits of your NAS model.",
    href: "",
  },
  {
    type: "05",
    image: "",
    icon: "",
    title: "Automated Backup Protection",
    description: "Scheduled backups and snapshots run automatically, with alerts sent for failed jobs.",
    href: "",
  },
  {
    type: "06",
    image: "",
    icon: "",
    title: "High-Speed \n Local Access",
    description: "Large shared files usually open faster over the office network than from cloud storage.",
    href: "",
  },
],
}; 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on \n NAS Storage Solutions",
  highlightLast: 3,
 faqData: [
  {
    question: "What are NAS storage solutions and how do they differ from a regular external hard drive?",
    answer: "A NAS device is a dedicated storage server that connects to your business network and is accessible to multiple users simultaneously. An external hard drive connects only to a single computer via USB, while a NAS enables shared, always-on access to data for everyone on the network without tying storage to one machine.",
  },
  {
    question: "Is NAS storage secure enough for sensitive business data?",
    answer: "Enterprise NAS storage solutions support drive-level encryption, folder-level access permissions, two-factor authentication, and network-level isolation from guest traffic. GS IT, as an experienced NAS storage provider, configures these security layers during deployment so access to sensitive data is restricted to authorized users.",
  },
  {
    question: "What happens to my data if a drive inside the NAS fails?",
    answer: "If the NAS is configured with a redundant RAID level such as RAID 5 or RAID 6, a failed drive does not cause data loss. The system continues operating while the failed drive is replaced. Data is rebuilt automatically onto the new drive once it is installed. RAID does not protect against accidental deletion or ransomware, which is why we also recommend a separate backup.",
  },
  {
    question: "Can a NAS device be accessed by staff working remotely?",
    answer: "Yes. GS IT configures secure remote access to the NAS, enabling only authorized users to reach files from outside the office. This is set up with appropriate authentication controls to reduce the risk of exposing your internal network.",
  },
  {
    question: "What is the difference between NAS and SAN storage?",
    answer: "NAS solutions mainly provide file-based storage accessed over a standard network connection, although many models also support iSCSI block storage. SAN provides block-level storage over a dedicated high-speed fabric and is designed for databases and applications that require very high IOPS. NAS is the more practical and cost-effective choice for most UAE business environments.",
    links: [{ text: "SAN", href: "/server-and-storage" }],
  },
  {
    question: "Can NAS be used as a backup target for servers and workstations?",
    answer: "Yes. NAS is widely used as a local backup destination for workstations, physical servers, and virtual machines. GS IT delivers NAS storage backup solutions with automated schedules, which reduces manual work for your team. Our team carefully verifies that each NAS storage backup solution works before the project is handed over.",
    links: [{ text: "virtual machines", href: "/virtualization" }],
  },
  {
    question: "How long does a NAS installation take for a small to mid-size business?",
    answer: "A straightforward single-site NAS installation typically takes one to three business days from hardware arrival to go-live. This covers physical installation, RAID setup, network integration, user provisioning, and backup configuration. Migrating a large volume of existing data can extend this timeline. GS IT provides a project timeline after the initial assessment, so you know the schedule in advance.",
  },
  {
    question: "Can my existing NAS be upgraded rather than replaced?",
    answer: "In many cases, existing NAS units can be expanded by adding larger drives or connecting an expansion unit rather than replacing the system entirely. GS IT assesses the current hardware during the scoping phase and recommends an upgrade path if the existing system is capable of meeting the target capacity and performance requirements.",
  },
  {
    question: "Does GS IT offer support after the NAS system is installed?",
    answer: "Yes. GS IT provides annual maintenance contracts for NAS in Dubai and the UAE covering firmware updates, access control changes, capacity reviews, and on-site fault response. Support is available from engineers based in Dubai who can attend sites when remote troubleshooting is not sufficient to resolve an issue.",
    links: [{ text: "annual maintenance contracts", href: "/it-amc-dubai" }],
  },
  {
    question: "Do you provide NAS solutions for home use or only for businesses?",
    answer: "GS IT provides NAS solutions for home, villas, and residential buildings across the UAE. Home NAS setups focus on media storage and private file access across household devices. NAS solutions for enterprise go further with multi-user access controls and RAID redundancy built around a business network.",
  },
],
};

 export const howweworkData = {
  tag: "How We Work",
  heading: "Our End-to-End \n NAS Deployment Process",
  highlightLast: 3,
  subhead:
    "Our NAS storage installation is clearly structured so businesses know what to expect at every stage before work begins on site.",
  data: [
  {
    number: "01",
    title: "Requirements Assessment",
    description: "We audit user counts, access patterns, and compliance rules.",
  },
  {
    number: "02",
    title: "Storage Design & Sizing",
    description: "Architects map out drive capacity, network links, and RAID levels.",
  },
  {
    number: "03",
    title: "Hardware Procurement",
    description: "We order the approved hardware through UAE distributors and confirm delivery dates.",
  },
  {
    number: "04",
    title: "Installation & Configuration",
    description: "Engineers set up RAID, network access and backups, and migrate your existing data.",
  },
  {
    number: "05", 
    title: "Handover & Support",
    description: "Your IT team receives documentation and training, with maintenance available under an AMC.",
  }, 
],
  };

 

 