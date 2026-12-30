// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Server & Storage Solutions · Dubai & UAE · Since 2013",
  heading: "Secure Server & Storage \n Infrastructure in the UAE",
  highlightLast: 4,
  description: "Keep your applications running and your data within reach with server and storage solutions from GS IT, sized to your workload and supported across the UAE.",
  backgroundImage: "/assets/images/server-and-storage/banner.jpeg", 
  backgroundImageAlt: "Rows of server racks in a data center aisle",
  mobbanner: "/assets/images/server-and-storage/18.jpg", 
  points:[
   { value: `${portfolioData.years}+`, desc:"Years in UAE IT infrastructure"},
   { value:"Certified", desc:"Server & storage expertise"},
   { value:"NAS & SAN", desc:"Storage systems supplied and installed"},
   { value:"AMC", desc:"Post-deployment support"}
  ],
  buttons: [
    {
      text: "Explore server options",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#server-options",
      hideUrl: true,
    } ,
    {
      text: "Talk to server experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    } 
  ],
};   
export const overviewData = {
    backgroundImage: "/assets/images/server-and-storage/main.jpeg", 
  mobbanner: "/assets/images/server-and-storage/mobmain.jpeg", 
  tag: "Overview",
  heading: "Reliable Data Foundations \n for Modern Businesses ",
  highlightLast: 3,
  description: [
    "GS IT provides dedicated server installation for core applications and enterprise server storage for multi-site environments, with one point of contact throughout.",
    "Our certified engineers deliver small business server solutions and dedicated server services for enterprise workloads in Dubai and the wider UAE. They begin by assessing your workload to recommend the right hardware, and stay involved through supply, on-site installation and network integration. Once the system is in use, ongoing support is available under an AMC.",
  ]
 
};  
export const servicesData = {
  tag: "WHAT WE OFFER ",
  heading: "Server & Storage \n Setups Built to Your Needs",
  highlightLast: 5,
  subhead: "Our server and storage services cover new deployments, upgrades and ongoing care, planned around your daily operations.",
  servicesData: [
  {
    icon: "HardDriveDownload",
    title: "Server Procurement & Installation",
    description: "Hardware from authorized channels, with the operating system configured on-site.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/serverplus.svg",
    title: "Server Migration",
    description: "Active workloads move to new systems in planned stages to limit downtime.",
    href: "#",
    featured: true,
  },
  {
    icon: "View",
    title: "Virtualization Setup",
    description: "Consolidate hardware by configuring multiple isolated workloads on one system.",
    href: "/virtualization",
    featured: true,
  },
  {
    icon: "Users",
    title: "User Access & Server Security",
    description: "Configure domain controllers and user permissions to protect internal files.",
    href: "#",
    featured: true,
  },
  {
    icon: "Layers",
    title: "Backup & Recovery Configuration",
    description: "Automated schedules protect your files, with restore tests to confirm recovery.",
    href: "/backup-as-a-service",
    featured: true,
  },
  {
    icon: "Cast",
    title: "Server Failover Solutions",
    description: "High-availability setups help keep operations running if a primary server fails.",
    href: "#",
    featured: true,
  },
],
cta:{
  title: "Need ongoing AMC support for your servers and storage?",
  description:"An annual maintenance contract provides routine health checks, issue resolution and engineer support on-site or remotely.",
  button: "Explore AMC plans",
  href: "/it-amc-dubai",
  background:"bg-[#F5F9FC]",  
}
}; 
 
 
export const makingswichData = {
  tag: "Server vs Storage",
  heading: "Understanding \n Server & Storage ",
  highlightLast: 3,  
  subhead: "Most businesses need both servers and storage to work together. Understanding what each one does makes it easier to plan the right solution.",
  headers: {
  scenario: "Factor",
  without: "Server Solutions",
  with: "Server Storage Solutions",
},
table: [
  {
    scenario: "Primary Function",
    without: "Processes requests and runs applications for users and devices on your network",
    with: "Holds and organizes data so applications and users can access it when needed",
  },
  {
    scenario: "What It Contains",
    without: "CPU, RAM, and local drives optimized for compute performance",
    with: "High-capacity drives arranged for safe and fast data read and write operations",
  },
  {
    scenario: "Role in the Business",
    without: "Runs your ERP, email, databases, virtual machines, and internal services",
    with: "Stores files, backups, databases, and structured data your applications depend on",
  },
  {
    scenario: "Failure Impact",
    without: "Applications and services stop unless a failover server is in place",
    with: "Data becomes inaccessible unless redundant storage or a backup is available",
  },
  {
    scenario: "Scalability",
    without: "Scale by adding server nodes or upgrading CPU and memory per unit",
    with: "Scale by adding drives or expansion shelves to an existing storage system",
  },
],
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Our Technology \n Partners",
  highlightLast: 1, 
}
  export const partnerslogoData= [
  { src: "/assets/images/server-and-storage/partner1.svg", alt: "QNAP" },
  { src: "/assets/images/server-and-storage/partner2.svg", alt: "Dell Technologies" },
  { src: "/assets/images/server-and-storage/partner3.svg", alt: "Lenovo" },
  { src: "/assets/images/server-and-storage/partner5.svg", alt: "Synology" },
  { src: "/assets/images/server-and-storage/partner7.svg", alt: "NetApp" }, 
  { src: "/assets/images/server-and-storage/partner8.svg", alt: "Hewlett Packard Enterprise" }, 
]  ; 
export const  longtermValueData = {
  tag: "Business Benefits ",
  heading: "What Your \n Server & Storage Setup Delivers",
  highlightLast: 5, 
  image: "/assets/images/server-and-storage/main.jpeg", 
  subhead: "Well-designed server and storage infrastructure helps keep applications running and data accessible when it matters.",
  
 cards: [
  {
    id: "responsive-applications",
    titleLine1: "Responsive",
    titleLine2: "Applications",
    description: "Correctly sized servers help business software perform consistently during periods of peak usage.",
  },
  {
    id: "fast-data-recovery",
    titleLine1: "Fast",
    titleLine2: "Data Recovery",
    description: "Restore files, databases and virtual machines from local backups quickly, without relying on your internet connection.",
  },
  {
    id: "greater-data-control",
    titleLine1: "Greater",
    titleLine2: "Data Control",
    description: "On-premises storage keeps sensitive files on-site and supports your data-protection obligations.",
  },
  {
    id: "scalable-business-storage",
    titleLine1: "Scalable",
    titleLine2: "Business Storage",
    description: "Expand capacity with additional drives as company data grows, often without a full replacement.",
  },
  {
    id: "unified-infrastructure",
    titleLine1: "One",
    titleLine2: "Unified Infrastructure",
    description: "Manage files, business applications and virtual machines on one platform, with backups kept separately.",
  },
  {
    id: "lower-it-costs",
    titleLine1: "Lower",
    titleLine2: "Long-Term IT Costs",
    description: "Planned maintenance under an AMC helps reduce emergency repairs and extend hardware life.",
  },
],
};
 export const serverChoicesData = {
  tag: "Data Management",
  heading: "Custom Server \n Storage Solutions for Business ",
  highlightLast: 4 ,
  subhead: "The storage system you choose affects file access speed, data protection and future growth. GS IT recommends a system suited to your applications, data volume and budget.",
 items: [
  {
    type: "image",
    image: "/assets/images/server-and-storage/data1.jpeg",
    alt: "Two colleagues reviewing a laptop beside a server rack",
    title: "",
  },
  {
    type: "card",
    icon: "Network",
    label: "Teams Sharing Files Across the Office",
    title: "Network-Attached Storage (NAS)",
    description: "Give teams quick access to shared company files over the office network.",
    href: "/nas-solutions",
  },
  {
    type: "card",
    icon: "Database",
    label: "Large Enterprises Prioritizing Speed",
    title: "Storage Area Network (SAN)",
    description: "Connect multiple servers to shared storage over a fast, dedicated network.",
  },
  {
    type: "card",
    icon: "PlugZap",
    label: "Single Servers Handling Isolated Workloads",
    title: "Direct-Attached Storage (DAS)",
    description: "Attach storage directly to one server for fast access without a storage network.",
  },
  {
    type: "card",
    icon: "FolderLock",
    label: "Blending Local Speed with Cloud Space",
    title: "Hybrid Cloud Storage",
    description: "Keep local file access fast while securing copies in the cloud.",
  },
  {
    type: "image",
    image: "/assets/images/server-and-storage/data2.jpeg",
    alt: "IT professional using a laptop in a data center",
    title: "",
  },
],
};
 
 

