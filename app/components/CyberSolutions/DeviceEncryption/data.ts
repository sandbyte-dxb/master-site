// Text follows the edited handoff device-encryption-edited.html.
// Page content only: meta, OG/Twitter and schema are in ./seo.ts, joined by app/(user)/device-encryption/page.tsx.
// Images: public/assets/images/device-encryption. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionContent } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";

const SLUG = "device-encryption";
const IMG = `/assets/images/${SLUG}`;
const HERO_ALT = "Business manager reviewing encrypted files on a tablet in a Dubai office";
const FORM = "#get-in-touch";

// No matching lucide icon: gear with spokes, file with a warning mark, USB drive
const GEAR_ICON =
  '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>';
const FILE_ICON = '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M12 12v4M12 18.5v.01"/>';
const USB_ICON = '<path d="M9 2h6v6H9z"/><rect x="7" y="8" width="10" height="14" rx="2"/><path d="M11 4.5h.01M13 4.5h.01"/>';

const stop = (text: string) => ({ label: "How we address it:", text });

export const deviceEncryption: CyberSolutionContent = {
  slug: SLUG,
  hero: {
    tag: "Device encryption solutions · Dubai & UAE",
    heading: "Lost Laptop, Locked Data:\nDevice Encryption Solutions in Dubai",
    highlightLast: 5,
    description:
      "Lost or stolen laptops, phones and drives can expose confidential business data. GS IT secures this information with device encryption solutions for businesses across the UAE, covering setup, policy management and ongoing support.",
    buttons: [
      { text: "See encryption types", href: "#types", outline: false, hideUrl: true },
      { text: "Book a consultation", href: FORM, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "IT & security services in the UAE" },
      { value: "Full-disk", desc: "Plus file, mobile & USB encryption" },
      { value: "Centralized", desc: "Policies, status & recovery keys" },
      { value: "Dubai-based", desc: "Engineers for setup & support" },
    ],
    image: {
      src: `${IMG}/encryption-hero.webp`,
      alt: HERO_ALT,
      width: 1672,
      height: 941,
    },
    // Phone banner (below 768px): real JPEG of encryption.jpg (a 1.8 MB PNG under a .jpg name), same size
    mobbanner: `${IMG}/device-encryption-banner-mobile.jpeg`,
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "Device Encryption Services\nfor Businesses in Dubai",
        highlightLast: 4,
        subhead:
          "GS IT implements and manages encryption across your business devices, configured around your device types, operating systems and existing IT environment.",
      },
      card: {
        icon: "Lock",
        title: "Protected Business Data,",
        muted: "Inside & Outside the Office",
        text: "Device encryption turns stored data into an unreadable format that only the correct credentials or encryption key can unlock. If a laptop, phone or drive is lost or stolen, this helps keep the information protected, while authorized users sign in with little change to their routine.",
        link: { text: "Book a consultation", href: FORM, hideUrl: true },
      },
      caption: "How we deliver",
      steps: [
        {
          icon: "Search",
          meta: "Step 1",
          title: "Device & Environment Assessment",
          text: "A review of your laptops, desktops, mobile devices and storage confirms what needs encryption and what is compatible.",
        },
        {
          icon: "SlidersHorizontal",
          meta: "Step 2",
          title: "Solution Selection & Policy Configuration",
          text: "The assessment guides the choice of encryption and the setup of policies, authentication, key management and administrator access.",
        },
        {
          icon: "Download",
          meta: "Step 3",
          title: "Deployment & Verification",
          text: "Encryption goes live on the agreed devices, followed by checks on status, access controls and recovery procedures.",
        },
        {
          icon: GEAR_ICON,
          meta: "Step 4",
          title: "Ongoing Management & Support",
          text: "After rollout, our engineers help monitor encryption status, review policies and update configurations as your IT environment changes.",
        },
      ],
    },
    {
      id: "problem",
      type: "bento",
      risk: true,
      head: {
        tag: "The problem",
        heading: "A Company Laptop Is Lost.\nWhat Happens Next?",
        highlightLast: 3,
        subhead:
          "An unencrypted device can expose client, financial and internal data once it leaves your control. Encryption helps keep that information protected if the hardware is lost or stolen.",
      },
      items: [
        {
          icon: "Laptop",
          tag: "Risk 01",
          title: "Exposed Laptop Drives",
          text: "Anyone who removes an unencrypted drive can read the files stored on it.",
          fix: stop("Full-disk encryption"),
        },
        {
          icon: FILE_ICON,
          tag: "Risk 02",
          title: "Stolen Client & Financial Data",
          text: "Confidential records on the device can be copied and opened by others.",
          fix: stop("File & folder encryption"),
        },
        {
          icon: "ShieldCheck",
          tag: "With device encryption",
          solution: true,
          title: "Data stays unreadable",
          muted: "without the right credentials",
          text: "When a laptop is lost, encryption limits the impact on your business by protecting the client records, financial data and internal files saved on it.",
          list: [
            "The drive stays encrypted, even if moved to another computer",
            "Centrally managed recovery keys let IT unlock the laptop if found",
            "Status records provide proof of encryption for audits and clients",
          ],
          dark: true,
        },
        {
          icon: USB_ICON,
          tag: "Risk 03",
          title: "USB Drive Data Leaks",
          text: "Files on lost, unencrypted USB drives are open to anyone who finds them.",
          fix: stop("USB & removable storage encryption"),
        },
        {
          icon: "Eye",
          tag: "Risk 04",
          title: "Missing Proof of Encryption",
          text: "Without status records, you can’t show whether the lost device was protected.",
          fix: stop("Central encryption status & reports"),
        },
      ],
    },
    {
      id: "types",
      type: "audience",
      columns: 4,
      head: {
        tag: "Encryption types",
        heading: "Types of Device\nEncryption Solutions",
        highlightLast: 2,
        subhead:
          "The right type of encryption depends on the device in use and the sensitivity of the data it holds.",
      },
      items: [
        {
          dark: true,
          icon: "Laptop",
          title: "Full-Disk Encryption",
          text: "Encrypts the entire drive, including the operating system, applications and user files. Suited to laptops and desktops, with built-in options such as BitLocker on Windows Pro or Enterprise and FileVault on macOS.",
        },
        {
          icon: "Folder",
          title: "File & Folder Encryption",
          text: "Encrypts selected files and folders that hold confidential information, such as contracts and payroll data.",
        },
        {
          icon: "Smartphone",
          title: "Mobile Device Encryption",
          text: "Enforces encryption and screen-lock policies on supported iOS and Android smartphones and tablets.",
        },
        {
          icon: USB_ICON,
          title: "USB & Removable Storage Encryption",
          text: "Encrypts USB drives and other removable media, keeping files protected if a drive is lost or stolen.",
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "Which do you need?",
        heading: "Full-Disk Encryption\nvs File Encryption",
        highlightLast: 3,
        subhead:
          "Full-disk encryption secures everything stored on the drive, while file encryption secures selected information. Many businesses use both for wider protection.",
      },
      caption: "Comparison",
      label: "Full-disk encryption compared with file and folder encryption",
      columns: [
        {
          label: "Full-Disk Encryption",
          badge: "Recommended baseline",
          short: "Full-Disk Encryption",
        },
        {
          label: "File & Folder Encryption",
          short: "File & Folder Encryption",
        },
      ],
      rows: [
        {
          label: "What It Protects",
          values: [
            {
              text: "The entire drive: operating system, applications and all stored files",
            },
            {
              text: "Selected files and folders that hold sensitive information",
            },
          ],
        },
        {
          label: "Best For",
          values: [
            { text: "Laptops and desktops that could be lost or stolen" },
            { text: "Confidential data that needs extra protection" },
          ],
        },
        {
          label: "Protects When",
          values: [
            { text: "The device is lost or stolen, or its drive is removed" },
            { text: "Files are stored, or sent while still encrypted" },
          ],
        },
        {
          label: "Typical Use",
          values: [
            { text: "Every business laptop and desktop" },
            { text: "Finance, HR and client records" },
          ],
        },
      ],
      overlap: {
        title: "Why Businesses Combine Both:",
        items: [
          "Full-disk encryption protects data on a lost device",
          "File encryption protects selected data shared in encrypted form",
          "Both can be managed centrally where the platform allows",
          "Policies can reflect how sensitive the data is",
        ],
      },
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Capabilities",
        heading: "Device Encryption\nFeatures We Deliver",
        highlightLast: 3,
        subhead:
          "Central management gives your IT team clearer control over encryption policies, device status and recovery.",
      },
      items: [
        {
          icon: "Lock",
          title: "Disk Encryption",
          text: "Keeps files, applications and system information on business laptops and desktops unreadable without the required authentication.",
        },
        {
          icon: "LayoutDashboard",
          title: "Centralized Control",
          text: "Manage encryption policies, monitor device encryption status and oversee supported endpoints with central tools.",
        },
        {
          icon: "Eye",
          title: "Device Visibility",
          text: "Identify which supported devices are encrypted and which still need encryption or a policy update.",
        },
        {
          icon: "ClipboardList",
          title: "Compliance Reporting",
          text: "Encryption status records and reports that support internal security reviews and applicable data protection requirements.",
        },
        {
          icon: "FileLock",
          title: "Secure File & Removable Media Encryption",
          text: "Encrypt selected files, folders and supported removable storage before information is transferred or shared.",
        },
        {
          icon: "Zap",
          title: "Simplified Deployment",
          text: "Roll out encryption policies with a structured approach designed to minimize disruption to everyday work.",
        },
      ],
    },
    {
      id: "partners",
      type: "partners",
      columns: 3,
      head: {
        tag: "Technology partners",
        heading: "Brands We Deploy & Support",
        highlightLast: 3,
        subhead: "",
      },
      logos: [
        { src: "/assets/images/technology-partners/logos/microsoft.webp", alt: "Microsoft logo", width: 350, height: 74, href: "/microsoft-partner-dubai" },
        { src: "/assets/images/technology-partners/logos/sophos.webp", alt: "Sophos logo", width: 350, height: 60, href: "/sophos-partner-dubai" },
        { src: "/assets/images/technology-partners/logos/eset.webp", alt: "ESET logo", width: 350, height: 138, href: "/eset-partner-dubai" },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Why choose us",
        heading: "An Experienced Partner for\nDevice Encryption in Dubai",
        highlightLast: 4,
        subhead:
          "GS IT plans encryption to suit your devices and working patterns, and continues to provide support after deployment.",
      },
      items: [
        {
          dark: true,
          icon: "Target",
          title: "Business-Focused Encryption Solutions",
          text: "We recommend encryption based on your devices, the data they hold and the systems you already use.",
        },
        {
          icon: "LayoutDashboard",
          title: "Centralized Device Management",
          text: "Give IT teams a central view of encrypted devices, recovery keys and policy settings on supported platforms.",
        },
        {
          icon: "House",
          title: "Protection for Distributed Teams",
          text: "Secure business information on devices used in the office, at home and on the move.",
        },
        {
          icon: "ListChecks",
          title: "Structured Implementation",
          text: "Assessment, configuration, deployment and verification follow a plan agreed with your IT team.",
        },
        {
          icon: "UserCheck",
          title: "Hands-On Engineer Support",
          text: "Help with encryption configuration, device management and ongoing technical requirements within the agreed scope.",
        },
        {
          icon: "TrendingUp",
          title: "Scalable Security",
          text: "Encrypt your current devices and extend coverage as your workforce and IT environment grow.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Ready to Encrypt Your\nLaptops, Phones & Drives?",
      highlightLast: 4,
      image: `${IMG}/encryption-cta-desktop.webp`, // the photo zoomed out and moved right, clear of the text
      mobImage: `${IMG}/Smiling-Professional.webp`, // phones: the original photo
      imageAlt: "Smiling professional working on a laptop at an office desk",
      text: "GS IT helps businesses in Dubai encrypt stored information and confirm which supported endpoints are protected.",
      button: { text: "Book a consultation", href: FORM, hideUrl: true },
      checks: [
        "Full-disk & file encryption",
        "Laptop & mobile device protection",
        "Removable storage encryption",
        "Centralized encryption management",
      ],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead:
          "Encryption works best as part of a wider data protection plan that also includes data loss prevention, backup and device management.",
      },
      items: [
        {
          href: "/dlp-solutions",
          image: `${IMG}/dlp-related.webp`,
          title: "Data Loss Prevention (DLP)",
          text: "Reduce the risk of sensitive data leaving through email, cloud or USB drives.",
        },
        {
          href: "/backup-as-a-service",
          image: `${IMG}/baas-related.webp`,
          title: "Backup as a Service",
          text: "Restore files and systems from managed, monitored and tested backups.",
        },
        {
          href: "/device-management-solutions",
          image: `${IMG}/mdm-banner.webp`,
          title: "Device Management (MDM)",
          text: "Enroll, configure and secure laptops and mobile devices centrally.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 5,
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions\nAbout Device Encryption",
        highlightLast: 3,
        subhead: "",
        contact: true,
      },
      items: [
        {
          question: "What is device encryption?",
          answer:
            "Device encryption is a security method that uses cryptography to make stored data unreadable without an authorized password, PIN or key. It helps protect information on laptops, desktops, smartphones and other supported devices against unauthorized access.",
        },
        {
          question: "Why is device encryption important for businesses?",
          answer:
            "Businesses store confidential information on devices employees use every day. If a laptop, smartphone or storage drive is lost or stolen, unencrypted information may be exposed. Device encryption protects stored data by making it unreadable without the required credentials.",
        },
        {
          question: "How does device encryption work?",
          answer:
            "Device encryption uses cryptographic algorithms and encryption keys to convert readable information into an unreadable format. When an authorized user opens a file, it is decrypted for use while the stored copy stays encrypted. The encryption method and authentication process depend on the selected solution and device.",
        },
        {
          question: "What types of devices should be encrypted?",
          answer:
            "Businesses should consider encrypting laptops, desktops, smartphones, tablets and removable storage devices that store or access confidential information. The right coverage depends on the type of data handled, how devices are used and the organization’s security requirements.",
          links: [{ text: "removable storage devices", href: "/dlp-solutions" }],
        },
        {
          question:
            "What is the difference between full-disk encryption and file encryption?",
          answer:
            "Full-disk encryption protects the entire storage drive, including the operating system, applications and stored files. File encryption protects selected files or folders. The choice depends on whether an organization needs protection across an entire device or for specific sensitive information.",
        },
        {
          question:
            "Does device encryption protect data if a laptop is stolen?",
          answer:
            "Yes. Full-disk encryption helps prevent unauthorized users from accessing the information stored on a protected laptop. Protection depends on correct configuration, strong authentication and whether the laptop was locked or powered off when it was stolen.",
        },
        {
          question: "Can device encryption affect device performance?",
          answer:
            "Encryption can have some effect on performance, depending on the hardware, operating system and encryption method. Modern devices often support hardware-assisted encryption, which helps reduce the performance impact during everyday use.",
        },
        {
          question: "Can encrypted devices be managed centrally?",
          answer:
            "Yes. Supported encryption platforms provide central management that lets IT administrators monitor encryption status, manage policies and oversee encryption keys or recovery procedures.",
          links: [{ text: "central management", href: "/device-management-solutions" }],
        },
        {
          question: "How can businesses implement device encryption?",
          answer:
            "Implementation typically involves assessing devices and operating systems, selecting a suitable encryption platform, configuring policies, deploying encryption and verifying protection. GS IT helps businesses plan and implement device encryption based on their IT environment and requirements.",
        },
        {
          question: "Does GS IT provide device encryption services in Dubai?",
          answer:
            "Yes. GS IT helps businesses in Dubai and across the UAE with device and endpoint encryption solution selection, deployment, configuration and technical support. The exact service scope depends on the selected platform and organizational requirements.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "Get in touch",
    heading: "Protect Your Business Devices\n& Confidential Data",
    highlightLast: 3,
    text: "Tell us how many laptops, phones and drives your team uses and what kind of data is stored on them. We’ll recommend suitable encryption and explain how it can be managed.",
    contacts: [
      {
        label: "Call us",
        text: contactData.phone,
        href: contactData.phoneHref,
      },
      {
        label: "Email us",
        text: contactData.email,
        href: contactData.emailHref,
      },
    ],
    formId: "get-in-touch",
    formTitle: "Request a Consultation",
    formSub:
      "Share a few details about your devices and requirements.",
    submit: "Submit request",
    messageLabel: "Your devices and requirements",
    image: `${IMG}/encryption-hero.webp`,
    narrowForm: true,
    steps: [
      {
        title: "Review of your current setup",
        text: "Device types, operating systems and current protection.",
      },
      {
        title: "Solution & policy recommendation",
        text: "Encryption type, authentication and key management.",
      },
      {
        title: "Deployment plan & quote",
        text: "Scope, timeline and support, itemized.",
      },
    ],
  },
};
