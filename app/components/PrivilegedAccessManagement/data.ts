import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /privileged-access-management-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "privileged-access-management-dubai",
  hero: {
    tag: "Privileged Access Management · Dubai & UAE",
    heading: "Privileged Access Management (PAM)\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT helps businesses across the UAE control admin access: passwords stay in a secure vault, admin rights are given only when needed, and privileged sessions can be recorded for audits.",
    backgroundImage: "/assets/images/privileged-access-management-dubai/pam-hero.webp",
    backgroundImageAlt: "Two IT engineers reviewing privileged account activity on a monitor",
    mobbanner: "/assets/images/privileged-access-management-dubai/pam-mobile-banner.jpg",
    mobbannerAlt: "Two IT engineers reviewing privileged account activity on a monitor",
    buttons: [
      {
        text: "View PAM solutions",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#ia-solutions",
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#ia-quote",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "{years}+ years",
        desc: "Securing UAE businesses",
      },
      {
        value: "On-demand",
        desc: "Admin rights that auto-expire",
      },
      {
        value: "UAE-wide",
        desc: "On-site deployment coverage",
      },
    ],
  },
  sections: [
    {
      id: "ia-overview",
      type: "overview",
      head: {
        tag: "Overview",
        heading: "Privileged Accounts Need\nStronger Access Controls",
        highlightLast: 3,
        subhead: "",
      },
      paragraphs: [
        "Privileged access management (PAM) protects accounts that can change critical systems, including domain admins, server root accounts, firewall admin logins, database owners and service accounts. It gives approved users access for a specific task, keeps passwords hidden and rotates credentials after use. Session recording adds a reviewable record of administrator activity, which supports investigations and compliance. PAM is one part of identity and access management, which also includes staff sign-in and MFA.",
      ],
      paragraphLinks: [
        {
          text: "identity and access management",
          href: "/identity-and-access-management-solutions",
        },
      ],
      callout: {
        text: "GS IT begins each PAM project by locating admin passwords across scheduled tasks, scripts, shared spreadsheets and unused vendor accounts. With these accounts identified, our engineers set up the vault, define who can request and approve access, and connect your servers and network devices. Session recording is configured to match your audit requirements.",
      },
      image: {
        src: "/assets/images/privileged-access-management-dubai/pam-overview-vault-request.webp",
        alt: "Engineer with a laptop overseeing server racks in a data center",
        width: 1600,
        height: 1200,
      },
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The problem",
        heading: "Unmanaged Admin Accounts\nPut Business Systems at Risk",
        highlightLast: 5,
        subhead: "Without clear control over privileged access, everyday IT practices can expose your business to security breaches and make incidents harder to investigate.",
      },
      items: [
        {
          title: "Shared Admin Passwords",
          text: "When five people share one domain admin password, the logs may not show who made a change.",
        },
        {
          title: "Standing Admin Rights",
          text: "Admin rights that stay active all day can give attackers wide system control if one account is compromised.",
        },
        {
          title: "Forgotten Service Accounts",
          text: "Service account passwords sit unchanged for years inside scripts, scheduled tasks and app config files.",
        },
        {
          title: "Vendor Access Without Oversight",
          text: "Support vendors with permanent logins can change servers unnoticed, leaving misuse undetected.",
        },
        {
          title: "Same Local Admin Password Everywhere",
          text: "One reused local admin password lets an attacker move from one laptop to the rest of your devices.",
        },
        {
          title: "No Record of Admin Actions",
          text: "Without session records, your team may struggle to trace a changed firewall rule or a deleted backup job.",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "Solutions",
        heading: "Manage Admin Access\nat Every Stage",
        highlightLast: 3,
        subhead: "Our privileged access management services help you protect credentials, limit admin rights and maintain oversight of admin activity across your business.",
      },
      items: [
        {
          icon: "Search",
          title: "Privileged Account Discovery",
          text: "We scan Active Directory, supported servers and network devices to list admin and service accounts.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M12 8.5V7M12 17v-1.5M15.5 12H17M7 12h1.5M7 20v1M17 20v1\"/>",
          title: "Credential Vaulting & Rotation",
          text: "An encrypted vault stores admin passwords, SSH keys and certificates, and changes passwords after each use.",
        },
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/><circle cx=\"12\" cy=\"11\" r=\"2.5\" fill=\"currentColor\"/>",
          title: "Session Monitoring & Recording",
          text: "Your team can record RDP, SSH and web admin sessions, log keystrokes where supported and end live access.",
        },
        {
          icon: "Clock",
          title: "Just-in-Time Admin Access",
          text: "Admins request elevated rights for approved work, and those rights expire when the time window closes.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
          title: "Service Account Management",
          text: "Vault lookups and regular rotation replace the hard-coded passwords in scripts and scheduled tasks.",
        },
        {
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/><path d=\"M10 9.5l1.5 1.5L14 8.5\"/>",
          title: "Endpoint Privilege Management",
          text: "Microsoft Intune EPM lets staff work without standing local admin rights and run approved apps with elevation.",
        },
        {
          icon: "Users",
          title: "Third-Party & Vendor Access",
          text: "Vendors reach only the named servers, through the vault, for an approved window, with the session recorded.",
        },
        {
          icon: "<path d=\"M12 3l9 16H3z\"/><path d=\"M12 10v4M12 17.5v.01\"/>",
          title: "Break-Glass & Emergency Access",
          text: "Dedicated admin accounts give your team controlled access to vaulted credentials in an emergency.",
        },
        {
          icon: "SquareCheckBig",
          title: "Privileged Access Reviews",
          text: "System owners confirm who still holds admin rights on a schedule you set and remove access no longer needed.",
        },
      ],
      note: "Explore our identity and access management solutions for staff sign-in, MFA and SSO, or our secure remote access solutions for VPN and ZTNA.",
      noteLinks: [
        {
          text: "identity and access management solutions",
          href: "/identity-and-access-management-solutions",
        },
        {
          text: "secure remote access solutions",
          href: "/secure-remote-access-dubai",
        },
      ],
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "Comparison",
        heading: "Built-In Tools or a PAM Vault,\nWhat Each Covers",
        highlightLast: 3,
        subhead: "Microsoft’s built-in tools protect local admin passwords and cloud admin roles, while a PAM vault extends control to servers, network devices and vendor access.",
      },
      label: "Windows LAPS, Microsoft Entra PIM and a PAM vault compared by coverage",
      columns: [
        "Option",
        "How it works",
        "Coverage",
        "Where used",
      ],
      rows: [
        {
          method: "Windows LAPS",
          how: "Gives each Windows device its own rotating local admin password, stored in Active Directory or Entra ID",
          level: {
            text: "Narrow",
            tone: "low",
          },
          detail: "Windows local admin accounts only, no session recording",
          use: "Every Windows fleet, as a baseline",
        },
        {
          method: "Microsoft Entra PIM",
          how: "Lets eligible admins activate Entra ID, Microsoft 365 and Azure roles for a limited time, with approval if required",
          level: {
            text: "Medium",
            tone: "mid",
          },
          detail: "Microsoft cloud roles only, needs Entra ID P2 or ID Governance licenses",
          use: "Businesses running mainly on Microsoft 365 and Azure",
        },
        {
          method: "PAM vault, such as FortiPAM",
          how: "Holds credentials, opens RDP, SSH and web sessions without showing the password, and records them",
          level: {
            text: "Broad",
            tone: "high",
          },
          detail: "Servers, network devices, databases and vendor access",
          use: "Businesses with on-premises servers, firewalls or regulated data",
        },
      ],
    },
    {
      id: "ia-capabilities",
      type: "cards",
      iconLeft: true,
      tint: true,
      head: {
        tag: "Core capabilities",
        heading: "Secure Admin Sessions,\nClear Activity Records",
        highlightLast: 3,
        subhead: "These platform features control how admin sessions are approved, opened and recorded.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"5\" rx=\"1\"/><rect x=\"14\" y=\"16\" width=\"7\" height=\"5\" rx=\"1\"/><path d=\"M6.5 8v5a2 2 0 0 0 2 2h9V16\"/>",
          title: "Approval Workflows",
          text: "Requests go to a named approver, who sees the reason for access before the session opens.",
        },
        {
          icon: "<rect x=\"3\" y=\"10\" width=\"10\" height=\"10\" rx=\"2\"/><path d=\"M5.5 10V8a2.5 2.5 0 0 1 5 0v2\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"11\" rx=\"1.5\"/>",
          title: "MFA Before Vault Access",
          text: "Opening the vault needs MFA from your identity platform, so a stolen password alone can’t reach it.",
        },
        {
          icon: "ShieldCheck",
          title: "Device Trust Checks",
          text: "FortiPAM can require a managed laptop running FortiClient before an admin session starts.",
        },
        {
          icon: "Network",
          title: "Network Device Support",
          text: "Fortinet, Cisco and Juniper devices get vaulted SSH access alongside Windows and Linux servers.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>",
          title: "Indexed Session Playback",
          text: "Auditors can search recordings by user, server and time to find the right session quickly.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "SIEM & Syslog Forwarding",
          text: "Vault events and session alerts feed your SIEM, next to your firewall and server logs.",
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/privileged-access-management-dubai/pam-account-review-meeting.webp",
          alt: "Woman using a tablet while seated on a sofa",
          width: 1400,
          height: 1150,
        },
        heading: {
          text: "Is Privileged Access Creating\nBlind Spots in Your Security?",
          highlightLast: 5,
        },
        text: "A discovery scan finds overlooked admin and service accounts and highlights passwords that may be outdated. You keep the findings report, whether or not you continue with GS IT.",
        buttons: [
          {
            text: "Request an account review",
            shortText: "Account review",
            href: "#ia-quote",
            outline: false,
            hideUrl: true,
          },
        ],
      },
    },
    {
      id: "ia-approach",
      type: "steps",
      columns: 5,
      head: {
        tag: "Our approach",
        heading: "A Staged PAM Rollout\nwith Less Disruption",
        highlightLast: 3,
        subhead: "Old passwords change only after vault access is tested, which helps admins keep working during the rollout.",
      },
      items: [
        {
          number: "01",
          title: "Discover",
          description: "We scan for admin, service and vendor accounts and note how and where each one is used.",
        },
        {
          number: "02",
          title: "Rank by Risk",
          description: "Engineers rank each account by access level, with domain admins at the highest risk.",
        },
        {
          number: "03",
          title: "Vault in Phases",
          description: "Low-risk servers move first, giving admins time to adjust before critical systems follow.",
        },
        {
          number: "04",
          title: "Rotate & Retire",
          description: "Once admins work through the vault, we change old passwords and disable shared accounts.",
        },
        {
          number: "05",
          title: "Test & Hand Over",
          description: "Your team joins the final tests of recording, rotation and emergency access.",
        },
      ],
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "PAM Expertise\nBacked by Careful Testing",
        highlightLast: 4,
        subhead: "PAM projects often fail when rotation breaks a script or a vault outage locks admins out, so we plan for both.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years of Security Experience",
        text: "Our engineers know how UAE businesses manage servers, firewalls and directories, and plan PAM projects accordingly.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
          title: "Service Accounts Tested Before Rotation",
          text: "We test each scripted password change against its application first, which reduces the risk to overnight jobs.",
        },
        {
          icon: "<path d=\"M12 3l9 16H3z\"/><path d=\"M12 10v4M12 17.5v.01\"/>",
          title: "Break-Glass Tested Before Go-Live",
          text: "Your team tests the emergency access route with our engineers before any admin password changes.",
        },
        {
          icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>",
          title: "Recommendations Based on Need",
          text: "If Entra PIM and Windows LAPS meet your requirements, we recommend them before a separate vault.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>",
          title: "Recordings Your Auditor Can Use",
          text: "We align recording retention, viewing rights and session reports with the controls your auditor checks.",
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Platforms",
        heading: "PAM Platforms We Deploy\nSized to What You Already Run",
        highlightLast: 6,
        subhead: "The right platform depends on where your admin accounts are: in the Microsoft cloud, on Windows devices or across servers and network equipment.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/privileged-access-management-dubai/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiPAM",
          href: "/store/network-security/fortinet/fortipam",
          blocks: [
            {
              text: "Vault, rotation and session recording for servers and network devices, tied into the Fortinet Security Fabric.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/privileged-access-management-dubai/logo-microsoft.webp",
            alt: "Microsoft logo",
            width: 188,
            height: 40,
          },
          vendor: "Microsoft",
          title: "Microsoft Entra PIM, Windows LAPS & Intune EPM",
          href: "/microsoft-entra",
          blocks: [
            {
              text: "Time-limited Microsoft cloud admin roles, rotating local admin passwords and controlled elevation for approved apps.",
            },
          ],
        },
      ],
    },
    {
      id: "ia-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Privileged Access Management Questions\nAnswered by Our Engineers",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "What is privileged access management (PAM)?",
          answer: "Privileged access management (PAM) is a set of tools and rules that controls accounts with admin rights, such as domain admins, Linux root accounts and firewall admin logins. A PAM platform stores their passwords in an encrypted vault, grants access for approved tasks and can record each session. It also manages the service accounts used by scripts and applications.",
        },
        {
          question: "PAM or IAM: which does a business need first?",
          answer: "Most businesses need identity and access management first, because IAM controls how every user signs in with MFA and SSO. PAM becomes the next step when admins manage servers, firewalls or regulated data, when an audit questions shared admin accounts, or when outside vendors need server access.",
          links: [{ text: "IAM controls how every user signs in", href: "/identity-and-access-management-solutions" }],
        },
        {
          question: "How much does privileged access management cost for a UAE business?",
          answer: "The cost of privileged access management depends on how many privileged users and systems you have and how long you keep session recordings. A high-availability setup adds a second appliance or virtual machine, with matching user licenses where required. GS IT provides a fixed scope once discovery shows how many accounts and systems are involved.",
        },
        {
          question: "How long does a PAM rollout take?",
          answer: "There is no fixed timeline, as a PAM rollout is planned by the number of servers, network devices and service accounts to onboard. Service accounts usually take the longest, because each password change is tested with the scripts and applications that use it. You receive a confirmed schedule after privileged account discovery.",
        },
        {
          question: "Is PAM required for compliance in the UAE?",
          answer: "It can be, based on the regulations your organization falls under. Organizations subject to the UAE Information Assurance (IA) Standard or the Dubai Electronic Security Center (DESC) Information Security Regulation must meet the privileged access and access control requirements that apply to them. PAM supports these requirements with controlled admin access, approval workflows and audit logs, as part of a wider compliance program.",
        },
        {
          question: "Can PAM work with our existing servers, firewalls and Active Directory?",
          answer: "Yes, a PAM vault connects to your existing servers, firewalls and Active Directory without replacing them. FortiPAM supports Windows, Linux and macOS servers, along with Fortinet, Cisco and Juniper network devices. Some older systems don’t support automatic password changes. We identify them during discovery, before any license is purchased, and agree with you on a manual process or an upgrade.",
        },
        {
          question: "What happens if the PAM system goes down?",
          answer: "Admins can keep access through emergency credentials stored securely outside the primary vault, depending on the platform and configuration. FortiPAM also has a break-glass mode for controlled access to vaulted credentials, while Microsoft Entra ID uses separate emergency accounts for cloud admin roles. High availability and backups support recovery, and we test these routes with your team before go-live.",
        },
        {
          question: "Do vendors need to install anything to use the PAM vault?",
          answer: "No, vendors can open web SSH and web RDP sessions in a supported browser without installing any software. FortiPAM opens each session from its own portal and keeps the server password hidden. Device checks do require FortiClient, which is why we usually combine browser access with MFA and a fixed time window for outside vendors.",
        },
        {
          question: "Can Microsoft Entra PIM replace a PAM tool?",
          answer: "It can, if all your admin work takes place in Microsoft 365, Entra ID and Azure. Entra PIM limits how long those admin roles stay active, but it doesn’t store passwords for on-premises servers, record RDP or SSH sessions, or manage firewall and switch logins. Businesses with these systems usually need a PAM vault in addition to PIM.",
        },
        {
          question: "Does GS IT manage the PAM platform after deployment?",
          answer: "Yes, GS IT manages the PAM platform after deployment under a managed services or AMC contract. Your team can also run it in-house with our handover pack, which explains server onboarding and rotation alerts. The vault keeps working without a contract while its license is active, and you can add one of our AMC support plans at any point.",
          links: [
            {
              text: "AMC support plans",
              href: "/it-amc-dubai",
            },
          ],
        },
      ],
    },
  ],
  cta: {
    id: "ia-quote",
    image: "/assets/images/privileged-access-management-dubai/pam-hero.webp",
    narrowForm: true,
    tag: "Get Started",
    heading: "Take Control of\nYour Admin Accounts",
    highlightLast: 3,
    lead: "",
    steps: [
      "List of admin and service accounts found",
      "Risk ranking for each account",
      "Fixed scope after discovery",
      "On-site engineers across the UAE",
    ],
    contacts: [
      {
        href: "{phone_href}",
        text: "{phone}",
      },
      {
        href: "mailto:hello@gs-it.ae",
        text: "hello@gs-it.ae",
      },
    ],
    formTitle: "Book a Privileged Access Review",
    formSub: "Tell us how your admin accounts are managed today and which systems they control.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Privileged account discovery",
        "Credential vaulting & rotation",
        "Session recording",
        "Just-in-time admin access",
        "Vendor access",
        "Full PAM review",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 40 servers, FortiGate firewalls, 3 support vendors, shared domain admin password…",
    submit: "Submit request",
  },
});

export default data;