export const relatedServicesData = {
  tag: "Related Services",
  heading: "Connect, Protect & Extend \n Your Server Environment",
  highlightLast: 3,
  subhead: "Servers and storage depend on a reliable network, strong security and a clear path to the cloud. GS IT delivers these services through dedicated specialists.",
  data: [
    {
      title: "Switching & Routing",
      description: "Reliable links for servers and users.",
      href: "/switching-and-routing-solutions",
    },
    {
      title: "Next-Generation Firewall",
      description: "Traffic inspection for your servers.",
      href: "/next-generation-firewall",
    },
    {
      title: "Cloud Migration",
      description: "Planned moves for workloads and data.",
      href: "/cloud-migration",
    },
  ],
};

export const recomData = {
    backgroundImage: "/assets/images/server-and-storage/cta-banner.jpeg", 
  mobbanner: "/assets/images/server-and-storage/mobcta.jpeg", 
  tag: "Get Started",
  heading: "Not Sure Which Server or Storage \n Solution Your Business Needs?",
  highlightLast: 10,
  description: "Share your current setup and workload requirements, and our specialists will recommend a suitable server and storage solution.",

  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
}; 
export const grayboxData = {
 tag: "Why Choose Us",
  heading: "One Partner for Servers, \n Storage & Support ",
  highlightLast: 3,
  subhead:
    `With ${portfolioData.years}+ years of experience, GS IT stands out among server storage companies in the UAE for certified engineers, authorized sourcing and long-term support.`,
 items: [
  {
    type: "01",
    image: "",
    icon: "",
    title: "Customized Server & Storage Solutions",
    description: "We assess your software demands first and recommend capacity for current use and planned growth.",
    href: "",
  },
  {
    type: "02",
    image: "",
    icon: "",
    title: "Vendor-Authorized Technologies",
    description: "Hardware is sourced through authorized UAE distributors and backed by manufacturer warranties.",
    href: "",
  },
  {
    type: "03",
    image: "",
    icon: "",
    title: "End-to-End Server Installation",
    description: "One team manages your project through procurement, setup, integration and user access.",
    href: "",
  },
  {
    type: "04",
    image: "",
    icon: "",
    title: "Certified Engineering Team",
    description: "Your infrastructure is installed and configured by engineers who hold relevant vendor certifications.",
    href: "",
  },
  {
    type: "05",
    image: "",
    icon: "",
    title: "Post-Installation Support",
    description: "AMC support covers firmware updates and optimization, with hardware replacement based on contract.",
    href: "",
  },
  {
    type: "06",
    image: "",
    icon: "",
    title: "UAE Data Residency Support",
    description: "Keep records on infrastructure inside the UAE to support your data residency and PDPL obligations.",
    href: "",
  },
],
}; 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on \n Server & Storage Solutions",
  highlightLast: 4,
 faqData: [
  {
    question: "What is the difference between a server and a storage system?",
    answer: "A server provides the computing power for your applications, while a storage system keeps the data they rely on. GS IT delivers both, as independent systems or as one integrated solution.",
  },
  {
    question: "What server installation services does GS IT provide?",
    answer: "Our server installation services cover hardware procurement through authorized UAE distributors as well as physical rack installation, OS configuration, network integration, and user provisioning. The system is handed over fully operational with documentation provided to your team.",
  },
  {
    question: "Can GS IT help choose the right server storage solutions?",
    answer: "Yes. We assess data volumes and access patterns before recommending NAS, SAN, DAS, or a hybrid configuration. The recommendation is based on your requirements, which helps the server data storage solution fit your environment.",
  },
  {
    question: "Do you offer small business server solutions?",
    answer: "Yes. We provide small business server solutions for offices of different sizes. Tower servers and entry-level NAS systems are sized and configured for smaller environments, so you are not paying for enterprise-grade hardware your workload does not need.",
    links: [{ text: "Tower servers and entry-level NAS systems are sized and configured for smaller environments", href: "/nas-solutions" }],
  },
  {
    question: "How do I determine how much server and storage capacity I need?",
    answer: "We run a workload assessment covering application demands and projected data growth before sizing anything. You receive a hardware recommendation that includes spare capacity for future expansion.",
  },
  {
    question: "Can existing servers or storage be upgraded without downtime?",
    answer: "In many cases, yes, although it depends on your current setup. Most upgrades are planned to avoid interrupting live operations. Where brief maintenance windows are required, we coordinate timing with your team before any work begins so the impact on your business is defined and agreed in advance.",
  },
  {
    question: "Do you provide dedicated server services for larger organizations?",
    answer: "Yes. Our dedicated server services cover enterprise environments where specific workloads require isolated hardware. This includes dedicated server solutions for ERP systems, database hosting, and high-availability applications that should not share computing resources with other systems.",
  },
  {
    question: "Does GS IT provide server failover solutions?",
    answer: "Yes. Server failover solutions are part of our delivery for businesses with high-availability requirements. We configure redundant setups that move critical systems to a standby server when the primary server fails, which helps reduce unplanned downtime.",
  },
  {
    question: "Can on-premises storage be connected to a cloud backup target?",
    answer: "Yes. We configure hybrid setups that link your storage system to a cloud destination, running backups automatically. This gives your business an off-site copy of critical data, with scheduled jobs that reduce manual work for your IT team.",
    links: [{ text: "an off-site copy of critical data", href: "/backup-as-a-service" }],
  },
  {
    question: "What industries does GS IT serve with server and storage solutions in the UAE?",
    answer: "GS IT supports organizations in education, hospitality, finance, healthcare, logistics, commercial business and the public sector across the UAE. Business server solutions are scoped to the data volumes and uptime requirements of each industry.",
  },
],
};

 

 

