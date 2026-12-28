import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /identity-and-access-management-solutions. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "identity-and-access-management-solutions",
  hero: {
    tag: "IAM & MFA Solutions · Dubai & UAE · Since 2013",
    heading: "Identity & Access Management Solutions \n with MFA & SSO",
    highlightLast: 3,
    description: "GS IT deploys identity and access management, multi-factor authentication and single sign-on that verify every user across cloud and on-premises systems for businesses across the UAE.",
    backgroundImage: "/assets/images/identity-and-access-management-solutions/iam-banner.jpg",
    backgroundImageAlt: "Employee approving a sign-in request on a smartphone with the matching number shown on a laptop",
    mobbanner: "/assets/images/identity-and-access-management-solutions/iam-mob-banner.jpg",
    buttons: [
      {
        text: "View IAM & MFA solutions",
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
        value: "MFA + SSO",
        desc: "One verified sign-in",
      },
      {
        value: "Cloud & on-prem",
        desc: "Entra ID & Active Directory",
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
        heading: "A Layered Approach\nto Verified Access",
        highlightLast: 3,
        subhead: "",
      },
      paragraphs: [
        "Identity and access management (IAM) is a set of policies and tools that confirms who each user is and controls which systems they can reach. It uses multi-factor authentication (MFA) to help protect accounts when passwords are stolen, and single sign-on (SSO) to give staff easier access to Microsoft 365, cloud apps and supported systems such as your ERP. With these controls in place, GS IT helps businesses across the UAE protect sensitive systems while giving employees the access their roles require.",
      ],
      callout: {
        text: "Our role is to design and configure identity and access management systems based on how your teams log in day to day. We survey your directories and applications, map roles to Active Directory groups, configure MFA and SSO policies, test them with a pilot group and hand over documented settings. Bringing single sign-on and multi-factor authentication into one identity and access management system makes daily sign-ins simpler for staff and gives your IT team clearer control over access.",
      },
      image: {
        src: "/assets/images/identity-and-access-management-solutions/iam-overview-sign-in.webp",
        alt: "Employee confirming a fingerprint sign-in on a smartphone",
        width: 1600,
        height: 1200,
      },
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The problem",
        heading: "The Risks of Skipping\nAccess Management",
        highlightLast: 2,
        subhead: "Without structured identity and access management, supported by MFA, small access gaps can go unnoticed and expose your business data to attackers.",
      },
      items: [
        {
          title: "Account Sprawl",
          text: "Unused and orphaned accounts build up over time, and each one is a possible entry point.",
        },
        {
          title: "Password-Only Logins",
          text: "Microsoft 365, email and VPN accounts protected by a password alone can fall to a single phishing email.",
        },
        {
          title: "MFA Prompt Fatigue",
          text: "Repeated fake push prompts can lead a user to approve one by mistake or out of frustration.",
        },
        {
          title: "Compliance Exposure",
          text: "Weak access records make it difficult to prove who could reach sensitive data and when.",
        },
        {
          title: "Operational Drag",
          text: "Password resets and manual access requests take IT staff away from higher-value projects.",
        },
        {
          title: "Credential Theft",
          text: "Passwords reused from an outside breach can give attackers a working login to your systems.",
        },
      ],
    },
    {
      id: "ia-pillars",
      type: "cards",
      columns: 4,
      head: {
        tag: "IAM fundamentals",
        heading: "Core Functions\nof an IAM System",
        highlightLast: 4,
        subhead: "Identity and access management in cybersecurity brings together the functions that confirm who users are, control what they can reach and record what they do.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>",
          title: "Identity Administration",
          text: "Creates, updates and retires digital identities as people join, change roles or leave.",
        },
        {
          icon: "Lock",
          title: "Authentication",
          text: "Confirms that a person logging in is who they claim to be before granting access.",
        },
        {
          icon: "ShieldCheck",
          title: "Authorization",
          text: "Decides which systems and data a verified user is allowed to reach, and at what level.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Auditing",
          text: "Records access activity across connected systems for review during audits or investigations.",
        },
      ],
    },
    {
      id: "ia-factors",
      type: "factors",
      head: {
        tag: "MFA fundamentals",
        heading: "How Multi-Factor\nAuthentication Verifies Users",
        highlightLast: 3,
        subhead: "MFA confirms a user’s identity with at least two different types of proof, which helps protect an account if one of them is stolen.",
      },
      items: [
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>",
          title: "Something",
          muted: "You Know",
          text: "A password or PIN, the factor attackers steal most often through phishing and reused credentials.",
        },
        {
          icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
          title: "Something",
          muted: "You Have",
          text: "A phone running an authenticator app, a hardware token or a FIDO2 security key.",
          dark: true,
        },
        {
          icon: "<path d=\"M12 11v4M8.5 7.5A5 5 0 0 1 17 11v2M7 11a5 5 0 0 0 .5 2.2M12 7a4 4 0 0 0-4 4v1c0 2 .6 3.9 1.6 5.5M16 14c0 2.4-.6 4.3-1.4 6\"/>",
          title: "Something",
          muted: "You Are",
          text: "A fingerprint or face scan, checked on the device itself and never sent to the server.",
        },
      ],
      rule: "Two checks of the same type, such as a password and a security question, don’t count as MFA because both rely on something the user knows.",
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "MFA methods & SSO",
        heading: "Multi-Factor Authentication\nMethods & Where SSO Fits",
        highlightLast: 5,
        subhead: "Single sign-on (SSO) lets staff open their work apps with one login, managed through an identity provider such as Microsoft Entra ID. Because that login reaches every connected app over SAML 2.0 or OpenID Connect, it needs strong protection, and MFA provides it. Some MFA methods resist phishing better than others, which is why we choose the right one for each user based on their role and level of risk.",
      },
      lede: "With SSO, users sign in once to an identity provider such as Microsoft Entra ID, which then vouches for them to each connected app over SAML 2.0 or OpenID Connect. That single login becomes the key to everything, so we always put MFA in front of it. Without MFA, SSO concentrates risk on one password. With weak MFA, it concentrates risk on one text message.",
      caption: "MFA methods differ in how well they hold up against phishing. We match the method to the user and the risk:",
      label: "MFA methods compared by phishing resistance",
      columns: [
        "MFA method",
        "How it works",
        "Phishing resistance",
        "Where we use it",
      ],
      rows: [
        {
          method: "SMS or email code",
          how: "A one-time code arrives by text or email",
          level: {
            text: "Low",
            tone: "low",
          },
          detail: "Codes can be phished, and SMS codes can be redirected through a SIM swap",
          use: "Temporary fallback while moving to a stronger method",
        },
        {
          method: "Authenticator app code (TOTP)",
          how: "The app shows a new six-digit code every 30 seconds",
          level: {
            text: "Low to medium",
            tone: "low",
          },
          detail: "A fake login page can still capture the code",
          use: "Where push approval isn’t available",
        },
        {
          method: "Push approval with number matching",
          how: "The user types the number shown on screen into the app",
          level: {
            text: "Medium",
            tone: "mid",
          },
          detail: "Blocks blind approvals, not real-time phishing proxies",
          use: "Where passkeys are not supported or practical",
        },
        {
          method: "Hardware OATH token",
          how: "A keyring device shows a rotating code",
          level: {
            text: "Low to medium",
            tone: "low",
          },
          detail: "The same as app codes",
          use: "Staff who can’t use a personal phone",
        },
        {
          method: "FIDO2 security key or passkey",
          how: "The key signs the login only for the genuine site’s domain",
          level: {
            text: "High",
            tone: "high",
          },
          detail: "A look-alike domain gets nothing it can reuse",
          use: "Preferred for staff and privileged users",
        },
        {
          method: "Windows Hello for Business or certificate-based sign-in",
          how: "The login uses a key or certificate stored on the device, plus a PIN or biometric",
          level: {
            text: "High",
            tone: "high",
          },
          use: "Managed company laptops",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "IAM & MFA solutions",
        heading: "Managing Digital Identities\n& System Access",
        highlightLast: 3,
        subhead: "Identity and access management tools help secure sign-ins and limit access to approved users.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v6M12 15v6M3 12h6M15 12h6\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/><circle cx=\"12\" cy=\"21\" r=\"1\"/><circle cx=\"3\" cy=\"12\" r=\"1\"/><circle cx=\"21\" cy=\"12\" r=\"1\"/>",
          title: "Single Sign-On (SSO)",
          text: "Signing in once opens the apps your staff use every day, saving them time and leaving fewer passwords to remember.",
        },
        {
          icon: "<rect x=\"3\" y=\"10\" width=\"10\" height=\"10\" rx=\"2\"/><path d=\"M5.5 10V8a2.5 2.5 0 0 1 5 0v2\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"11\" rx=\"1.5\"/><path d=\"M17.5 12.5h1\"/>",
          title: "Multi-Factor Authentication (MFA)",
          text: "Extra proof at sign-in, such as an app approval, helps keep accounts safe even if a password is stolen.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"4\"/><path d=\"M3 21v-1a6 6 0 0 1 9-5.2\"/><circle cx=\"18\" cy=\"15\" r=\"2.5\"/><path d=\"M18 17.5V22M18 20h2\"/>",
          title: "Phishing-Resistant & Passwordless MFA",
          text: "FIDO2 security keys, passkeys and Windows Hello work only with the genuine service, which helps block fake login pages.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M9.5 10.5V9a2.5 2.5 0 0 1 5 0v1.5\"/><rect x=\"9\" y=\"10.5\" width=\"6\" height=\"3.5\" rx=\".8\"/>",
          title: "MFA for VPN, RDP & Legacy Apps",
          text: "Your VPN, remote desktops and older business apps gain MFA protection, often without the cost of replacing them.",
        },
        {
          icon: "<path d=\"M4 6h10M4 12h7M4 18h10\"/><circle cx=\"17\" cy=\"6\" r=\"2\"/><circle cx=\"14\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
          title: "Conditional Access Policies",
          text: "Trusted users on secure devices get fewer prompts, while unfamiliar locations or devices trigger another check.",
        },
        {
          icon: "<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 8v4l3 2\"/>",
          title: "Self-Service Password Reset",
          text: "Staff reset forgotten passwords themselves after an MFA check, which takes those tickets off your helpdesk.",
        },
        {
          icon: "<path d=\"M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z\"/>",
          title: "Identity Governance",
          text: "As responsibilities change, access rules update what people can open and lower the risk of leftover permissions.",
        },
        {
          icon: "Network",
          title: "Directory Services & Hybrid Identity",
          text: "Active Directory and Entra ID stay in sync, giving staff the same account for office systems and cloud applications.",
        },
        {
          icon: "Globe",
          title: "Customer Identity Management",
          text: "Customer identity and access management gives clients a simple, secure login to portals and public apps.",
        },
      ],
      note: "To protect admin accounts with password vaulting, session recording and just-in-time admin rights, explore Privileged Access Management (PAM). For VPN and ZTNA design, see Secure Remote Access.",
      noteLinks: [
        {
          text: "Privileged Access Management (PAM)",
          href: "/privileged-access-management-dubai",
        },
        {
          text: "Secure Remote Access",
          href: "/secure-remote-access-dubai",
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
        heading: "The Technology Behind\nSecure Access Decisions",
        highlightLast: 3,
        subhead: "These technologies work together to decide who gets access, apply your security policies at sign-in and keep a clear record of the outcome.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9h4M7 13h10M7 16h6\"/><circle cx=\"16\" cy=\"9\" r=\"1.5\"/>",
          title: "Role-Based Access Control",
          text: "System access follows the role assigned to each employee, which keeps permissions easier to manage.",
        },
        {
          icon: "<path d=\"M4 7h16M4 12h16M4 17h16\"/><circle cx=\"8\" cy=\"7\" r=\"2\" fill=\"#fff\"/><circle cx=\"15\" cy=\"12\" r=\"2\" fill=\"#fff\"/><circle cx=\"10\" cy=\"17\" r=\"2\" fill=\"#fff\"/>",
          title: "Attribute-Based Access Control",
          text: "Entry decisions evaluate live variables like department, device type or location at every sign-in.",
        },
        {
          icon: "Zap",
          title: "Adaptive Authentication",
          text: "Login checks tighten when a request looks unusual, based on the risk and device signals your license supports.",
        },
        {
          icon: "<path d=\"M20 11a8 8 0 0 0-14.3-4.5L4 8\"/><path d=\"M4 3v5h5\"/><path d=\"M4 13a8 8 0 0 0 14.3 4.5L20 16\"/><path d=\"M20 21v-5h-5\"/>",
          title: "Automated Provisioning",
          text: "HR updates trigger account changes, and SCIM, the standard user-sync protocol, carries them to connected cloud apps.",
        },
        {
          icon: "Link",
          title: "SAML & OpenID Connect Federation",
          text: "Standard protocols let business apps trust your identity provider without storing separate passwords.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 10h2v4M12 10h2.5v2H12v2h2.5M18 10h-1.5v4H18M16.5 12H18\"/>",
          title: "Number Matching for Push MFA",
          text: "Users enter the number shown on screen, which helps prevent accidental approval of fake prompts.",
        },
        {
          icon: "Ban",
          title: "Legacy Authentication Blocking",
          text: "Older apps that sign in with only a username and password bypass MFA, so policy blocks them after cutover.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>",
          title: "Centralized Policy Management",
          text: "Control and update sign-in policy for every connected application from one admin console.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Sign-In Audit Logs",
          text: "The platform logs sign-ins, MFA challenges and policy decisions with user, device, location and result.",
        },
      ],
    },
    {
      id: "ia-approach",
      type: "steps",
      head: {
        tag: "Our approach",
        heading: "How We Roll Out\nIAM, MFA & SSO",
        highlightLast: 4,
        subhead: "Policies are designed around your current setup and tested on a pilot group before they apply to all staff.",
      },
      items: [
        {
          number: "01",
          title: "Assess",
          description: "We map your directories, applications, sign-in methods and current licenses before you buy any new license or token.",
        },
        {
          number: "02",
          title: "Design",
          description: "Our design sets out roles, Conditional Access rules, MFA methods and break-glass emergency accounts for your approval.",
        },
        {
          number: "03",
          title: "Pilot",
          description: "Conditional Access runs in report-only mode while IT and a small user group test the new sign-in flow.",
        },
        {
          number: "04",
          title: "Enforce",
          description: "MFA and SSO switch on in waves, usually outside business hours.",
        },
        {
          number: "05",
          title: "Handover",
          description: "After testing access for new hires, role changes and departures, our engineers walk your team through the completed setup.",
        },
        {
          number: "06",
          title: "Support",
          description: "Ongoing policy changes and monitoring are available under a managed services contract, or under an AMC where agreed in scope.",
        },
      ],
    },
    {
      id: "ia-handover",
      type: "own",
      head: {
        tag: "After handover",
        heading: "What You Own\nvs What We Manage",
        highlightLast: 4,
        subhead: "Every deployment ends with a tested handover. Ongoing management depends on your support contract.",
      },
      cards: [
        {
          icon: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m10.8 12.2 8.2-8.2M16 7l2 2M14 9l2 2\"/>",
          title: "What You Own",
          checks: [
            "The identity platform and its admin accounts",
            "License subscriptions for Microsoft, Fortinet or Cisco Duo",
            "Policy documentation, role maps and admin runbooks",
            "Break-glass account credentials, held by your named owners",
          ],
        },
        {
          icon: "ShieldCheck",
          title: "What We Manage",
          badge: "Managed services, or AMC by scope",
          dark: true,
          checks: [
            "Policy changes as roles and applications change",
            "Onboarding new applications to SSO",
            "Review of risky sign-ins and MFA alerts",
            "MFA enrollment support for new staff",
          ],
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Technology partners",
        heading: "Identity Platforms\nWe Deploy",
        highlightLast: 2,
        subhead: "We size the platform to your directory, licenses and applications, then deploy and configure it.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-microsoft.webp",
            alt: "Microsoft logo",
            width: 188,
            height: 40,
          },
          vendor: "Microsoft",
          title: "Microsoft Entra ID",
          blocks: [
            {
              text: "SSO, Conditional Access and passwordless sign-in for Microsoft 365, plus External ID for customers.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiAuthenticator & FortiToken",
          blocks: [
            {
              text: "On-premises MFA, RADIUS and SAML for FortiGate firewalls, VPN and network devices.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-cisco.webp",
            alt: "Cisco logo",
            width: 76,
            height: 40,
          },
          vendor: "Cisco",
          title: "Cisco Duo",
          blocks: [
            {
              text: "Push MFA and device checks for Windows logon, RDP and mixed-vendor environments.",
            },
          ],
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/identity-and-access-management-solutions/iam-access-review-meeting.webp",
          alt: "IT team reviewing sign-in and MFA settings together on screen",
          width: 1400,
          height: 1150,
        },
        heading: {
          text: "Still Sending\nMFA Codes by SMS?",
          highlightLast: 4,
        },
        text: "Our access review identifies accounts protected only by a password or an SMS code and gives you a written plan with clear priorities for moving them to stronger MFA.",
        buttons: [
          {
            text: "Book an Access Review",
            shortText: "Book a Review",
            href: "#ia-quote",
            outline: false,
            hideUrl: true,
          },
        ],
      },
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "Securing Identity & Access\nAcross Your Enterprise",
        highlightLast: 3,
        subhead: "Businesses across the UAE trust GS IT to strengthen identity and access management with careful planning, practical platform advice and engineers who understand local requirements.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years of Security Expertise",
        text: "Our engineers have run UAE network and security projects for {years}+ years, including directory and firewall integration.",
      },
      items: [
        {
          icon: "Zap",
          title: "Rollouts Without Disruption",
          text: "Checking policies against real sign-ins first lowers the risk of lockouts when changes go live.",
        },
        {
          icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>",
          title: "Recommendations Based on Your Setup",
          text: "The systems and licenses you already own guide our advice, helping you avoid extra spending.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Compliance-Aware Services",
          text: "Access policies and logs support UAE data protection rules and the controls auditors check.",
        },
        {
          icon: "Network",
          title: "Access Scoped to Your Structure",
          text: "Staff receive access that matches your reporting lines and their daily responsibilities.",
        },
      ],
    },
    {
      id: "ia-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on Identity\n& Access Management Solutions",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "SSO or MFA: which does a business need first?",
          answer: "Most businesses need both SSO and MFA, because SSO reduces how many passwords people use while MFA adds a second check to each sign-in. If IT spends hours each week on password resets across many SaaS apps, SSO usually brings the quickest relief. If email or VPN accounts face the internet with passwords only, MFA should come first. SSO without MFA carries real risk, since one stolen password then opens every connected app. We usually switch on MFA for Microsoft 365 and remote access in the first phase, then add SSO apps in waves.",
          links: [
            { text: "Microsoft 365", href: "/microsoft-365" },
            { text: "remote access", href: "/secure-remote-access-dubai" },
          ],
        },
        {
          question: "How much does an identity and access management system cost for a UAE business?",
          answer: "The cost of an identity and access management system depends on your user count, licensing platform and the number of applications to connect. Existing licenses can lower the cost, as Microsoft 365 Business Premium already includes the P1 licenses that Conditional Access in Microsoft Entra ID needs, while risk-based policies require P2. Hardware security keys or tokens are a one-time cost per user, and GS IT confirms a fixed project scope after the initial access review.",
          links: [
            { text: "Microsoft 365 Business Premium", href: "/microsoft-365-pricing-plans" },
            { text: "Microsoft Entra ID", href: "/microsoft-entra" },
          ],
        },
        {
          question: "How long does an IAM and MFA rollout take?",
          answer: "An IAM and MFA rollout for a mid-size business typically takes three to six weeks, with simpler environments often finishing sooner and larger numbers of applications or directories adding time. Discovery and policy design come first, followed by a pilot group and report-only testing before MFA goes live in waves.",
        },
        {
          question: "Is SMS still safe to use for MFA?",
          answer: "SMS is no longer the safest choice for MFA, although it still protects accounts better than a password alone. Attackers can trick users into sharing text-message codes or take over the phone number that receives them. The Central Bank of the UAE (CBUAE) required licensed financial institutions to phase out SMS and email OTP for customer authentication by March 31, 2026, under Notice 2025/3057, and Microsoft plans to begin retiring its built-in SMS codes for Entra ID on February 1, 2027. For staff and privileged users, we recommend passkeys or FIDO2 security keys, with number matching in an authenticator app where passkeys are not supported or practical.",
        },
        {
          question: "What if some staff can’t use a smartphone for MFA?",
          answer: "Staff without a smartphone can use a hardware token or a FIDO2 security key, which plugs into a USB port or connects over NFC. Hardware OATH tokens show a changing code on a small keyring device and work with both FortiAuthenticator and Microsoft Entra ID. On managed company laptops, Windows Hello for Business offers another option with a PIN or fingerprint, while shared kiosks and front-desk PCs need their own policy because several people use the same device.",
        },
        {
          question: "Is MFA required for compliance in the UAE?",
          answer: "No single UAE law requires MFA for every private business, but rules for certain regulated sectors expect or require strong authentication and clear access records. UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) requires appropriate technical and organizational security measures, which MFA and access logs help demonstrate. Government entities and critical infrastructure operators also follow access control requirements in the UAE Information Assurance (IA) Standard, while Dubai Government entities and critical non-government entities follow the Dubai Electronic Security Center (DESC) Information Security Regulation. Businesses in the DIFC and ADGM free zones have separate data protection laws, and we confirm which rules apply to you before designing policies.",
        },
        {
          question: "Can we keep our existing Active Directory, tokens and firewalls?",
          answer: "You can keep most Active Directory domains, tokens and FortiGate firewalls and connect them to the new platform. Active Directory syncs to Microsoft Entra ID or links to FortiAuthenticator over LDAP, and most users keep their current usernames. Hardware tokens carry over when the platform supports their standard, such as OATH TOTP for Microsoft Entra ID, and their setup keys are available. We check firmware versions and license terms early to identify anything that needs updating.",
          links: [
            { text: "FortiGate firewalls", href: "/fortinet-partner-in-dubai" },
          ],
        },
        {
          question: "Does MFA work with VPN, RDP and older applications?",
          answer: "It can, if the VPN gateway, server or application supports RADIUS, SAML or an MFA agent. Most current firewall VPNs, including FortiGate, accept MFA through RADIUS or SAML without replacing the firewall. RDP and Windows logons get MFA through an agent such as Cisco Duo for Windows Logon, while the Microsoft Entra NPS extension adds it to RADIUS-based VPNs and RD Gateway. Older applications that only accept a plain username and password may need an application proxy or an upgrade before MFA can apply.",
          links: [
            { text: "VPN gateway", href: "/secure-remote-access-dubai" },
            { text: "Cisco Duo", href: "/cisco-partner-dubai" },
          ],
        },
        {
          question: "Does an IAM system replace a firewall or antivirus software?",
          answer: "No, an IAM system complements your firewall and antivirus software, and your business still needs all three. Firewalls filter network traffic and antivirus software blocks threats on devices, while identity and access management controls who can sign in and what they can open. MFA adds protection where the other tools may see nothing unusual, such as a login with a stolen password.",
          links: [
            { text: "firewall", href: "/next-generation-firewall" },
            { text: "antivirus software", href: "/endpoint-security" },
          ],
        },
        {
          question: "Does GS IT manage the IAM system after deployment is complete?",
          answer: "Yes, GS IT manages the IAM system after deployment for clients under a managed services contract, or under an AMC where agreed in scope. A standard deployment project closes with full documentation, including Conditional Access policies, role maps and break-glass account procedures. Businesses without an ongoing contract manage day-to-day policy changes internally using this documentation. Clients who want continued support can add one of our AMC support plans at any stage.",
          links: [
            { text: "managed services", href: "/managed-it-services-dubai" },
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
    image: "/assets/images/identity-and-access-management-solutions/iam-hero-key-cabinet.webp",
    narrowForm: true,
    tag: "Get Started",
    heading: "Strengthen Your Sign-Ins\nwith an Access Review",
    highlightLast: 4,
    lead: "",
    steps: [
      "Full identity and access review",
      "Clear policy recommendation",
      "Transparent project scope",
      "Fast response from local engineers",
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
    formTitle: "Request an IAM & MFA Consultation",
    formSub: "Tell us how your teams sign in today and what you would like to improve.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "MFA rollout",
        "Single sign-on (SSO)",
        "Phishing-resistant or passwordless MFA",
        "MFA for VPN, RDP or legacy apps",
        "Full IAM review",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 150 users, Microsoft 365 Business Premium, FortiGate VPN, SMS codes today…",
    submit: "Submit request",
  },
});

export default data;
