import type { BlogPostContent } from "../types";

// Blog 32: visible content, converted from the handoff page 32-azure-firewall-for-windows-virtual-desktop-protection.html. The SEO is in ../seo/azure-firewall-for-windows-virtual-desktop-protection.seo.ts
export const azureFirewallForWindowsVirtualDesktopProtection: BlogPostContent = {
  "slug": "azure-firewall-for-windows-virtual-desktop-protection",
  "category": "Cloud & AI",
  "title": [
    "Securing Azure Virtual Desktop",
    "with Azure Firewall"
  ],
  "hero": {
    "src": "/assets/images/blog/azure-firewall-for-windows-virtual-desktop-protection/hero.jpg",
    "alt": "Icons linking Azure cloud, a firewall and a Windows desktop",
    "width": 1856,
    "height": 654,
    "position": "86% 50%"
  },
  "card": {
    "src": "/assets/images/blog/azure-firewall-for-windows-virtual-desktop-protection/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/azure-firewall-for-windows-virtual-desktop-protection/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Hand pointing to an Azure cloud, firewall and Windows desktop icon chain above a laptop"
  },
  "dek": "A technical resource for IT leads: how to route, allow and inspect Azure Virtual Desktop traffic with Azure Firewall, following Microsoft's current guidance.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Azure Firewall controls what your virtual desktops can reach on the internet, which limits the damage if a user session is compromised. Route session host traffic through the firewall and allow only what the platform and your users need. Use Microsoft's FQDN tag and required network rules for Azure Virtual Desktop, and separate rules for the sites users may visit. Give the connection traffic a direct route that bypasses the firewall so sessions stay connected, and do not apply TLS inspection to this traffic.</p>"
  },
  "leadNote": "<b>Naming update:</b> Windows Virtual Desktop is now Azure Virtual Desktop. Microsoft's tags still use the name WindowsVirtualDesktop.",
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Azure Virtual Desktop was formerly Windows Virtual Desktop.",
      "Use the WindowsVirtualDesktop fully qualified domain name (FQDN) tag and service tag to simplify rules.",
      "Add a direct route for the WindowsVirtualDesktop service tag to avoid scale-in disconnections.",
      "Do not apply Transport Layer Security (TLS) inspection to Azure Virtual Desktop traffic."
    ]
  },
  "body": "<h2 class=\"big\" id=\"why-put-a-firewall-in-front-of-avd\">Why Put a Firewall in Front of AVD</h2>\n<p>Session hosts are the cloud computers that give your users their desktops. Because these desktops hold company data and connect to business systems, an attacker who takes over a session could use it to send data out or download harmful tools. Azure Firewall applies access rules that allow only the traffic the service and your users need, blocks the rest and keeps a log for review.</p>\n<h2 id=\"prerequisites\">Prerequisites</h2>\n<ul class=\"pt\">\n<li>An Azure Virtual Desktop host pool, which is the group of session hosts that serve your users.</li>\n<li>Azure Firewall deployed with a Firewall Policy.</li>\n<li>Domain Name System (DNS) and DNS proxy enabled in the Firewall Policy if you use FQDNs in network rules.</li>\n</ul>\n<h2 id=\"routing\">Routing</h2>\n<p>Routing decides which traffic passes through the firewall. Most traffic should be checked, but the connection between users and the Azure Virtual Desktop service needs a direct path to stay stable.</p>\n<ul class=\"pt\">\n<li>Apply a route table to the session host subnet so outbound traffic goes through the firewall. This lets the firewall check and log what your desktops connect to on the internet.</li>\n<li>Add a route for the WindowsVirtualDesktop service tag with the next hop set to Internet. This gives users a direct and stable connection to their desktops, so their work continues without interruption as the firewall adjusts to changes in traffic.</li>\n<li>If your networks connect through Azure Virtual WAN, add the same route to the session host subnet in each connected network, so users at every site get the same stable connection.</li>\n</ul>\n<h2 id=\"platform-rules\">Platform Rules</h2>\n<p>Platform rules allow the connections Azure Virtual Desktop needs to run. Without them, users may be unable to sign in or their desktops may stop responding, so set these up before restricting other traffic.</p>\n<ul class=\"pt\">\n<li><strong>Application rule:</strong> allow secure web traffic (HTTPS) from the host pool to the WindowsVirtualDesktop FQDN tag. The tag is a ready-made list of the web addresses Azure Virtual Desktop needs, and Microsoft keeps it up to date.</li>\n<li><strong>Network rules:</strong> allow the remaining addresses on Microsoft's required list that the tag does not cover. These include service tags, which are Microsoft-managed groups of IP addresses for services such as Azure Monitor.</li>\n<li><strong>Deployment-specific endpoints:</strong> your deployment also creates its own storage and messaging (Service Bus) addresses, which the tag does not include. Allow these separately, following Microsoft's guidance.</li>\n<li>Use IP Groups to group the addresses of each host pool, so one rule can cover the whole pool.</li>\n</ul>\n<p>Use Microsoft's <a href=\"https://learn.microsoft.com/azure/virtual-desktop/safe-url-list\" rel=\"nofollow noopener\">required URL list</a> as your checklist. Microsoft's Agent URL Tool tests whether session hosts can reach each address, and Microsoft does not support deployments that block required addresses.</p>\n<h2 id=\"user-internet-access\">User Internet Access</h2>\n<p>Create separate rule collections for what users may reach: Microsoft 365 FQDN tags, approved business sites and web categories. Keep platform rules and user rules apart, so changes to user browsing never break the service.</p>\n<h2 id=\"tls-inspection\">TLS Inspection</h2>\n<p>Microsoft recommends not using TLS inspection with Azure Virtual Desktop traffic. If you inspect user browsing, exclude the platform traffic.</p>\n<h2 id=\"operations\">Operations</h2>\n<ul class=\"pt\">\n<li>Send firewall logs to Log Analytics and review denied traffic after changes.</li>\n<li>Re-check Microsoft's required endpoint list periodically.</li>\n<li>Test new session host images against the firewall before production.</li>\n</ul>\n<p>GS IT designs, secures and manages Azure Virtual Desktop as part of our <a href=\"/azure-cloud-solutions\">Azure cloud solutions</a> and our <a href=\"/desktop-as-a-service\">Desktop as a Service</a> offering.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Is Windows Virtual Desktop the same as Azure Virtual Desktop?",
        "answer": "Yes. Microsoft renamed it Azure Virtual Desktop, but firewall and service tags still use the WindowsVirtualDesktop name."
      },
      {
        "question": "Does the FQDN tag cover everything AVD needs?",
        "answer": "No. It does not cover the storage and Service Bus addresses created for your deployment, and some requirements need network rules. Check Microsoft's <a href=\"https://learn.microsoft.com/azure/virtual-desktop/safe-url-list\" rel=\"nofollow noopener\">required endpoint list</a> for the full set."
      },
      {
        "question": "Why do users disconnect when Azure Firewall scales in?",
        "answer": "If all traffic routes through the firewall, scale-in can drop sessions. Microsoft recommends a direct route for the WindowsVirtualDesktop service tag."
      },
      {
        "question": "Should we use TLS inspection for AVD?",
        "answer": "No. Microsoft recommends against it, because decrypting this traffic can disrupt the connection between session hosts and the Azure Virtual Desktop service. If you inspect user web browsing, exclude the platform traffic."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://learn.microsoft.com/en-us/azure/firewall/protect-azure-virtual-desktop\" rel=\"nofollow noopener\">Microsoft Learn: Use Azure Firewall to protect Azure Virtual Desktop deployments</a>",
      "<a href=\"https://learn.microsoft.com/azure/firewall/fqdn-tags\" rel=\"nofollow noopener\">Microsoft Learn: Azure Firewall FQDN tags overview</a>",
      "<a href=\"https://learn.microsoft.com/azure/virtual-desktop/safe-url-list\" rel=\"nofollow noopener\">Microsoft Learn: Required FQDNs and endpoints for Azure Virtual Desktop</a>"
    ]
  },
  "toc": [
    {
      "id": "why-put-a-firewall-in-front-of-avd",
      "label": "Why Put a Firewall in Front of AVD"
    },
    {
      "id": "prerequisites",
      "label": "Prerequisites"
    },
    {
      "id": "routing",
      "label": "Routing"
    },
    {
      "id": "platform-rules",
      "label": "Platform Rules"
    },
    {
      "id": "user-internet-access",
      "label": "User Internet Access"
    },
    {
      "id": "tls-inspection",
      "label": "TLS Inspection"
    },
    {
      "id": "operations",
      "label": "Operations"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Desktop as a Service",
    "text": "Azure Virtual Desktop design, security and management from a Microsoft Solutions Partner.",
    "cta": {
      "text": "See Desktop as a Service",
      "href": "/desktop-as-a-service"
    }
  },
  "cta": {
    "heading": "Running Azure Virtual Desktop?\nCheck your firewall design.",
    "text": "We will review your host pool routing and firewall rules against Microsoft's current guidance.",
    "buttons": [
      {
        "text": "Request an AVD review",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See Desktop as a Service",
        "href": "/desktop-as-a-service",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "ai-driven-next-generation-firewalls",
    "passwordless-authentication-vs-mfa-in-business-security",
    "why-migrate-to-microsoft-365"
  ]
};