export const featuresData = {
      
  tag: "Server Choices",
  heading: "Know Your \n Server Options", 
  highlightLast: 2,
  subhead:
    "The right server depends on your workload, available space and growth plans. Our engineers help you compare the options and select a suitable deployment.", 
 tabData: [
    {
      id: "retail",
      label: "On-Premises Deployment",
      items: [
        { id: "1", label:"Small Offices with No Dedicated Server Room", title: "Tower", 
          description: "Lower upfront costs with a standalone server that fits in an office without a rack.",
               image: "/assets/images/server-and-storage/choice1.jpeg",
               alt: "Rows of server racks in a data center hall", },
        { id: "2", label:"Growing Businesses with a Dedicated IT Rack", title: "Rack", 
          description: "Mount servers in one rack to save floor space and simplify expansion.",
               image: "/assets/images/server-and-storage/choice2.jpeg",
               alt: "Technician sliding a rack server into a server rack", },
        { id: "3", label:"High-Density Enterprise Operations", title: "Blade", 
          description: "House multiple servers in one chassis with shared power, cooling and networking.",
               image: "/assets/images/server-and-storage/choice3.jpeg",
               alt: "Hand pulling a blade server out of a blade chassis", },
      ],
    },
    {
      id: "industrial",
      label: "Cloud Deployment",
      items: [
        { id: "1", label:"Startups with No On-Premises Hardware", title: "Public Cloud",
           description: "Pay for the capacity you use, with no physical servers to maintain.",     
           image: "/assets/images/server-and-storage/choice6.jpeg",}, 
        { id: "2 ", label:"Regulated Firms Requiring Isolated Environments", title: "Private Cloud",
           description: "Keep sensitive data in a dedicated environment with greater control over access and policies.",     
           image: "/assets/images/server-and-storage/choice4.jpeg",},
        { id: "3 ", label:"Complex Infrastructure with Local & Remote Assets", title: "Hybrid Cloud",
           description: "Keep sensitive systems on-site and use cloud capacity as demand changes.",     
           image: "/assets/images/server-and-storage/choice5.jpeg",},
      ],
    },
  ],
  };