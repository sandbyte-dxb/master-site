import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /secure-remote-access-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "secure-remote-access-dubai",
  hero: {
    tag: "Secure Remote Access · Dubai & UAE",
    heading: "Secure Remote Access (VPN & ZTNA)\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT provides VPN solutions in Dubai and across the UAE, giving staff secure access from anywhere through a business VPN, zero trust network access (ZTNA), or both, with device checks where the setup supports them.",
    backgroundImage: "/assets/images/secure-remote-access-dubai/sra-hero.webp",
    backgroundImageAlt: "Employee working on a laptop at a desk in a bright office",
    mobbanner: "/assets/images/secure-remote-access-dubai/mobile-bnr.jpg",
    mobbannerAlt: "Employee working on a laptop at a desk in a bright office",
    buttons: [
      {
        text: "View remote access solutions",
        shortText: "View solutions",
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
        value: "App-level",
        desc: "Access with ZTNA",
      },
      {
        value: "Verified",
        desc: "Devices on ZTNA connections",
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
        heading: "Work from Anywhere\nWithout Exposing Your Network",
        highlightLast: 4,
        subhead: "",
      },
      paragraphs: [
        "Secure remote access lets your staff work from home, client sites or abroad with the same company apps and files they use in the office, without leaving those systems open to the internet. A VPN creates an encrypted tunnel into the office network, while zero trust network access (ZTNA) checks who is connecting and from which device, and opens only the app they need. The two often work side by side, with the VPN supporting older systems while ZTNA covers newer apps.",
      ],
      callout: {
        text: "Our VPN solutions connect remote users, branch offices and your head office to company systems hosted on-site, in a data center or in the cloud. The way your staff use those systems today decides whether IPsec VPN, ZTNA or a mix of both is the right fit. We configure the setup on your existing firewall or a cloud-based platform with device checks and split tunneling, which sends Microsoft 365 traffic directly to the internet. A trial from staff home networks confirms the connection performs well before rollout.",
      },
      image: {
        src: "/assets/images/secure-remote-access-dubai/sra-overview-home-worker.webp",
        alt: "Smiling support team member with a headset working at her desk",
        width: 1600,
        height: 1200,
      },
      imageTop: true,
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The Problem",
        heading: "Remote Access Set Up Quickly\nOften Leaves Security Gaps",
        highlightLast: 4,
        subhead: "As teams, devices and cloud apps grow, an older VPN setup may no longer match the way your business operates. Knowing where problems usually start makes them easier to fix before they interrupt staff or expose company data.",
      },
      items: [
        {
          title: "Stolen Logins Expose Your Data",
          text: "A VPN without strict access rules can open most of the network and give an attacker a wide reach.",
        },
        {
          title: "Hackers Enter Through the VPN",
          text: "VPN gateways face the internet, and a missed firmware update can leave a known weakness open.",
        },
        {
          title: "Home Laptops Bring In Malware",
          text: "Personal laptops often lack antivirus and updates, and the VPN can carry an infection into your network.",
        },
        {
          title: "Teams Calls Freeze at Home",
          text: "Microsoft 365 traffic travels through the office VPN first, which slows video calls and file syncing.",
        },
        {
          title: "Former Staff Still Have Access",
          text: "When a team shares one VPN login, removing one person’s access means changing it for everyone.",
        },
        {
          title: "Incidents Are Hard to Trace",
          text: "Without logs tied to users and devices, there is no clear record of who opened which system or when.",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "Solutions",
        heading: "Secure Remote Access Solutions\nCovering VPN, ZTNA & Device Checks",
        highlightLast: 6,
        subhead: "We set up the access model that fits your apps and reduce broad network access as more of them move to ZTNA.",
      },
      items: [
        {
          icon: "<rect x=\"2\" y=\"9\" width=\"5\" height=\"6\" rx=\"1\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"6\" rx=\"1\"/><path d=\"M7 12h10\"/><path d=\"M10 10l-1.5 2 1.5 2M14 10l1.5 2-1.5 2\"/>",
          title: "Remote Access VPN Design",
          text: "IPsec VPN configured on your office firewall, sized for your user count and set with split tunneling.",
        },
        {
          icon: "<path d=\"M4 7h13l-3-3M20 17H7l3 3\"/>",
          title: "SSL VPN to IPsec Migration",
          text: "FortiClient users move from SSL VPN tunnel mode to IPsec, with new profiles pushed to laptops in advance.",
        },
        {
          icon: "<circle cx=\"5\" cy=\"12\" r=\"2.5\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"5\" rx=\"1\" stroke-dasharray=\"2 2\"/><path d=\"M7.5 12h3.5V6.5H15\"/>",
          title: "Zero Trust Network Access (ZTNA)",
          text: "After identity and device checks, users connect only to the apps approved for their role or project.",
        },
        {
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/><path d=\"M10 9.5l1.5 1.5L14 8.5\"/>",
          title: "Device Posture Checks",
          text: "Laptops must meet your security rules, such as active antivirus, before a ZTNA connection opens.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M6.5 6.5h.01M9 6.5h.01\"/>",
          title: "Clientless Browser Access",
          text: "Contractors open approved web apps from a browser with no software to install, on supported platforms.",
        },
        {
          icon: "<rect x=\"2\" y=\"4\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"14\" width=\"7\" height=\"6\" rx=\"1\"/><path d=\"M9 7h4a2 2 0 0 1 2 2v5M9 8.5h3\"/>",
          title: "Site-to-Site & Branch VPN",
          text: "Encrypted tunnels link branches, warehouses and data centers, with failover where a second link is available.",
        },
      ],
      note: "Add MFA and SSO to remote sign-ins through identity and access management, and protect admin and vendor sessions with privileged access management.",
      noteLinks: [
        {
          text: "identity and access management",
          href: "/identity-and-access-management-solutions",
        },
        {
          text: "privileged access management",
          href: "/privileged-access-management-dubai",
        },
      ],
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "Comparison",
        heading: "VPN or ZTNA\nWhich One Suits Your Team?",
        highlightLast: 5,
        subhead: "VPN and ZTNA both protect remote connections with encryption, but they differ in how much of your network each user can reach. That difference affects security, the apps you can support and how easily you can give contractors access.",
      },
      label: "Remote access VPN, ZTNA and both together compared by access level",
      columns: [
        "Option",
        "How it works",
        "Access level",
        "Where used",
      ],
      rows: [
        {
          method: "Remote access VPN (IPsec)",
          how: "Builds an encrypted tunnel from the laptop to the firewall, then the user joins the office network",
          level: {
            text: "Broad",
            tone: "high",
          },
          detail: "Whole subnets unless firewall rules narrow it",
          use: "File shares, older desktop apps, small teams",
        },
        {
          method: "ZTNA",
          how: "Verifies the user and device before granting access to a single app",
          level: {
            text: "Narrow",
            tone: "low",
          },
          detail: "One application at a time",
          use: "Web apps, RDP and SSH to named servers, contractors",
        },
        {
          method: "VPN and ZTNA together",
          how: "ZTNA for apps it supports, with VPN kept for the few that need full network access",
          level: {
            text: "Mixed",
            tone: "mid",
          },
          detail: "Access narrows as more apps move to ZTNA",
          use: "Businesses with a mix of modern and legacy apps",
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/secure-remote-access-dubai/sra-ssl-vpn-mobile.webp",
          alt: "Employee checking company apps on her phone on a city street at night",
          width: 1400,
          height: 1150,
        },
        // below 1024px the photo sits above the text: a lower height that keeps the face and phone in view
        imageClass: "max-lg:h-[220px] max-lg:min-h-0 max-lg:flex-none max-lg:object-[center_30%] sm:max-lg:h-[300px] md:max-lg:h-[340px]",
        heading: {
          text: "Is Your VPN Setup\nReady for the Next Update?",
          highlightLast: 5,
        },
        text: "Firewall updates can change or remove the VPN features your staff depend on, including SSL VPN. We review your firewall version, VPN setup and licenses, and plan any move to IPsec or ZTNA before an upgrade interrupts remote access.",
        buttons: [
          {
            text: "Book a remote access review",
            shortText: "Book a review",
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
        tag: "Our Approach",
        heading: "Phased Migration,\nMinimal Disruption",
        highlightLast: 2,
        subhead: "Staff can keep working during the move, because the old VPN stays on until the new route is proven.",
      },
      items: [
        {
          number: "01",
          title: "Map Users & Apps",
          description: "We list your remote users, the apps each one opens and whether those apps run in the office or the cloud.",
        },
        {
          number: "02",
          title: "Check the Firewall",
          description: "Firmware version, VPN mode, licenses and internet link capacity get checked before any design work.",
        },
        {
          number: "03",
          title: "Pilot with One Team",
          description: "One department moves to the new VPN or ZTNA setup first, and their feedback shapes the rollout.",
        },
        {
          number: "04",
          title: "Move App by App",
          description: "Apps switch to ZTNA one at a time, while the VPN stays available as a fallback.",
        },
        {
          number: "05",
          title: "Retire the Old SSL VPN",
          description: "Once every user has moved, we disable the old SSL VPN portal and remove unused firewall rules.",
        },
      ],
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why Choose Us",
        heading: "Experienced Engineers\nfor Safer Remote Access",
        highlightLast: 4,
        subhead: "Remote access breaks most often during firmware changes and rushed migrations, so we plan around both.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years of Experience",
        text: "Our engineers have set up and upgraded VPNs on UAE business firewalls since 2013, and that experience helps them spot settings a new firmware release could break.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M9 10l2 2 4-4\"/>",
          title: "Firmware Planned, Not Forced",
          text: "We check each firewall’s upgrade path so remote access survives the next FortiOS or Sophos release.",
        },
        {
          icon: "<path d=\"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z\"/><path d=\"M9 3v15M15 6v15\"/>",
          title: "Apps Mapped Before Rules",
          text: "Access rules follow the apps your teams use today, not a copy of old VPN groups.",
        },
        {
          icon: "<circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8\"/>",
          title: "Fallback Kept During Migration",
          text: "Users keep their current connection until each app works reliably through ZTNA, which limits disruption.",
        },
        {
          icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.01\"/>",
          title: "Tested from Real Home Connections",
          text: "We test from home internet and mobile hotspots, where connection problems are most likely to appear.",
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Platforms",
        heading: "VPN & ZTNA Technologies\nThat Fit Your Environment",
        highlightLast: 4,
        subhead: "We recommend a platform based on the firewalls, identity tools and apps your business already uses, which often means keeping existing equipment.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/secure-remote-access-dubai/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiGate & FortiClient",
          blocks: [
            {
              text: "IPsec VPN and Universal ZTNA, with FortiClient EMS sharing each laptop’s security status with the firewall.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/secure-remote-access-dubai/logo-sophos.webp",
            alt: "Sophos logo",
            width: 421,
            height: 40,
          },
          vendor: "Sophos",
          title: "Sophos Firewall & Sophos ZTNA",
          blocks: [
            {
              text: "IPsec and SSL VPN through Sophos Connect, plus a ZTNA gateway built into the firewall.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/partners/cisco-logo.svg",
            alt: "Cisco logo",
            width: 52,
            height: 28,
          },
          vendor: "Cisco",
          title: "Cisco Secure Client (AnyConnect VPN)",
          blocks: [
            {
              text: "Remote access VPN for Cisco Secure Firewall, with optional posture modules that assess each device.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/partners/palo-alto-networks-logo.png",
            alt: "Palo Alto Networks logo",
            width: 464,
            height: 92,
          },
          vendor: "Palo Alto Networks",
          title: "GlobalProtect",
          blocks: [
            {
              text: "Extends Palo Alto Networks firewall policies to remote users, with device checks available by license.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/partners/cloudflare-logo.svg",
            alt: "Cloudflare logo",
            width: 512,
            height: 76,
          },
          vendor: "Cloudflare",
          title: "Cloudflare Access",
          blocks: [
            {
              text: "Cloud-delivered ZTNA that lets staff and contractors open internal web apps from a browser.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-microsoft.webp",
            alt: "Microsoft logo",
            width: 376,
            height: 80,
          },
          vendor: "Microsoft",
          title: "Microsoft Entra Private Access",
          blocks: [
            {
              text: "Identity-based ZTNA for private apps, controlled by Conditional Access policies in Microsoft Entra.",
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
        heading: "Secure Remote Access Questions\nAnswered by Our Engineers",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "What is secure remote access?",
          answer: "Secure remote access gives staff a protected way to use company systems from outside the office while keeping those systems off the public internet. It usually combines an encrypted connection, through a VPN or ZTNA, with checks on who the user is and whether their device is safe. The aim is that a stolen password or an infected home laptop can’t reach your internal systems on its own. User accounts and MFA themselves are part of identity and access management.",
          links: [{ text: "identity and access management", href: "/identity-and-access-management-solutions" }],
        },
        {
          question: "VPN or ZTNA: which is better for a business?",
          answer: "The right choice comes down to your apps, and many businesses use both. ZTNA is the stronger option for web apps, contractor access, and RDP or SSH sessions, where people should reach only what they need. For shared drives and legacy software that expect a direct office connection, a VPN remains the practical answer.",
        },
        {
          question: "Is it legal to use a VPN for business in the UAE?",
          answer: "Yes, businesses in the UAE can use a VPN for legitimate purposes, such as connecting staff to company systems, and the telecoms regulator (TDRA) has confirmed this. What the law penalizes is misuse: under Article 10 of Federal Decree-Law No. 34 of 2021 on Countering Rumors and Cybercrimes, using a VPN or a false IP address to commit or hide a crime can lead to imprisonment, a fine of AED 500,000 to AED 2,000,000, or both. Reaching blocked services through a VPN, such as unlicensed calling apps, may also breach UAE rules. This is general information, not legal advice.",
        },
        {
          question: "How much does a secure remote access setup cost?",
          answer: "Secure remote access is priced mainly on the number of remote users, the capacity of your current firewall and any ZTNA licenses you need. Remote access VPN comes with the Sophos Firewall base license, while ZTNA is licensed separately: per user with Sophos, and per endpoint or user through FortiClient EMS with Fortinet. Licensing for the other platforms varies by product and number of users. Site-to-site links or a second internet line for failover increase the scope, and GS IT confirms the price once a health check shows whether your existing hardware can stay.",
          links: [{ text: "Sophos Firewall", href: "/sophos-firewall-products" }, { text: "Site-to-site links", href: "/sd-wan-branch-connectivity-dubai" }],
        },
        {
          question: "How long does a move from VPN to ZTNA take?",
          answer: "The number and age of your apps decide the timeline, which we confirm after a firewall and VPN health check. Web apps and RDP servers usually move to ZTNA first, while older desktop software may take longer or stay on the VPN. If you only need to replace SSL VPN with IPsec, the change is quicker because the apps stay the same.",
        },
        {
          question: "Our FortiGate uses SSL VPN. Do we need to change it?",
          answer: "Yes, your FortiGate needs a different remote access method before it moves to FortiOS 7.6.3 or later, because that release removed the SSL VPN tunnel mode FortiClient uses. Some entry-level models, including the 40F, 60F and 90G, lose SSL VPN support in earlier releases. The replacements are ZTNA and IPsec VPN, which can run on TCP port 443. Existing settings do not carry over, and automatic patch upgrades are on by default on many FortiGates from FortiOS 7.4.5 and 7.6.1, which makes early planning important.",
          links: [{ text: "FortiGate", href: "/fortinet-firewall-products" }],
        },
        {
          question: "Can we keep our existing firewall for ZTNA?",
          answer: "In most cases, current FortiGate and Sophos firewalls can act as the ZTNA gateway without new hardware. Fortinet setups use FortiClient EMS to tell the firewall whether a device is safe to connect, while Sophos Firewall has a built-in gateway from version 19.5 MR3. The main exception is entry-level FortiGate models with 2 GB of RAM, such as the 40F and 60F, which don’t support full ZTNA on recent firmware.",
        },
        {
          question: "Does secure remote access help with UAE compliance?",
          answer: "Secure remote access can support compliance when it is limited by role, protected with MFA and logged by user and device. These controls matter most to government entities and critical operators audited under the UAE Information Assurance Regulation or the Dubai Electronic Security Center (DESC) Information Security Regulation. If your data must stay in the UAE, check where ZTNA traffic is routed: a FortiGate gateway can keep it on your own equipment, while Sophos Firewall gateways, Cloudflare Access and Microsoft Entra Private Access use the vendor’s cloud.",
        },
        {
          question: "Does ZTNA replace our firewall?",
          answer: "No, ZTNA controls who can open each app, while your firewall still filters internet traffic, runs site-to-site VPNs and protects the office network. Many firewalls include a ZTNA gateway, and a replacement is worth considering once yours reaches end of support or can’t handle the number of users.",
          links: [{ text: "firewall", href: "/next-generation-firewall" }],
        },
        {
          question: "Does GS IT support remote access after setup?",
          answer: "Yes, GS IT provides ongoing support through an AMC or managed services contract. Depending on the agreed scope, it can include firmware upgrades, certificate renewals, and adding new users or apps to ZTNA. Without a contract, your team manages the system using our handover documents, and you can add an AMC support plan later.",
          links: [{ text: "AMC support plan", href: "/it-amc-dubai" }],
        },
      ],
    },
  ],
  cta: {
    id: "ia-quote",
    image: "/assets/images/secure-remote-access-dubai/sra-hero.webp",
    narrowForm: true,
    tag: "Get Started",
    heading: "Plan Secure Access\nfor Your Remote Team",
    highlightLast: 4,
    lead: "",
    steps: [
      "Firewall & VPN health check",
      "Clear VPN-or-ZTNA recommendation",
      "Fixed scope before work starts",
      "UAE-based engineers on rollout day",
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
    formTitle: "Request a Consultation",
    formSub: "Tell us how your teams connect today, and we’ll suggest the right starting point.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Remote access VPN",
        "SSL VPN to IPsec migration",
        {
          label: "Zero trust network access (ZTNA)",
          value: "ZTNA",
        },
        "Device posture checks",
        {
          label: "Site-to-site & branch VPN",
          value: "Site-to-site VPN",
        },
        "Firewall & VPN health check",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 80 remote staff, FortiGate on SSL VPN, Microsoft 365, 2 branches…",
    submit: "Submit request",
  },
});

export default data;
