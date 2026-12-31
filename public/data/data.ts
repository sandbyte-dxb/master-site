import { contactData } from "@/app/components/common/data";

export const footerData = {
  logo: "/assets/images/logo.svg",
  address: ["P.O.Box 13653, 901 – SIT Tower", "Dubai Silicon Oasis", "Dubai, UAE"],
  contact: {
    email: "hello@gs-it.ae",
    phone: "+971 4 578 6518",
  },
  social: [
    { icon: "/assets/images/icons/twitter-x.svg", alt: "X", href: "https://x.com/gsituae", h: "h-[20px]" },
    { icon: "/assets/images/icons/linkedin.svg", alt: "LinkedIn", href: "https://www.linkedin.com/company/gsituae/?originalSubdomain=ae", h: "h-[20px]" },
    { icon: "/assets/images/icons/facebook.svg", alt: "Facebook", href: "https://www.facebook.com/gsituae/", h: "h-[20px]" },
    { icon: "/assets/images/icons/youtube.svg", alt: "YouTube", href: "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg", h: "h-[15px]" },
  ],
  // Working hours under the contact row, from the shared contact details
  workingHours: contactData.workingHours,
  // Link columns. side: true is the Company column, set apart on the right with a divider on large screens
  navColumns: [
    {
      title: "Managed IT",
      links: [
        { label: "IT AMC", href: "/it-amc-dubai" },
        { label: "IT Support", href: "/it-services-dubai" },
        { label: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { label: "New Office IT Setup", href: "/new-office-it-setup-dubai" },
        { label: "IT Relocation", href: "/it-relocation" },
      ],
    },
    {
      title: "IT Infrastructure",
      links: [
        { label: "Structured Cabling", href: "/structured-cabling-company" },
        { label: "Switching & Routing", href: "/switching-and-routing-solutions" },
        { label: "Business & Managed Wi-Fi", href: "/managed-wifi-solutions-dubai" },
        { label: "Server Solutions", href: "/server-and-storage" },
        { label: "IP Telephony & PBX", href: "/ip-telephone-solutions-dubai" },
      ],
    },
    {
      title: "Cloud & AI",
      links: [
        { label: "Microsoft 365", href: "/microsoft-365" },
        { label: "Microsoft Security", href: "/microsoft-365-security" },
        { label: "Microsoft Copilot", href: "/microsoft-copilot" },
        { label: "Azure Cloud", href: "/azure-cloud-solutions" },
        { label: "Cloud Migration", href: "/cloud-migration" },
      ],
    },
    {
      title: "Company",
      side: true,
      links: [
        { label: "About us", href: "/about-us" },
        { label: "Technology partners", href: "/technology-partners" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blogs" },
        { label: "Contact", href: "/contact-it-services-dubai" },
      ],
    },
    {
      title: "Cybersecurity",
      links: [
        { label: "Next-Generation Firewall", href: "/next-generation-firewall" },
        { label: "Endpoint Security & EDR", href: "/endpoint-security" },
        { label: "Email Security", href: "/email-security" },
        { label: "IAM & MFA", href: "/identity-and-access-management-solutions" },
        { label: "Managed SOC & MDR", href: "/soc-as-a-service" },
      ],
    },
    {
      title: "ELV & Surveillance",
      links: [
        { label: "CCTV Installation", href: "/cctv-solutions" },
        { label: "SIRA CCTV Solutions", href: "/sira-approved-cctv-company-dubai" },
        { label: "Access Control", href: "/access-control-systems" },
        { label: "Biometric Attendance", href: "/biometric-attendance-solutions-dubai" },
        { label: "Intercom Systems", href: "/intercom-systems" },
      ],
    },
    {
      title: "Audio Visual",
      links: [
        { label: "Meeting Rooms", href: "/meeting-room-solutions" },
        { label: "Executive Boardrooms", href: "/boardroom-av-solutions" },
        { label: "Video Conferencing", href: "/video-conferencing-solutions" },
        { label: "LED & LCD Video Walls", href: "/video-wall-solutions" },
        { label: "Digital Signage", href: "/digital-signage-solutions" },
      ],
    },
  ] as { title: string; side?: boolean; links: { label: string; href: string }[] }[],
  groupCompanies: [
    { logo: "/assets/images/gs-digital.svg", alt: "GS.Digital", href: "#" },
    { logo: "/assets/images/gs-it-security.svg", alt: "GS.IT Security", href: "#" },
    { logo: "/assets/images/gs-av.svg", alt: "GS.AV", href: "#" },
  ],
  legal: [
    { label: "Legal", href: "/legal" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
  copyright: "GS IT. All rights reserved", // the footer puts "©" and the current year in front
};
// data/headerData.ts
export const headerData = {
  logo: "/assets/images/logo.svg",
  // menu: opens that menu (components/common/Layout/menu) and shows a chevron; the others are plain links
  nav: [
    { label: "Solutions", href: "/", menu: "solutions" },
    { label: "Product & licensing", href: "/", menu: "products" },
    { label: "Company", href: "/", menu: "company" },
    { label: "Contact", href: "/contact-it-services-dubai" },
  ] as { label: string; href: string; menu?: "solutions" | "products" | "company" }[],
  cta: {
    label: "Contact Us",
    href: "/contact-it-services-dubai",
  },
};